
'use client'
import { useMemo, useState } from 'react'
import { vehicles } from '@/lib/normalize'
import type { Vehicle } from '@/lib/types'

export default function VehicleAutocomplete({value,onChange}:{value:Vehicle|null;onChange:(v:Vehicle|null)=>void}){
  const [q,setQ] = useState('')
  const norm = (s:string)=> s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'')
  const opts = useMemo(()=> vehicles.filter(v=> norm(`${v.brand} ${v.model} ${v.yearRange}`).includes(norm(q))).slice(0,12), [q])
  return (
    <div className="relative">
      <label className="block text-sm font-medium mb-1">Veículo</label>
      <input className="w-full border rounded-md px-3 py-2" placeholder="Ex.: Volkswagen Fox"
        value={value?`${value.brand} ${value.model} ${value.yearRange}`:q}
        onChange={e=>{setQ(e.target.value); onChange(null)}} onFocus={()=>setQ('')}/>
      {q && (<div className="absolute z-10 mt-1 w-full bg-white border rounded-md max-h-56 overflow-auto">
        {opts.length===0? <div className="p-3 text-sm text-gray-500">Nenhum veículo encontrado</div> :
          opts.map((o,i)=> <button key={i} className="w-full text-left px-3 py-2 hover:bg-gray-50" onClick={()=>{onChange(o); setQ('')}}>{o.brand} {o.model} — {o.yearRange}</button>)}
      </div>)}
    </div>
  )
}
