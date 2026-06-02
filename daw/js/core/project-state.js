class ProjectState {
  constructor() {
    this.project = {
      id: this._generateId(),
      name: 'Yeni Proje',
      bpm: 120,
      timeSignature: [4, 4],
      duration: 180,
      tracks: [],
      master: { volume: 1, effects: [] }
    };
    this._listeners = [];
  }

  get(key) {
    return key ? this.project[key] : this.project;
  }

  set(key, value) {
    this.project[key] = value;
    this._notify({ type: 'update', key, value });
  }

  addTrack(track) {
    this.project.tracks.push(track);
    this._notify({ type: 'track-added', track });
  }

  removeTrack(id) {
    this.project.tracks =
      this.project.tracks.filter(t => t.id !== id);
    this._notify({ type: 'track-removed', id });
  }

  updateTrack(id, changes) {
    const track = this.project.tracks.find(t => t.id === id);
    if (track) {
      Object.assign(track, changes);
      this._notify({ type: 'track-updated', id, changes });
    }
  }

  subscribe(listener) {
    this._listeners.push(listener);
    return () => {
      this._listeners =
        this._listeners.filter(l => l !== listener);
    };
  }

  _notify(event) {
    this._listeners.forEach(l => l(event));
  }

  _generateId() {
    return 'ss_' + Math.random().toString(36).substr(2, 9);
  }

  toJSON() { return JSON.stringify(this.project, null, 2); }

  fromJSON(json) {
    this.project = JSON.parse(json);
    this._notify({ type: 'project-loaded' });
  }
}

export default new ProjectState();
