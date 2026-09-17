import * as migration_20260916_211350_initial from './20260916_211350_initial';
import * as migration_20260916_215037_add_home_about_globals from './20260916_215037_add_home_about_globals';
import * as migration_20260917_090402_add_project_slug from './20260917_090402_add_project_slug';
import * as migration_20260917_103202_remove_case_study_field from './20260917_103202_remove_case_study_field';
import * as migration_20260917_103256_add_case_study_blocks from './20260917_103256_add_case_study_blocks';
import * as migration_20260917_123928_separate_selected_works from './20260917_123928_separate_selected_works';
import * as migration_20260917_125708_remove_home_marquee_fields from './20260917_125708_remove_home_marquee_fields';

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
    name: '20260917_090402_add_project_slug',
  },
  {
    up: migration_20260917_103202_remove_case_study_field.up,
    down: migration_20260917_103202_remove_case_study_field.down,
    name: '20260917_103202_remove_case_study_field',
  },
  {
    up: migration_20260917_103256_add_case_study_blocks.up,
    down: migration_20260917_103256_add_case_study_blocks.down,
    name: '20260917_103256_add_case_study_blocks',
  },
  {
    up: migration_20260917_123928_separate_selected_works.up,
    down: migration_20260917_123928_separate_selected_works.down,
    name: '20260917_123928_separate_selected_works',
  },
  {
    up: migration_20260917_125708_remove_home_marquee_fields.up,
    down: migration_20260917_125708_remove_home_marquee_fields.down,
    name: '20260917_125708_remove_home_marquee_fields'
  },
];
