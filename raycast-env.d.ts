/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `analyze-disk` command */
  export type AnalyzeDisk = ExtensionPreferences & {}
  /** Preferences accessible in the `quick-clean` command */
  export type QuickClean = ExtensionPreferences & {}
  /** Preferences accessible in the `disk-overview` command */
  export type DiskOverview = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `analyze-disk` command */
  export type AnalyzeDisk = {}
  /** Arguments passed to the `quick-clean` command */
  export type QuickClean = {}
  /** Arguments passed to the `disk-overview` command */
  export type DiskOverview = {}
}

