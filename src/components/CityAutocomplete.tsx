
'use client'
import { useMemo, useState } from 'react'
import cities from '@/data/cities.json'
import type { City } from '@/lib/types'

export default function CityAutocomplete({value,onChange}:{value:City|null;onChange:(c:City|null)=>void}){
  const [q,setQ] = useState('')
  const norm = (s:string)=> s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'')
  const opts = useMemo(()=> (cities as City[]).filter(c=> norm(c.name).includes(norm(q))).slice(0,10), [q])
  return (
    <div className="relative">
      <label className="block text-sm font-medium mb-1">Cidade</label>
      <input className="w-full border rounded-md px-3 py-2" placeholder="Ex.: São Paulo, SP"
        value={value?.name ?? q} onChange={e=>{setQ(e.target.value); onChange(null)}} onFocus={()=>setQ('')}/>
      {q && (<div className="absolute z-10 mt-1 w-full bg-white border rounded-md max-h-56 overflow-auto">
        {opts.length===0? <div className="p-3 text-sm text-gray-500">Nenhuma cidade encontrada</div> :
          opts.map(o=> <button key={o.id} className="w-full text-left px-3 py-2 hover:bg-gray-50" onClick={()=>{onChange(o); setQ('')}}>{o.name}{o.active?'':' (indisponível)'}</button>)}
      </div>)}
    </div>
  )
}
