import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { deviceLocationSchema, type DeviceLocation } from "./device-location.js";
import { devicePlatformSchema, type DevicePlatform } from "./device-platform.js";
import { userInfoSchema, type UserInfo } from "./user-info.js";

/**
 * Selected device fields to update. Omitted fields are left unchanged; fields set to null are
 * cleared.
 */
export type DevicePatch = {
  /** The device's status, e.g. Deployed */
  status?: string | null;
  /** A description of the device */
  description?: string | null;
  /** Assign the device to a person by email address. Pass null to unassign. */
  assignedToEmail?: string | null;
  /**
   * Assign the device to a location by name (a location is found or created). Pass null to clear.
   */
  locationName?: string | null;
  /** The serial number */
  serialNumber?: string | null;
  /** The asset tag */
  assetTag?: string | null;
  /** (ISO format) The purchase date */
  purchaseDate?: Date | null;
  /** (ISO format) The disposal date */
  disposalDate?: Date | null;
  /** (ISO format) The warranty expiration date */
  warrantyExpirationDate?: Date | null;
  /** (ISO format) The end of the device's useful life */
  lifespanExpirationDate?: Date | null;
  /** (ISO format) The date the device was enrolled */
  enrolledDtm?: Date | null;
  /** The net price, in the currency given by netPriceCurrency */
  netPrice?: number | null;
  /** The ISO currency code for netPrice */
  netPriceCurrency?: string | null;
  /** Notes about the device */
  notes?: string | null;
  /** Whether the device's storage is encrypted */
  isEncrypted?: boolean | null;
  /** The device's operating system platform */
  platform?: DevicePlatform;
  /** The operating system version */
  osVersion?: string | null;
  /** Custom field values to set, keyed by the field's lookup key */
  customFields?: Record<string, unknown> | null;
  /** The device name */
  deviceName?: string | null;
  /** The device's SaaS Manager ID */
  id?: string | null;
  /** The device's external ID, sourced from the integration that imported it. */
  externalId?: string | null;
  /** The hardware vendor (manufacturer) */
  hardwareVendor?: string | null;
  /** The model name */
  modelName?: string | null;
  /** The asset type */
  assetType?: string | null;
  /** The timestamp of the device's last sync from an integration. */
  lastSyncDtm?: Date | null;
  /** The user that created the device record */
  createdBy?: UserInfo;
  /** The timestamp for when the device record was created */
  createdDtm?: Date | null;
  /** The user that last modified the device record */
  lastModifiedBy?: UserInfo;
  /** The timestamp for when the device record was last modified */
  lastModifiedDtm?: Date | null;
  /** The device's location. To set the location, use locationName. */
  location?: DeviceLocation;
};

export const devicePatchSchema: Schema<DevicePatch> = s.object<DevicePatch>({
  status: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
  assignedToEmail: s.optionalNullable(s.string()),
  locationName: s.optionalNullable(s.string()),
  serialNumber: s.optionalNullable(s.string()),
  assetTag: s.optionalNullable(s.string()),
  purchaseDate: s.optionalNullable(s.dateTime()),
  disposalDate: s.optionalNullable(s.dateTime()),
  warrantyExpirationDate: s.optionalNullable(s.dateTime()),
  lifespanExpirationDate: s.optionalNullable(s.dateTime()),
  enrolledDtm: s.optionalNullable(s.dateTime()),
  netPrice: s.optionalNullable(s.float64()),
  netPriceCurrency: s.optionalNullable(s.string()),
  notes: s.optionalNullable(s.string()),
  isEncrypted: s.optionalNullable(s.boolean()),
  platform: s.optional(s.lazy(() => devicePlatformSchema)),
  osVersion: s.optionalNullable(s.string()),
  customFields: s.optionalNullable(s.record(s.string(), s.unknown())),
  deviceName: s.optionalNullable(s.string()),
  id: s.optionalNullable(s.string()),
  externalId: s.optionalNullable(s.string()),
  hardwareVendor: s.optionalNullable(s.string()),
  modelName: s.optionalNullable(s.string()),
  assetType: s.optionalNullable(s.string()),
  lastSyncDtm: s.optionalNullable(s.dateTime()),
  createdBy: s.optional(s.lazy(() => userInfoSchema)),
  createdDtm: s.optionalNullable(s.dateTime()),
  lastModifiedBy: s.optional(s.lazy(() => userInfoSchema)),
  lastModifiedDtm: s.optionalNullable(s.dateTime()),
  location: s.optional(s.lazy(() => deviceLocationSchema)),
});
