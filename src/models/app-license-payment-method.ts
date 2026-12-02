import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AppLicensePaymentMethod = {
  CreditCard: "CreditCard",
  Invoice: "Invoice",
} as const;
export type AppLicensePaymentMethod =
  | (typeof AppLicensePaymentMethod)[keyof typeof AppLicensePaymentMethod]
  | (string & {});

export const appLicensePaymentMethodSchema: EnumSchema<AppLicensePaymentMethod> =
  s.enumOf<AppLicensePaymentMethod>(AppLicensePaymentMethod);
