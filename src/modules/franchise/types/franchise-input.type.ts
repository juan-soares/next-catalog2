import { z } from "zod";
import { addFranchiseSchema } from "@/modules/franchise/schemas";

export type FranchiseInput = z.infer<typeof addFranchiseSchema>;
