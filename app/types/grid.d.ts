import type { Blok } from "./page";

export interface GridBlok {
  columns: Blok;
  _uid: string;
  [key: string]: any;
}