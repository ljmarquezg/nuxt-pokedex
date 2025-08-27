export interface Blok {
  _uid: string
  component: string
  [key: string]: any
}

export interface PageBlok {
  body: Blok[]
  _uid: string
  component: string
  [key: string]: any
}