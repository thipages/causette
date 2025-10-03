// ========== CLASSE ConnectionUI ==========
export class ConnectionUI {
  constructor() {
    this.elements = {
      myId: document.getElementById('connection-my-id'),
      otherId: document.getElementById('connection-other-id'),
      connectBtn: document.getElementById('connection-connect-btn'),
      reconnectBtn: document.getElementById('connection-reconnect-btn'),
      status: document.getElementById('connection-status')
    };
  }

  // ========== MISE À JOUR DE L'UI DE CONNEXION ==========
  setConnectionMyId(id) {
    this.elements.myId.textContent = id;
  }

  setConnectionStatus(message) {
    this.elements.status.textContent = message;
  }

  updateConnectionUI() {
    switch (this.connection.state) {
      case 'disconnected':
        this.setConnectionStatus("Déconnecté. Clique sur 'Se connecter'.");
        this.elements.reconnectBtn.style.display = 'none';
        this.elements.connectBtn.style.display = 'inline';
        break;
      case 'connecting':
        this.setConnectionStatus("Connexion en cours...");
        this.elements.connectBtn.style.display = 'none';
        break;
      case 'connected':
        this.setConnectionStatus("Connecté !");
        this.elements.reconnectBtn.style.display = 'none';
        break;
    }
  }

  // ========== ÉCOUTEURS D'ÉVÉNEMENTS ==========
  setupEventListeners(connection) {
    this.connection = connection;
    this.elements.connectBtn.onclick = () => connection.connect(this.elements.otherId.value);
    this.elements.reconnectBtn.onclick = () => connection.reconnect();
  }
}
