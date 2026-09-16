import type { SchemaTypeDefinition } from "sanity";

import { project } from "./project";
import { experiment } from "./experiment";
import { visual } from "./visual";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [project, experiment, visual],
};
