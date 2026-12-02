import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Links to pages containing application details */
export type AppLinks = {
  /** The application url, typically the sign on page */
  application?: string;
  /** Official application blog url */
  blog?: string;
  /** The url of the application's documentation or help */
  help?: string;
  /** The home page for the application */
  homePage?: string;
  /** A page with application pricing details */
  pricing?: string;
  /** A page containing application's privacy policy */
  privacyPolicy?: string;
  /** A page containing security information for the application */
  security?: string;
  /** The application's sign up page */
  signUp?: string;
  /** The application's terms and conditions page. Never read, much like this text */
  termsOfService?: string;
};

export const appLinksSchema: Schema<AppLinks> = s.object<AppLinks>({
  application: s.optional(s.string()),
  blog: s.optional(s.string()),
  help: s.optional(s.string()),
  homePage: s.optional(s.string()),
  pricing: s.optional(s.string()),
  privacyPolicy: s.optional(s.string()),
  security: s.optional(s.string()),
  signUp: s.optional(s.string()),
  termsOfService: s.optional(s.string()),
});
