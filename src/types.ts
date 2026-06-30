/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CompatibilityResult } from "./utils/astrology";

export interface HistoryItem {
  id: string;
  husbandName: string;
  husbandYear: number;
  wifeName: string;
  wifeYear: number;
  timestamp: string;
  result: CompatibilityResult;
}
