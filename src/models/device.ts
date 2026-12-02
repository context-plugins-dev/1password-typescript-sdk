import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { deviceAssigneeSchema, type DeviceAssignee } from "./device-assignee.js";
import { deviceLocationSchema, type DeviceLocation } from "./device-location.js";
import { devicePlatformSchema, type DevicePlatform } from "./device-platform.js";
import { statusTypeSchema, type StatusType } from "./status-type.js";
import { userInfoSchema, type UserInfo } from "./user-info.js";

/** An asset (device) */
export type Device = {
  /** The asset's SaaS Manager ID. Supply to replace an existing asset. */
  id?: string | null;
  /** The asset's external ID, sourced from the integration that imported it. */
  externalId?: string | null;
  /**
   * The device's status. This is the status's reference ID; custom statuses are prefixed `user_`.
   * Defaults to New on creation.
   */
  status?: string | null;
  /** The base status the device's status maps to. Custom statuses always map to one of these. */
  statusType?: StatusType | null;
  /** The hardware vendor (manufacturer). Required when creating an asset. */
  hardwareVendor?: string | null;
  /** The model name. Required when creating an asset. */
  modelName?: string | null;
  /** The asset type, e.g. Laptop */
  assetType?: string | null;
  /** The serial number */
  serialNumber?: string | null;
  /** A description of the asset, sourced from integrations. */
  description?: string | null;
  /** The device name, sourced from integrations. */
  deviceName?: string | null;
  /** The asset tag */
  assetTag?: string | null;
  /** (ISO format) The purchase date */
  purchasedDate?: Date | null;
  /** (ISO format) The disposal date */
  disposalDate?: Date | null;
  /** (ISO format) The warranty expiration date */
  warrantyExpirationDate?: Date | null;
  /** (ISO format) The end of the asset's useful life */
  lifespanExpirationDate?: Date | null;
  /** Notes about the asset */
  notes?: string | null;
  /** The person the asset is assigned to. To set the assignee, use assignedToEmail. */
  assignedTo?: DeviceAssignee;
  /** Assign the asset to a person by email address. Pass null to unassign. */
  assignedToEmail?: string | null;
  /** The net price, in the currency given by netPriceCurrency */
  netPrice?: number | null;
  /** The ISO currency code for netPrice. Defaults to your base currency. */
  netPriceCurrency?: string | null;
  /** (ISO format) The date the asset was enrolled */
  enrolledDtm?: Date | null;
  /** The timestamp of the asset's last sync from an integration. */
  lastSyncDtm?: Date | null;
  /** The asset's operating system platform */
  platform?: DevicePlatform;
  /** The operating system version */
  osVersion?: string | null;
  /** Whether the asset's storage is encrypted */
  isEncrypted?: boolean | null;
  /**
   * Custom field values, keyed by the field's lookup key. Each value is the field's value directly:
   * a string (text/single-select), a number, an ISO-8601 date, an array of strings (multi-select),
   * or a link object ({ href, description }).
   */
  customFields?: Record<string, unknown> | null;
  /** The user that created the asset record */
  createdBy?: UserInfo;
  /** The timestamp for when the asset record was created */
  createdDtm?: Date | null;
  /** The user that last modified the asset record */
  lastModifiedBy?: UserInfo;
  /** The timestamp for when the asset record was last modified */
  lastModifiedDtm?: Date | null;
  /** The asset's location. To set the location, use locationName. */
  location?: DeviceLocation;
  /**
   * Assign the asset to a location by name (a location is found or created). Pass null to clear.
   */
  locationName?: string | null;
};

export const deviceSchema: Schema<Device> = s.object<Device>({
  id: s.optionalNullable(s.string()),
  externalId: s.optionalNullable(s.string()),
  status: s.optionalNullable(s.string()),
  statusType: s.optionalNullable(s.lazy(() => statusTypeSchema)),
  hardwareVendor: s.optionalNullable(s.string()),
  modelName: s.optionalNullable(s.string()),
  assetType: s.optionalNullable(s.string()),
  serialNumber: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
  deviceName: s.optionalNullable(s.string()),
  assetTag: s.optionalNullable(s.string()),
  purchasedDate: s.optionalNullable(s.dateTime()),
  disposalDate: s.optionalNullable(s.dateTime()),
  warrantyExpirationDate: s.optionalNullable(s.dateTime()),
  lifespanExpirationDate: s.optionalNullable(s.dateTime()),
  notes: s.optionalNullable(s.string()),
  assignedTo: s.optional(s.lazy(() => deviceAssigneeSchema)),
  assignedToEmail: s.optionalNullable(s.string()),
  netPrice: s.optionalNullable(s.float64()),
  netPriceCurrency: s.optionalNullable(s.string()),
  enrolledDtm: s.optionalNullable(s.dateTime()),
  lastSyncDtm: s.optionalNullable(s.dateTime()),
  platform: s.optional(s.lazy(() => devicePlatformSchema)),
  osVersion: s.optionalNullable(s.string()),
  isEncrypted: s.optionalNullable(s.boolean()),
  customFields: s.optionalNullable(s.record(s.string(), s.unknown())),
  createdBy: s.optional(s.lazy(() => userInfoSchema)),
  createdDtm: s.optionalNullable(s.dateTime()),
  lastModifiedBy: s.optional(s.lazy(() => userInfoSchema)),
  lastModifiedDtm: s.optionalNullable(s.dateTime()),
  location: s.optional(s.lazy(() => deviceLocationSchema)),
  locationName: s.optionalNullable(s.string()),
});
