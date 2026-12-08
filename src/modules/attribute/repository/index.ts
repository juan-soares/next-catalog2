import "server-only";

import { findAttributes } from "./find-attributes.repository";
import { createAttribute } from "./create-attribute.repository";
import { deleteAttributeById } from "./delete-attribute-by-id.repository";
import { findAttribute } from "./find-attribute.repository";
import { updateAttribute } from "./update-attribute.repository";

export const attributeRepository = {
  findOne: findAttribute,
  find: findAttributes,

  createOne: createAttribute,
  updateOne: updateAttribute,
  deleteOne: deleteAttributeById,
};
