import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The category of the item. */
export const Category = {
  Login: "LOGIN",
  Password: "PASSWORD",
  ApiCredential: "API_CREDENTIAL",
  Server: "SERVER",
  Database: "DATABASE",
  CreditCard: "CREDIT_CARD",
  Membership: "MEMBERSHIP",
  Passport: "PASSPORT",
  SoftwareLicense: "SOFTWARE_LICENSE",
  OutdoorLicense: "OUTDOOR_LICENSE",
  SecureNote: "SECURE_NOTE",
  WirelessRouter: "WIRELESS_ROUTER",
  BankAccount: "BANK_ACCOUNT",
  DriverLicense: "DRIVER_LICENSE",
  Identity: "IDENTITY",
  RewardProgram: "REWARD_PROGRAM",
  Document: "DOCUMENT",
  EmailAccount: "EMAIL_ACCOUNT",
  SocialSecurityNumber: "SOCIAL_SECURITY_NUMBER",
  MedicalRecord: "MEDICAL_RECORD",
  SshKey: "SSH_KEY",
  Custom: "CUSTOM",
} as const;
export type Category = (typeof Category)[keyof typeof Category] | (string & {});

export const categorySchema: EnumSchema<Category> = s.enumOf<Category>(Category);
