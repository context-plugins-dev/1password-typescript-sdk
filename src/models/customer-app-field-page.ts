import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { appFieldSchema, type AppField } from "./app-field.js";

export type CustomerAppFieldPage = {
  /** The URL of the next page of results. Absent when there are no more results. */
  next?: string;
  /** The page of results. */
  results?: AppField[];
};

export const customerAppFieldPageSchema: Schema<CustomerAppFieldPage> = s.object<CustomerAppFieldPage>({
  next: s.optional(s.string()),
  results: s.optional(s.array(s.lazy(() => appFieldSchema))),
});
