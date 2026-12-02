import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { appAccountSchema, type AppAccount } from "./app-account.js";

export type CustomerAppUserPage = {
  /** The URL of the next page of results. Absent when there are no more results. */
  next?: string;
  /** The page of results. */
  results?: AppAccount[];
};

export const customerAppUserPageSchema: Schema<CustomerAppUserPage> = s.object<CustomerAppUserPage>({
  next: s.optional(s.string()),
  results: s.optional(s.array(s.lazy(() => appAccountSchema))),
});
