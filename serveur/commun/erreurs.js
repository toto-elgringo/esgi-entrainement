export class ErreurSynchro extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'ErreurSynchro';
    this.code = code;
  }
}

export class ErreurHttp extends Error {
  constructor(statut, message, entetes = {}) {
    super(message);
    this.statut = statut;
    this.entetes = entetes;
  }
}
