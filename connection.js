// ========== CONSTANTES DE CONNEXION ==========
export const CONNECTION_STATES = {
  DISCONNECTED: 'disconnected',
  CONNECTING: 'connecting',
  CONNECTED: 'connected'
};

// ========== CLASSE Connection ==========
export class Connection {
  constructor() {
    this.state = CONNECTION_STATES.DISCONNECTED;
    this.peer = null;
    this.conn = null;
    this.myId = this.generateId();
    this.opponentId = null;
    this.game = null;
    this.ui = null;
  }

  generateId() {
    return 'player-' + Math.random().toString(36).substring(2, 9);
  }

  // ========== INITIALISATION ==========
  setGame(game) {
    this.game = game;
  }

  setUI(ui) {
    this.ui = ui;
  }

  // ========== GESTION DES ÉTATS DE CONNEXION ==========
  setConnectionState(newState) {
    this.state = newState;
    this.ui.updateConnectionUI();
  }

  // ========== CONNEXION PEERJS ==========
  initPeer() {
    this.peer = new Peer(this.myId);
    this.peer.on('open', (id) => {
      this.ui.setConnectionMyId(id);
      this.setConnectionState(CONNECTION_STATES.DISCONNECTED);
    });
    this.peer.on('connection', (connection) => {
      this.setupConnection(connection);
    });
  }

  connect(opponentId) {
    this.opponentId = opponentId;
    this.conn = this.peer.connect(opponentId);
    this.setupConnection(this.conn);
    this.setConnectionState(CONNECTION_STATES.CONNECTING);
  }

  reconnect() {
    if (!this.opponentId) return;
    this.conn = this.peer.connect(this.opponentId);
    this.setupConnection(this.conn);
    this.setConnectionState(CONNECTION_STATES.CONNECTING);
  }

  setupConnection(connection) {
    this.conn = connection;

    connection.on('open', () => {
      this.setConnectionState(CONNECTION_STATES.CONNECTED);
      const isMyTurn = Math.random() > 0.5;
      connection.send(JSON.stringify({ type: 'init', isMyTurn }));
      this.game.onGameStart(isMyTurn);
    });

    connection.on('data', (data) => {
      const message = JSON.parse(data);
      if (message.type === 'move') {
        this.game.onMoveReceived(message.move);
      }
    });

    connection.on('close', () => {
      this.setConnectionState(CONNECTION_STATES.DISCONNECTED);
    });

    connection.on('error', (err) => {
      console.error("Erreur de connexion:", err);
      this.setConnectionState(CONNECTION_STATES.DISCONNECTED);
    });
  }

  // ========== ENVOI DE MESSAGES ==========
  sendMove(move) {
    if (this.conn && this.conn.open) {
      this.conn.send(JSON.stringify({ type: 'move', move }));
    }
  }
}
