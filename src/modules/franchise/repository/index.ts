import "server-only";
import { findFranchises } from "./find-franchises.repository";
import { createFranchise } from "./create-franchise.repository";

export const franchiseRepository = {
  find: findFranchises,

  createOne: createFranchise,
};
