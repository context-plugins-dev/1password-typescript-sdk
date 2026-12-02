import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Information about the client application used in an event. */
export type EventClient = {
  /** The name of the 1Password application. */
  appName?: string;
  /** The version of the application. */
  appVersion?: string;
  /** The name of the operating system platform. */
  platformName?: string;
  /** The version of the operating system. */
  platformVersion?: string;
  /** The name of the operating system. */
  osName?: string;
  /** The version of the operating system. */
  osVersion?: string;
  /** The IP address of the client. */
  ip?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventClientSchema: Schema<EventClient> = s.object<EventClient>(
  {
    appName: s.optional(s.string()),
    appVersion: s.optional(s.string()),
    platformName: s.optional(s.string()),
    platformVersion: s.optional(s.string()),
    osName: s.optional(s.string()),
    osVersion: s.optional(s.string()),
    ip: s.optional(s.string()),
    _keysMap: {
      appName: "app_name",
      appVersion: "app_version",
      platformName: "platform_name",
      platformVersion: "platform_version",
      osName: "os_name",
      osVersion: "os_version",
    },
  },
  { additionalProperties: s.json() },
);
