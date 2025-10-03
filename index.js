import { Game } from './game.js';
import { Connection } from './connection.js';
import { GameUI } from './game-ui.js';
import { ConnectionUI } from './connection-ui.js';

// Initialisation
const game = new Game();
const connection = new Connection();
const gameUI = new GameUI();
const connectionUI = new ConnectionUI();

// Lier les modules
game.setUI(gameUI);
connection.setGame(game);
connection.setUI(connectionUI);
gameUI.setupEventListeners(game);
connectionUI.setupEventListeners(connection);

// Initialiser PeerJS
connection.initPeer();
