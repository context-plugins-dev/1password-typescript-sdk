import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DevicePlatform = {
  Mac: "Mac",
  Windows: "Windows",
  IOs: "iOS",
  Android: "Android",
  ChromeOs: "ChromeOS",
  Linux: "Linux",
} as const;
export type DevicePlatform = (typeof DevicePlatform)[keyof typeof DevicePlatform] | (string & {});

export const devicePlatformSchema: EnumSchema<DevicePlatform> = s.enumOf<DevicePlatform>(DevicePlatform);
