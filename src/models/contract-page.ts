import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { contractSchema, type Contract } from "./contract.js";

export type ContractPage = {
  /** The URL of the next page of results. Absent when there are no more results. */
  next?: string;
  /** The page of results. */
  results?: Contract[];
};

export const contractPageSchema: Schema<ContractPage> = s.object<ContractPage>({
  next: s.optional(s.string()),
  results: s.optional(s.array(s.lazy(() => contractSchema))),
});
