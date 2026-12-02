import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { appAccountSchema, type AppAccount } from "./app-account.js";
import {
  statusSaaSManagerApplicationsApiSchema,
  type StatusSaaSManagerApplicationsApi,
} from "./status-saa-smanager-applications-api.js";

/** An application a person has an account on */
export type PersonApp = {
  /** The application's unique ID */
  id?: string;
  /** The application name */
  name?: string;
  /** The application's status in SaaS Manager. */
  status?: StatusSaaSManagerApplicationsApi;
  /** The person's account on the application */
  appUser?: AppAccount;
};

export const personAppSchema: Schema<PersonApp> = s.object<PersonApp>({
  id: s.optional(s.string()),
  name: s.optional(s.string()),
  status: s.optional(s.lazy(() => statusSaaSManagerApplicationsApiSchema)),
  appUser: s.optional(s.lazy(() => appAccountSchema)),
});
