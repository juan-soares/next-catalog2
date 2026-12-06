import "server-only";

import { findAttributes } from "./find-attributes.repository";

export const attributeRepository = {
  find: findAttributes,
};
