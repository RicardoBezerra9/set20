
'use client'
import { useRef, useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CityAutocomplete from '@/components/CityAutocomplete'
import VehicleAutocomplete from '@/components/VehicleAutocomplete'
import RecommendationBlock from '@/components/RecommendationBlock'
import type { City, Vehicle } from '@/lib/types'
import Image from 'next/image'

export default function Home(){
  const wizardRef = useRef<HTMLDivElement|null>(null)
  const onStart = ()=> wizardRef.current?.scrollIntoView({behavior:'smooth'})
  const [city,setCity]= useState<City|null>(null)
  const [vehicle,setVehicle]= useState<Vehicle|null>(null)

  return (<div>
    <Header onStart={onStart}/>
    <section className="container py-10 md:py-16">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-[28px] leading-[34px] md:text-[44px] md:leading-[50px] font-extrabold text-brandText">
            A bateria do seu carro entregue e instalada em até 50 minutos
          </h1>
          <div className="mt-6 flex gap-3">
            <button onClick={onStart} className="cta bg-brandOrange text-[#1B2430]">Peça agora</button>
            <button onClick={onStart} className="cta bg-brandBlue text-white">Confira os preços</button>
          </div>
        </div>
        <div className="relative">
          <Image src="/hero/tech.png" alt="Técnico instalando bateria" width={600} height={400} className="w-full h-auto object-contain"/>
          <Image src="/hero/badge-10x.png" alt="10x sem juros" width={96} height={96} className="absolute -left-4 top-1/2 -translate-y-1/2"/>
        </div>
      </div>
    </section>
    <main className="bg-brandBg py-8">
      <section className="container">
        <div className="card p-4" ref={wizardRef}>
          <div className="text-center font-semibold mb-3">Precisando de bateria para o seu carro?</div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <div className="text-xs text-gray-500 mb-1">Passo 1 de 3</div>
              <CityAutocomplete value={city} onChange={setCity}/>
            </div>
            <div className="md:col-span-1">
              <div className="text-xs text-gray-500 mb-1">Passo 2 de 3</div>
              <VehicleAutocomplete value={vehicle} onChange={setVehicle}/>
            </div>
            <div className="md:col-span-1 flex items-end">
              <button onClick={()=>wizardRef.current?.scrollIntoView({behavior:'smooth'})} className="w-full h-12 rounded-[12px] bg-brandBlue text-white font-bold uppercase">Buscar</button>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <RecommendationBlock city={city} vehicle={vehicle}/>
        </div>
      </section>
    </main>
    <Footer/>
  </div>)
}
