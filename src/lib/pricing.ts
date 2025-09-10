
import type { Vehicle } from './types'
import { round2, floor10c } from './format'

export type Rec = {
  brand:'Moura'|'Heliar'|'Zetta'; title:string; sku?:string;
  price:number; // preço cheio (à vista)
  pix:number;   // faixa laranja (pix/dinheiro) — 3% off sobre base de cada marca
  parcela10x:number; garantia:string; tecnologia?:string; amperagem?:number; equivalente:boolean;
}

export const compute = (v:Vehicle|null): Rec[] => {
  if(!v) return []
  const base = v.price
  const mouraBase = round2(base)
  const mouraPix  = floor10c(round2(mouraBase*0.97))
  const heliarBase = round2(base*0.97)
  const heliarPix  = floor10c(round2(heliarBase*0.97))
  const zettaBase  = round2(base*0.95)
  const zettaPix   = floor10c(round2(zettaBase*0.97))

  const mk = (brand:'Moura'|'Heliar'|'Zetta', price:number, pix:number, garantia:string, equivalente:boolean):Rec=>({
    brand, title: brand==='Moura'?'Moura Original':brand==='Heliar'?'Equivalente Heliar':'Econômica Zetta',
    sku: brand==='Moura'? v.mouraSku : undefined,
    price, pix, parcela10x: round2(price/10),
    garantia, tecnologia:v.technology, amperagem:v.amperage, equivalente
  })

  return [
    mk('Moura', mouraBase, mouraPix, v.garMoura ?? '24 meses', false),
    mk('Heliar', heliarBase, heliarPix, v.garHeliar ?? '24 meses', true),
    mk('Zetta', zettaBase, zettaPix, v.garEco ?? '18 meses', true)
  ]
}
