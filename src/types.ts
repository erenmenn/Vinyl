/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Track {
  id: string;
  name: string;
  duration: string;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  price: number;
  image: string;
  miniImage?: string; // High-quality cropped images
  recordColor: string; // Background class for vinyl record
  vinylImage?: string; // Optional custom vinyl disc color
  description: string;
  secondaryDesc?: string;
  releaseDate: string;
  label: string;
  format: string;
  genre: string;
  isExclusive?: boolean;
  tracks: Track[];
}

export interface CartItem {
  album: Album;
  quantity: number;
}

export type ViewState = "home" | "shop" | "detail" | "cart" | "login" | "register";
