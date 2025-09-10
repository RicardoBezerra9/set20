
'use client'
export default function Header({onStart}:{onStart?:()=>void}){
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b">
      <div className="container h-14 flex items-center justify-between gap-3">
        <button onClick={onStart} className="flex items-center gap-2">
          <span className="text-2xl font-extrabold text-brandBlue">Baterias</span>
          <span className="text-2xl font-extrabold text-brandOrange">ON</span>
          <span className="ml-3 text-xs font-semibold text-brandBlue/80 hidden sm:inline">DELIVERY OFICIAL BATERIAS ON</span>
        </button>
        <div className="flex items-center gap-3">
          <button onClick={onStart} className="bg-brandBlue text-white px-4 h-10 rounded-[12px] text-[13px] font-semibold tracking-wide">PEÇA AGORA</button>
          <button className="w-9 h-9 rounded-[10px] border flex items-center justify-center text-brandBlue" aria-label="menu">☰</button>
        </div>
      </div>
      <div className="w-full h-10 bg-brandBlue text-white text-[12px] font-semibold flex items-center justify-center">
        Agende ou receba em até <b className="mx-1">50</b> minutos!
      </div>
    </header>
  )
}
