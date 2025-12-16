import {
  LitElement,
  html,
  css,
} from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";

export class WsChat extends LitElement {
  static properties = {
    url: { type: String }, // <ws-chat url="ws://...">
    connected: { type: Boolean, state: true },
    messages: { type: Array, state: true },
  };

  static styles = css`
    .chat {
      border: 1px solid #ccc;
      padding: 10px;
      width: 300px;
      font-family: sans-serif;
    }
    .output {
      border: 1px solid #999;
      height: 150px;
      overflow-y: auto;
      margin-bottom: 10px;
      padding: 5px;
      background: #f9f9f9;
    }
    .input-row {
      display: flex;
      gap: 5px;
    }
    input {
      flex: 1;
      padding: 5px;
    }
    button {
      padding: 5px 10px;
    }
    button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    p {
      margin: 4px 0;
    }
  `;

  constructor() {
    super();
    this.url = ""; // default computed in connect()
    this.connected = false;
    this.messages = [];
    this._ws = null;
  }

  connectedCallback() {
    super.connectedCallback();
    this._connect();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._close();
  }

  updated(changed) {
    // If url attribute changes at runtime, reconnect
    if (changed.has("url")) {
      this._connect(true);
    }
  }

  render() {
    return html`
      <div class="chat">
        <div class="output">${this.messages.map((m) => html`<p>${m}</p>`)}</div>

        <div class="input-row">
          <input @keydown=${this._onKeyDown} placeholder="Type a message..." />
          <button ?disabled=${!this.connected} @click=${this.sendMessage}>
            Send
          </button>
        </div>
      </div>
    `;
  }

  _onKeyDown = (e) => {
    if (e.key === "Enter") this.sendMessage();
  };

  _add(msg) {
    this.messages = [...this.messages, msg];

    // auto-scroll after render
    this.updateComplete.then(() => {
      const out = this.renderRoot.querySelector(".output");
      out.scrollTop = out.scrollHeight;
    });
  }

  _defaultUrl() {
    const proto = location.protocol === "https:" ? "wss" : "ws";
    return `${proto}://${location.host}/ws`;
  }

  _connect(force = false) {
    const target = this.url?.trim() || this._defaultUrl();
    if (!force && this._ws && this._ws.readyState === WebSocket.OPEN) return;

    this._close();
    this.connected = false;

    this._ws = new WebSocket(target);
    this._ws.onopen = () => {
      this.connected = true;
      this._add("Connected to server.");
    };
    this._ws.onclose = () => {
      this.connected = false;
      this._add("Disconnected from server.");
    };
    this._ws.onmessage = (e) => this._add("Server: " + e.data);
  }

  _close() {
    if (!this._ws) return;
    try {
      this._ws.close(1000);
    } catch {}
    this._ws = null;
  }

  sendMessage = () => {
    const input = this.renderRoot.querySelector("input");
    const msg = input.value.trim();
    if (!msg || !this._ws || this._ws.readyState !== WebSocket.OPEN) return;

    this._ws.send(msg);
    this._add("You: " + msg);
    input.value = "";
    input.focus();
  };
}

customElements.define("ws-chat", WsChat);
