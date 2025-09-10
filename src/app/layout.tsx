
import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Baterias ON — Entrega e instalação em até 50 minutos',
  description: 'Delivery oficial Baterias ON. Pagamento na entrega: Pix, cartão ou dinheiro.'
}

export default function RootLayout({children}:{children:React.ReactNode}){
  return (<html lang="pt-BR"><body>{children}</body></html>)
}
