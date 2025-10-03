// ========== CLASSE GameUI ==========
export class GameUI {
  constructor() {
    this.elements = {
      rockBtn: document.getElementById('game-rock-btn'),
      paperBtn: document.getElementById('game-paper-btn'),
      scissorsBtn: document.getElementById('game-scissors-btn'),
      status: document.getElementById('game-status'),
      result: document.getElementById('game-result'),
      score: document.getElementById('game-score')
    };
  }

  // ========== MISE À JOUR DE L'UI DU JEU ==========
  setGameResult(message) {
    this.elements.result.textContent = message;
  }

  setGameScore(player1, player2) {
    this.elements.score.textContent = `Score: ${player1} - ${player2}`;
  }

  enableGameButtons(enable) {
    this.elements.rockBtn.disabled = !enable;
    this.elements.paperBtn.disabled = !enable;
    this.elements.scissorsBtn.disabled = !enable;
  }

  updateGameUI() {
    switch (this.game.state) {
      case 'idle':
        this.elements.status.textContent = "Prêt à jouer";
        this.enableGameButtons(false);
        break;
      case 'playing':
        this.elements.status.textContent = this.game.isMyTurn ? "À toi de jouer !" : "Adversaire joue...";
        this.enableGameButtons(this.game.isMyTurn);
        break;
      case 'game_over':
        this.enableGameButtons(false);
        break;
    }
  }

  // ========== ÉCOUTEURS D'ÉVÉNEMENTS ==========
  setupEventListeners(game) {
    this.game = game;
    this.elements.rockBtn.onclick = () => game.sendMove('Pierre');
    this.elements.paperBtn.onclick = () => game.sendMove('Feuille');
    this.elements.scissorsBtn.onclick = () => game.sendMove('Ciseaux');
  }
}
