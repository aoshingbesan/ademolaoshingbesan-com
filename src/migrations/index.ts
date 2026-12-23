import * as migration_20260916_211350_initial from './20260916_211350_initial';
import * as migration_20260916_215037_add_home_about_globals from './20260916_215037_add_home_about_globals';
import * as migration_20260917_090402_add_project_slug from './20260917_090402_add_project_slug';
import * as migration_20260917_103202_remove_case_study_field from './20260917_103202_remove_case_study_field';
import * as migration_20260917_103256_add_case_study_blocks from './20260917_103256_add_case_study_blocks';
import * as migration_20260917_123928_separate_selected_works from './20260917_123928_separate_selected_works';
import * as migration_20260917_125708_remove_home_marquee_fields from './20260917_125708_remove_home_marquee_fields';
import * as migration_20260927_145354_add_home_snapshot from './20260927_145354_add_home_snapshot';
import * as migration_20260927_191211_remove_home_companies_snapshot from './20260927_191211_remove_home_companies_snapshot';
import * as migration_20261009_205831_add_home_hero_fields from './20261009_205831_add_home_hero_fields';
import * as migration_20261009_212254_add_project_selected_works_fields from './20261009_212254_add_project_selected_works_fields';
import * as migration_20261009_220219_add_project_tags from './20261009_220219_add_project_tags';
import * as migration_20261009_224706_add_about_education from './20261009_224706_add_about_education';
import * as migration_20261011_122942_add_home_minimal_hero_fields from './20261011_122942_add_home_minimal_hero_fields';
import * as migration_20261011_152919_add_home_shipped_work from './20261011_152919_add_home_shipped_work';
import * as migration_20261011_163135_remove_home_orphaned_fields from './20261011_163135_remove_home_orphaned_fields';
import * as migration_20261011_164017_remove_home_lately_location from './20261011_164017_remove_home_lately_location';
import * as migration_20261011_191725_add_home_also_building from './20261011_191725_add_home_also_building';
import * as migration_20261012_004915_add_project_cta_fields from './20261012_004915_add_project_cta_fields';
import * as migration_20261202_223500_add_lanes_and_case_fields from './20261202_223500_add_lanes_and_case_fields';
import * as migration_20261208_211639_add_image_placement from './20261208_211639_add_image_placement';
import * as migration_20261211_224746_add_resume_global from './20261211_224746_add_resume_global';
import * as migration_20261212_195611_add_chat_questions from './20261212_195611_add_chat_questions';
import * as migration_20261213_232059_add_options_block from './20261213_232059_add_options_block';
import * as migration_20261223_001325_remove_unused_project_fields from './20261223_001325_remove_unused_project_fields';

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
    name: '20260917_125708_remove_home_marquee_fields',
  },
  {
    up: migration_20260927_145354_add_home_snapshot.up,
    down: migration_20260927_145354_add_home_snapshot.down,
    name: '20260927_145354_add_home_snapshot',
  },
  {
    up: migration_20260927_191211_remove_home_companies_snapshot.up,
    down: migration_20260927_191211_remove_home_companies_snapshot.down,
    name: '20260927_191211_remove_home_companies_snapshot',
  },
  {
    up: migration_20261009_205831_add_home_hero_fields.up,
    down: migration_20261009_205831_add_home_hero_fields.down,
    name: '20261009_205831_add_home_hero_fields',
  },
  {
    up: migration_20261009_212254_add_project_selected_works_fields.up,
    down: migration_20261009_212254_add_project_selected_works_fields.down,
    name: '20261009_212254_add_project_selected_works_fields',
  },
  {
    up: migration_20261009_220219_add_project_tags.up,
    down: migration_20261009_220219_add_project_tags.down,
    name: '20261009_220219_add_project_tags',
  },
  {
    up: migration_20261009_224706_add_about_education.up,
    down: migration_20261009_224706_add_about_education.down,
    name: '20261009_224706_add_about_education',
  },
  {
    up: migration_20261011_122942_add_home_minimal_hero_fields.up,
    down: migration_20261011_122942_add_home_minimal_hero_fields.down,
    name: '20261011_122942_add_home_minimal_hero_fields',
  },
  {
    up: migration_20261011_152919_add_home_shipped_work.up,
    down: migration_20261011_152919_add_home_shipped_work.down,
    name: '20261011_152919_add_home_shipped_work',
  },
  {
    up: migration_20261011_163135_remove_home_orphaned_fields.up,
    down: migration_20261011_163135_remove_home_orphaned_fields.down,
    name: '20261011_163135_remove_home_orphaned_fields',
  },
  {
    up: migration_20261011_164017_remove_home_lately_location.up,
    down: migration_20261011_164017_remove_home_lately_location.down,
    name: '20261011_164017_remove_home_lately_location',
  },
  {
    up: migration_20261011_191725_add_home_also_building.up,
    down: migration_20261011_191725_add_home_also_building.down,
    name: '20261011_191725_add_home_also_building',
  },
  {
    up: migration_20261012_004915_add_project_cta_fields.up,
    down: migration_20261012_004915_add_project_cta_fields.down,
    name: '20261012_004915_add_project_cta_fields',
  },
  {
    up: migration_20261202_223500_add_lanes_and_case_fields.up,
    down: migration_20261202_223500_add_lanes_and_case_fields.down,
    name: '20261202_223500_add_lanes_and_case_fields',
  },
  {
    up: migration_20261208_211639_add_image_placement.up,
    down: migration_20261208_211639_add_image_placement.down,
    name: '20261208_211639_add_image_placement',
  },
  {
    up: migration_20261211_224746_add_resume_global.up,
    down: migration_20261211_224746_add_resume_global.down,
    name: '20261211_224746_add_resume_global',
  },
  {
    up: migration_20261212_195611_add_chat_questions.up,
    down: migration_20261212_195611_add_chat_questions.down,
    name: '20261212_195611_add_chat_questions',
  },
  {
    up: migration_20261213_232059_add_options_block.up,
    down: migration_20261213_232059_add_options_block.down,
    name: '20261213_232059_add_options_block',
  },
  {
    up: migration_20261223_001325_remove_unused_project_fields.up,
    down: migration_20261223_001325_remove_unused_project_fields.down,
    name: '20261223_001325_remove_unused_project_fields'
  },
];
