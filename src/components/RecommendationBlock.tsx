
'use client'
import Image from 'next/image'
import { brl } from '@/lib/format'
import type { City, Vehicle } from '@/lib/types'
import { compute } from '@/lib/pricing'
import { Pin, Car, Truck, Pay, Shield, Arrow } from '@/components/Icons'

export default function RecommendationBlock({city,vehicle}:{city:City|null;vehicle:Vehicle|null}){
  if(!vehicle) return null
  const recs = compute(vehicle)
  return (
    <div className="space-y-6">
      {recs.map((r,i)=> (
        <section key={i} className="card p-4 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-4">
              <Image src={r.brand==='Moura'?'/images/moura.png':r.brand==='Heliar'?'/images/heliar.png':'/images/zetta.png'} alt={r.brand} width={140} height={140} className="object-contain bg-white rounded-md"/>
              <div className="space-y-1">
                <div className="text-sm">Em <b>10× sem juros</b> de</div>
                <div className="text-[26px] leading-[30px] font-extrabold text-brandBlue">{brl(r.parcela10x)}</div>
                <div className="text-[16px] text-brandBlue font-semibold">valor à vista {brl(r.price)}</div>
                <div className="bg-brandOrange text-white font-bold text-[14px] rounded-[8px] py-2 px-3 inline-block">DESCONTO via PIX ou Dinheiro: {brl(r.pix)}</div>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div>Modelo: <b>{r.sku ?? '—'}</b> / Amperagem: <b>{r.amperagem ? `${r.amperagem} Ah` : '—'}</b></div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2"><Pin/> <span className="dotted">Cidade: {city?.name ?? '—'}</span></div>
                <button className="px-3 h-8 rounded-[8px] bg-[#E7EEF9] text-brandBlue text-[13px] font-semibold">Editar</button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2"><Car/> <span>Veículo: <b>{vehicle.brand} {vehicle.model} {vehicle.yearRange}</b></span></div>
                <button className="px-3 h-8 rounded-[8px] bg-[#E7EEF9] text-brandBlue text-[13px] font-semibold">Editar</button>
              </div>
              <div className="divide-y divide-gray-200 rounded-md bg-[#F8FAFD] p-3 mt-2">
                <div className="flex items-center gap-2 py-2 first:pt-0"><Truck/> <span><b className="text-brandOrange">GRÁTIS</b> entrega, teste e instalação</span></div>
                <div className="flex items-center gap-2 py-2"><Pay/> <span>Pagamento na entrega: <b>cartão, PIX ou dinheiro</b></span></div>
                <div className="flex items-center gap-2 py-2 last:pb-0"><Shield/> <span><b>{r.garantia}</b> de garantia</span></div>
              </div>
              <button className="w-full h-12 bg-brandOrange text-[#1B2430] rounded-[12px] font-bold uppercase text-[14px] flex items-center justify-center gap-3 mt-2">
                PEÇA AGORA SUA BATERIA!
                <span className="icon-pill"><Arrow/></span>
              </button>
              <div className="text-center text-xs text-gray-500 mt-2">Venda condicionada à devolução da bateria inservível.</div>
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}
