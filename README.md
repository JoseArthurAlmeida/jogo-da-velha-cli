# Jogo da Velha - CLI

Um Jogo da Velha rodando diretamente no terminal (Command Line Interface), desenvolvido em **TypeScript**. 

## Arquitetura Orientada a Objetos

O jogo foi modelado utilizando duas classes principais para garantir o princípio da responsabilidade única:

* **`Tabuleiro`**: Classe "pura" que cuida apenas dos dados. Responsável por manter o estado da grade (9 posições), validar se uma casa está livre, aplicar a jogada e verificar as condições de vitória ou empate.
* **`Jogo`**: Classe controladora. Gerencia o fluxo da partida, controla os turnos (Humano vs CPU), mantém o placar atualizado e lida com a entrada/saída de dados no terminal (via módulo `readline` do Node).

## Como executar o projeto na sua máquina

### Passo a passo

1. **Clone este repositório** (ou baixe os arquivos):
   ```bash
   git clone https://github.com/JoseArthurAlmeida/jogo-da-velha-cli.git
   ```

2. **Acesse a pasta do projeto**:
   ```bash
   cd jogo-da-velha-cli
   ```

3. **Instale as dependências** (TypeScript e tipagens do Node):
   ```bash
   npm install
   ```

4. **Inicie o jogo**:
   ```bash
   npx ts-node index.ts
   ```

5. **Como jogar**:
   * O tabuleiro é numerado de `0` a `8`.
   * Quando for a sua vez, digite o número correspondente à casa vazia onde deseja colocar o seu `X` e aperte `Enter`.