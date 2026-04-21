import { Song } from './types';

export const SONGS: Song[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'Cyber Synth AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl: 'https://picsum.photos/seed/neon/400/400'
  },
  {
    id: '2',
    title: 'Digital Midnight',
    artist: 'Future Echoes',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverUrl: 'https://picsum.photos/seed/cyber/400/400'
  },
  {
    id: '3',
    title: 'Synthwave Dreams',
    artist: 'Retro Flow',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverUrl: 'https://picsum.photos/seed/synth/400/400'
  }
];

export const GRID_SIZE = 20;
export const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 }
];
export const INITIAL_DIRECTION = 'UP';
export const GAME_SPEED = 100; // ms
