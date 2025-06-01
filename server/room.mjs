export class Room {
  constructor() { this.history = []; }
  push(text){
    const entry = { text, at: Date.now() };
    this.history.push(entry);
    if (this.history.length > 50) this.history.shift();
    return entry;
  }
}
