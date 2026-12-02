import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { scimResourceTypeSchema, type ScimResourceType } from "./scim-resource-type.js";

export type ScimResourceTypeScimListResponse = {
  /** The total number of results matching the query, across all pages. */
  totalResults?: number;
  /** The number of results returned in this page. */
  itemsPerPage?: number;
  /** The 1-based index of the first result in this page. */
  startIndex?: number;
  /** The SCIM schema URIs for this response. Always the SCIM `ListResponse` schema. */
  schemas?: string[];
  /** The resources returned in this page. */
  resources?: ScimResourceType[];
};

export const scimResourceTypeScimListResponseSchema: Schema<ScimResourceTypeScimListResponse> =
  s.object<ScimResourceTypeScimListResponse>({
    totalResults: s.optional(s.int()),
    itemsPerPage: s.optional(s.int()),
    startIndex: s.optional(s.int()),
    schemas: s.optional(s.array(s.string())),
    resources: s.optional(s.array(s.lazy(() => scimResourceTypeSchema))),
    _keysMap: {
      resources: "Resources",
    },
  });
