import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** A line item on a contract */
export type ContractLineItem = {
  /** Your own external ID for the line item. Either all line items have one, or none do. */
  externalId?: string | null;
  /** A description of the line item */
  description?: string | null;
  /** Notes about the line item */
  notes?: string | null;
  /** The number of units */
  unitCount?: number | null;
  /** The amount, in the currency given by currency */
  amount?: number | null;
  /** The ISO currency code for amount. Defaults to your base currency. */
  currency?: string | null;
  /** The amount converted to your base currency */
  baseAmount?: number | null;
  /** Your base ISO currency code */
  baseCurrency?: string | null;
  /** (ISO format) The line item's start date */
  startDate?: Date | null;
  /** (ISO format) The line item's end date */
  endDate?: Date | null;
};

export const contractLineItemSchema: Schema<ContractLineItem> = s.object<ContractLineItem>({
  externalId: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
  notes: s.optionalNullable(s.string()),
  unitCount: s.optionalNullable(s.int()),
  amount: s.optionalNullable(s.float64()),
  currency: s.optionalNullable(s.string()),
  baseAmount: s.optionalNullable(s.float64()),
  baseCurrency: s.optionalNullable(s.string()),
  startDate: s.optionalNullable(s.dateTime()),
  endDate: s.optionalNullable(s.dateTime()),
});
