import "server-only";
import { findFranchises } from "./find-franchises.repository";

export const franchiseRepository = {
  find: findFranchises,
};
