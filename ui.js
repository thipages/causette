// ========== CLASSE UI ==========
export class UI {
  constructor() {
    this.elements = {
      myId: document.getElementById('my-id'),
      otherId: document.getElementById('other-id'),
      connectBtn: document.getElementById('connect-btn'),
      reconnectBtn: document.getElementById('reconnect-btn'),
      rockBtn: document.getElementById('rock'),
      paperBtn: document.getElementById('paper'),
      scissorsBtn: document.getElementById('scissors'),
      status: document.getElementById('status'),
      result: document.getElementById('result')
    };
  }

  // ========== MISE À JOUR DE L'UI ==========
  setMyId(id) {
    this.elements.myId.textContent = id;
  }

  setStatus(message) {
    this.elements.status.textContent = message;
  }

  setResult(message) {
    this.elements.result.textContent = message;
  }

  enableGameButtons(enable) {
    this.elements.rockBtn.disabled = !enable;
    this.elements.paperBtn.disabled = !enable;
    this.elements.scissorsBtn.disabled = !enable;
  }

  updateUI(gameState) {
    switch (gameState) {
      case 'init':
        this.setStatus("Prêt ! Partage ton ID avec un ami.");
        this.enableGameButtons(false);
        this.elements.reconnectBtn.style.display = 'none';
        break;
      case 'connecting':
        this.setStatus(`Connexion en cours...`);
        this.enableGameButtons(false);
        break;
      case 'waiting':
        this.setStatus("Adversaire joue...");
        this.enableGameButtons(false);
        break;
      case 'playing':
        this.setStatus("À toi de jouer !");
        this.enableGameButtons(true);
        break;
      case 'disconnected':
        this.setStatus("Adversaire déconnecté. Clique sur 'Reconnecter'.");
        this.enableGameButtons(false);
        this.elements.reconnectBtn.style.display = 'inline';
        break;
    }
  }

  // ========== ÉCOUTEURS D'ÉVÉNEMENTS ==========
  setupEventListeners(game) {
    this.elements.connectBtn.onclick = () => game.connect(this.elements.otherId.value);
    this.elements.reconnectBtn.onclick = () => game.reconnect();
    this.elements.rockBtn.onclick = () => game.sendMove('Pierre');
    this.elements.paperBtn.onclick = () => game.sendMove('Feuille');
    this.elements.scissorsBtn.onclick = () => game.sendMove('Ciseaux');
  }
}
