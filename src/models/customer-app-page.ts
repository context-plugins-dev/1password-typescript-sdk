import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { appSchema, type App } from "./app.js";

export type CustomerAppPage = {
  /** The URL of the next page of results. Absent when there are no more results. */
  next?: string;
  /** The page of results. */
  results?: App[];
};

export const customerAppPageSchema: Schema<CustomerAppPage> = s.object<CustomerAppPage>({
  next: s.optional(s.string()),
  results: s.optional(s.array(s.lazy(() => appSchema))),
});
