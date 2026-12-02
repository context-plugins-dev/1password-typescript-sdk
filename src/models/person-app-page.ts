import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { personAppSchema, type PersonApp } from "./person-app.js";

export type PersonAppPage = {
  /** The URL of the next page of results. Absent when there are no more results. */
  next?: string;
  /** The page of results. */
  results?: PersonApp[];
};

export const personAppPageSchema: Schema<PersonAppPage> = s.object<PersonAppPage>({
  next: s.optional(s.string()),
  results: s.optional(s.array(s.lazy(() => personAppSchema))),
});
