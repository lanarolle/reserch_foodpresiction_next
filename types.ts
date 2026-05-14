/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

export type Commodity = 
  | 'rice_nadu' 
  | 'wheat_flour' 
  | 'dhal_mysore' 
  | 'coconut' 
  | 'eggs' 
  | 'big_onion' 
  | 'potato' 
  | 'tomato';

export type Market = 'Colombo' | 'Dambulla' | 'Nuwara Eliya' | 'Kurunegala';

export interface PriceRecord {
  date: string;
  commodity: Commodity;
  market: Market;
  price: number;
  unit: string;
  // Features
  lag_1?: number;
  usd_lkr?: number;
  diesel_lkr?: number;
  rainfall_mm?: number;
  temp_c?: number;
  prediction?: number;
}

export interface MetricData {
  label: string;
  value: string | number;
  change?: number;
  trend?: 'up' | 'down' | 'stable';
}

export interface SHAPValue {
  feature: string;
  value: number;
}
