import "server-only";

import { findAttributes } from "./find-attributes.repository";
import { createAttribute } from "./create-attribute.repository";
import { deleteAttributeById } from "./delete-attribute-by-id.repository";

export const attributeRepository = {
  find: findAttributes,

  createOne: createAttribute,
  deleteOne: deleteAttributeById,
};
