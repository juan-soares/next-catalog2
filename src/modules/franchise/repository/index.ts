import "server-only";
import { findFranchises } from "./find-franchises.repository";
import { createFranchise } from "./create-franchise.repository";
import { findFranchise } from "./find-franchise.repository";
import { deleteFranchiseById } from "./delete-franchise-by-id.repository";
import { findFranchiseAncestors } from "./find-franchise-ancestors.repository";

export const franchiseRepository = {
  findOne: findFranchise,
  find: findFranchises,
  findAncestors: findFranchiseAncestors,

  createOne: createFranchise,
  deleteOne: deleteFranchiseById,
};
