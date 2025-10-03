// ========== CONSTANTES DU JEU ==========
export const MOVES = {
  ROCK: 'Pierre',
  PAPER: 'Feuille',
  SCISSORS: 'Ciseaux'
};

export const GAME_STATES = {
  IDLE: 'idle',
  PLAYING: 'playing',
  GAME_OVER: 'game_over'
};

// ========== CLASSE Game ==========
export class Game {
  constructor() {
    this.state = GAME_STATES.IDLE;
    this.currentPlayer = null;
    this.scores = { player1: 0, player2: 0 };
    this.history = [];
    this.ui = null;
    this.isMyTurn = false;
  }

  // ========== INITIALISATION ==========
  setUI(ui) {
    this.ui = ui;
  }

  // ========== GESTION DES ÉTATS DU JEU ==========
  setGameState(newState) {
    this.state = newState;
    this.ui.updateGameUI();
  }

  startGame(isMyTurn) {
    this.isMyTurn = isMyTurn;
    this.setGameState(GAME_STATES.PLAYING);
  }

  // ========== RÈGLES DU JEU ==========
  determineWinner(move1, move2) {
    const wins = {
      [MOVES.ROCK]: MOVES.SCISSORS,
      [MOVES.PAPER]: MOVES.ROCK,
      [MOVES.SCISSORS]: MOVES.PAPER
    };
    if (move1 === move2) return null;
    return wins[move1] === move2 ? 'player1' : 'player2';
  }

  // ========== GESTION DES COUPS ==========
  playMove(player, move) {
    this.history.push({ player, move });
    this.ui.setGameResult(`Joueur ${player} a joué: ${move}.`);

    if (this.history.length % 2 === 0) {
      const lastMove1 = this.history[this.history.length - 2];
      const lastMove2 = this.history[this.history.length - 1];
      const winner = this.determineWinner(lastMove1.move, lastMove2.move);
      if (winner) {
        this.scores[winner]++;
        this.ui.setGameScore(this.scores.player1, this.scores.player2);
        this.setGameState(GAME_STATES.GAME_OVER);
        this.ui.setGameResult(`Joueur ${winner} gagne !`);
      }
    }
  }

  // ========== MÉTHODES PUBLIQUES POUR LA CONNEXION ==========
  onMoveReceived(move) {
    this.playMove('player2', move);
    this.isMyTurn = true;
    this.setGameState(GAME_STATES.PLAYING);
  }

  onGameStart(isMyTurn) {
    this.startGame(isMyTurn);
  }

  sendMove(move) {
    if (this.state !== GAME_STATES.PLAYING || !this.isMyTurn) return;
    this.playMove('player1', move);
    this.isMyTurn = false;
    return move; // La connexion s'occupera de l'envoyer
  }
}
