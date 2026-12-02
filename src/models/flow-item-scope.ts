import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { flowAppUserSchema, type FlowAppUser } from "./flow-app-user.js";
import { flowAppSchema, type FlowApp } from "./flow-app.js";
import { flowPersonSchema, type FlowPerson } from "./flow-person.js";
import { flowTaskSchema, type FlowTask } from "./flow-task.js";

export type FlowItemScope = {
  /** The single person the run operates on, if any. */
  person?: FlowPerson;
  /** The set of people the run operates on, if any. */
  people?: FlowPerson[];
  /** The single application the run operates on, if any. */
  app?: FlowApp;
  /** The set of applications the run operates on, if any. */
  apps?: FlowApp[];
  /** The single application account the run operates on, if any. */
  appUser?: FlowAppUser;
  /** The set of application accounts the run operates on, if any. */
  appUsers?: FlowAppUser[];
  /** The task the run operates on, if any. */
  task?: FlowTask;
  /**
   * The requested workflow variable values, keyed by variable ID. Only returned for variables named
   * in the "variables" query parameter.
   */
  variables?: Record<string, unknown>;
};

export const flowItemScopeSchema: Schema<FlowItemScope> = s.object<FlowItemScope>({
  person: s.optional(s.lazy(() => flowPersonSchema)),
  people: s.optional(s.array(s.lazy(() => flowPersonSchema))),
  app: s.optional(s.lazy(() => flowAppSchema)),
  apps: s.optional(s.array(s.lazy(() => flowAppSchema))),
  appUser: s.optional(s.lazy(() => flowAppUserSchema)),
  appUsers: s.optional(s.array(s.lazy(() => flowAppUserSchema))),
  task: s.optional(s.lazy(() => flowTaskSchema)),
  variables: s.optional(s.record(s.string(), s.unknown())),
});
