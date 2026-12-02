import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** A team and its child teams, nested as a tree */
export type TeamTree = {
  /** The team's immediate child teams */
  children?: TeamTree[];
  /** The team's unique ID. Omit when creating a team by name. */
  id?: string;
  /** The team's name */
  name?: string;
};

export const teamTreeSchema: Schema<TeamTree> = s.object<TeamTree>({
  children: s.optional(s.array(s.lazy(() => teamTreeSchema))),
  id: s.optional(s.string()),
  name: s.optional(s.string()),
});
