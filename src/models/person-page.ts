import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { personSchema, type Person } from "./person.js";

export type PersonPage = {
  /** The URL of the next page of results. Absent when there are no more results. */
  next?: string;
  /** The page of results. */
  results?: Person[];
};

export const personPageSchema: Schema<PersonPage> = s.object<PersonPage>({
  next: s.optional(s.string()),
  results: s.optional(s.array(s.lazy(() => personSchema))),
});
