import "server-only";
import { findFranchises } from "./find-franchises.repository";
import { createFranchise } from "./create-franchise.repository";
import { findFranchise } from "./find-franchise.repository";

export const franchiseRepository = {
  findOne: findFranchise,
  find: findFranchises,

  createOne: createFranchise,
};
