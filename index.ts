import * as readline from 'readline';

type Jogador = 'X' | 'O' | null;

class Tabuleiro {
    private grid: Jogador[];

    constructor() {
        this.grid = Array(9).fill(null);
    }

    obterMovimentosDisponiveis(): number[] {
        return this.grid
            .map((valor, index) => (valor === null ? index : -1))
            .filter((index) => index !== -1);
    }

    fazerJogada(posicao: number, jogador: Jogador): boolean {
        if (this.grid[posicao] === null) {
            this.grid[posicao] = jogador;
            return true;
        }
        return false;
    }

    verificarStatus(): Jogador | 'Empate' | null {
        const condicoesVitoria: [number, number, number][] = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        for (let linha of condicoesVitoria) {
            const [a, b, c] = linha;
            if (this.grid[a] && this.grid[a] === this.grid[b] && this.grid[a] === this.grid[c]) {
                return this.grid[a];
            }
        }

        if (this.obterMovimentosDisponiveis().length === 0) {
            return 'Empate';
        }

        return null;
    }

    exibir(): void {
        const celula = (i: number) => this.grid[i] || i.toString();
        console.log(`\n ${celula(0)} | ${celula(1)} | ${celula(2)} `);
        console.log('---+---+---');
        console.log(` ${celula(3)} | ${celula(4)} | ${celula(5)} `);
        console.log('---+---+---');
        console.log(` ${celula(6)} | ${celula(7)} | ${celula(8)} \n`);
    }

    reiniciar(): void {
        this.grid = Array(9).fill(null);
    }
}

class Jogo {
    private tabuleiro: Tabuleiro;
    private humano: Jogador = 'X';
    private cpu: Jogador = 'O';
    private placarHumano: number = 0;
    private placarCpu: number = 0;
    
    private rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    constructor() {
        this.tabuleiro = new Tabuleiro();
    }

    iniciar(): void {
        console.clear();
        console.log("=== JOGO DA VELHA ===");
        console.log(`Placar: Você (${this.placarHumano}) VS Computador (${this.placarCpu})`);
        this.tabuleiro.exibir();
        this.turnoHumano();
    }

    private turnoHumano(): void {
        this.rl.question('Sua vez! Digite a posição (0-8): ', (resposta: string) => {
            const posicao = parseInt(resposta, 10);

            if (isNaN(posicao) || posicao < 0 || posicao > 8) {
                console.log("Entrada inválida. Digite um número de 0 a 8.");
                return this.turnoHumano();
            }

            const jogadaValida = this.tabuleiro.fazerJogada(posicao, this.humano);
            
            if (!jogadaValida) {
                console.log("Esta casa já está ocupada! Tente outra.");
                return this.turnoHumano();
            }

            if (this.processarFimDeJogo()) return;

            this.turnoCPU();
        });
    }

    private turnoCPU(): void {
        console.log("Computador está jogando...");
        const movimentosLivres = this.tabuleiro.obterMovimentosDisponiveis();
        
        if (movimentosLivres.length > 0) {
            const indexAleatorio = Math.floor(Math.random() * movimentosLivres.length);
            const escolhaDaCPU = movimentosLivres[indexAleatorio];
            
            if (escolhaDaCPU !== undefined) {
                this.tabuleiro.fazerJogada(escolhaDaCPU, this.cpu);
            }
        }

        console.clear();
        console.log("=== JOGO DA VELHA ===");
        console.log(`Placar: Você (${this.placarHumano}) VS Computador (${this.placarCpu})`);
        this.tabuleiro.exibir();

        if (this.processarFimDeJogo()) return;

        this.turnoHumano();
    }

    private processarFimDeJogo(): boolean {
        const status = this.tabuleiro.verificarStatus();

        if (status) {
            if (status === 'Empate') {
                console.log("Deu Velha! Empate.");
            } else if (status === this.humano) {
                console.log("🏆 Você VENCEU!");
                this.placarHumano++;
            } else {
                console.log("💻 O Computador VENCEU!");
                this.placarCpu++;
            }

            this.perguntarReiniciar();
            return true;
        }
        return false;
    }

    private perguntarReiniciar(): void {
        this.rl.question('\nDeseja jogar novamente? (s/n): ', (resposta: string) => {
            if (resposta.toLowerCase() === 's') {
                this.tabuleiro.reiniciar();
                this.iniciar();
            } else {
                console.log(`\nPlacar Final -> Você: ${this.placarHumano} | Computador: ${this.placarCpu}`);
                console.log("Obrigado por jogar!");
                this.rl.close();
            }
        });
    }
}

const jogo = new Jogo();
jogo.iniciar();