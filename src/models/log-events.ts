import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { logEventSchema, type LogEvent } from "./log-event.js";

export type LogEvents = {
  /**
   * A cursor URL for the next page of results. Unlike the rest of the SaaS Manager API (which
   * returns no value once paging is complete), the audit log is an append-only stream: this URL
   * always points at where to resume, so keep following it to receive new events as they are
   * written. The same URL is also returned in the `link` response header with `rel="next"`.
   */
  next?: string;
  /**
   * The audit log events for this page, oldest first (or newest first when sortOrder is
   * DESCENDING).
   */
  results?: LogEvent[];
};

export const logEventsSchema: Schema<LogEvents> = s.object<LogEvents>({
  next: s.optional(s.string()),
  results: s.optional(s.array(s.lazy(() => logEventSchema))),
});
