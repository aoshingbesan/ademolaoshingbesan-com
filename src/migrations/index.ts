import * as migration_20260916_211350_initial from './20260916_211350_initial';

export const migrations = [
  {
    up: migration_20260916_211350_initial.up,
    down: migration_20260916_211350_initial.down,
    name: '20260916_211350_initial'
  },
];
