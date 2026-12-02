import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The request body for updating a partner billing account. */
export type UpdateAccountRequest = {
  /**
   * The date and time to schedule removal of the customer's billing account from the partner
   * billing service. ISO 8601 format.
   */
  endsAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAccountRequestSchema: Schema<UpdateAccountRequest> = s.object<UpdateAccountRequest>(
  {
    endsAt: s.optional(s.dateTime()),
    _keysMap: {
      endsAt: "ends_at",
    },
  },
  { additionalProperties: s.json() },
);
