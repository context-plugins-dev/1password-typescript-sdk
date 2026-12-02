import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** A team together with its parent team ID */
export type TeamListItem = {
  /** The ID of the parent team, or null for a root team */
  parentId?: string | null;
  /** The team's unique ID. Omit when creating a team by name. */
  id?: string | null;
  /** The team's name */
  name?: string | null;
};

export const teamListItemSchema: Schema<TeamListItem> = s.object<TeamListItem>({
  parentId: s.optionalNullable(s.string()),
  id: s.optionalNullable(s.string()),
  name: s.optionalNullable(s.string()),
});
