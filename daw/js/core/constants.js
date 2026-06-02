export const TRACK_COLORS = [
  '#D4AF37', '#C0392B', '#2980B9',
  '#27AE60', '#8E44AD', '#E67E22',
  '#16A085', '#D35400'
];

export const TRACK_HEIGHT = 80;
export const HEADER_WIDTH = 200;
export const MIN_ZOOM = 50;
export const MAX_ZOOM = 400;
export const DEFAULT_ZOOM = 100;
export const PIXELS_PER_BEAT = DEFAULT_ZOOM;

export const INSTRUMENT_TYPES = {
  SYNTH_PAD: 'synth-pad',
  PIANO: 'piano',
  BASS: 'bass'
};

export const EFFECT_TYPES = {
  REVERB: 'reverb',
  DELAY: 'delay',
  EQ3: 'eq3'
};

export const IPC_CHANNELS = {
  DAW_OPEN: 'daw:open',
  DAW_LOAD_AUDIO: 'daw:load-audio',
  DAW_EXPORT_DONE: 'daw:export-done',
  DAW_REQUEST_FFMPEG: 'daw:request-ffmpeg',
  FFMPEG_PROGRESS: 'ffmpeg:progress',
  FFMPEG_DONE: 'ffmpeg:done'
};
