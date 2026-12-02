import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** A team that a person can belong to */
export type Team = {
  /** The team's unique ID. Omit when creating a team by name. */
  id?: string | null;
  /** The team's name */
  name?: string | null;
};

export const teamSchema: Schema<Team> = s.object<Team>({
  id: s.optionalNullable(s.string()),
  name: s.optionalNullable(s.string()),
});
