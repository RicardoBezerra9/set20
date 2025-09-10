
export type Raw = {
  Marca:string; Modelo:string; ANO:string; BATERIA?:string;
  'PREÇO DE VENDA'?:number; GARANTIA?:string; TECNOLOGIA?:string;
  Heliar_Garantia?:string; Economica_Garantia?:string;
  Heliar_Amperagem?:string; Economica_Amperagem?:string;
}
export type City = { id:string; name:string; active:boolean }
export type Vehicle = {
  brand:string; model:string; yearRange:string;
  mouraSku?:string; price:number; technology?:string; amperage?:number;
  garMoura?:string; garHeliar?:string; garEco?:string;
}
