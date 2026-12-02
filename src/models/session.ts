import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Information about the session in which the action occurred. */
export type Session = {
  /** The UUID of the session. */
  uuid?: string;
  /** When the session was created. */
  loginTime?: Date;
  /** The UUID of the device used. */
  deviceUuid?: string;
  /** The IP address of the client. */
  ip?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionSchema: Schema<Session> = s.object<Session>(
  {
    uuid: s.optional(s.string()),
    loginTime: s.optional(s.dateTime()),
    deviceUuid: s.optional(s.string()),
    ip: s.optional(s.string()),
    _keysMap: {
      loginTime: "login_time",
      deviceUuid: "device_uuid",
    },
  },
  { additionalProperties: s.json() },
);
