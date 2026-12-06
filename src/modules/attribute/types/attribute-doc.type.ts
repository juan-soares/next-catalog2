import { HydratedDocument } from "mongoose";
import type { Attribute } from "@/modules/attribute/types";

export type AttributeDoc = HydratedDocument<Attribute>;
