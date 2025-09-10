
export const brl = (v:number)=> v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
export const round2 = (v:number)=> Math.round((v+Number.EPSILON)*100)/100
export const floor10c = (v:number)=> Math.floor(v*10)/10
export const parseAh = (s?:string)=> { if(!s) return undefined; const m = s.match(/(\d{2,3})\s*Ah/i); return m? Number(m[1]) : undefined }
