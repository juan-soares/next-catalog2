import "server-only";

import { findAttributes } from "./find-attributes.repository";
import { createAttribute } from "./create-attribute.repository";

export const attributeRepository = {
  find: findAttributes,

  createOne: createAttribute,
};
