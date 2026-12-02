import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** A document linked to a contract */
export type ContractDocument = {
  /** A URL linking to the document */
  linkUrl?: string | null;
  /** A description of the document */
  description?: string | null;
};

export const contractDocumentSchema: Schema<ContractDocument> = s.object<ContractDocument>({
  linkUrl: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
});
