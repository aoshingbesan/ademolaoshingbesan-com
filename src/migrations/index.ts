import * as migration_20260916_211350_initial from './20260916_211350_initial';
import * as migration_20260916_215037_add_home_about_globals from './20260916_215037_add_home_about_globals';
import * as migration_20260917_090402_add_project_slug from './20260917_090402_add_project_slug';

export const migrations = [
  {
    up: migration_20260916_211350_initial.up,
    down: migration_20260916_211350_initial.down,
    name: '20260916_211350_initial',
  },
  {
    up: migration_20260916_215037_add_home_about_globals.up,
    down: migration_20260916_215037_add_home_about_globals.down,
    name: '20260916_215037_add_home_about_globals',
  },
  {
    up: migration_20260917_090402_add_project_slug.up,
    down: migration_20260917_090402_add_project_slug.down,
    name: '20260917_090402_add_project_slug'
  },
];
