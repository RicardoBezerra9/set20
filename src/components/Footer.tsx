
export default function Footer(){
  const y = new Date().getFullYear()
  return (<footer className="mt-16 border-t">
    <div className="container py-8 text-sm text-gray-600">
      © {y} Baterias ON — Entrega e instalação em até 50 minutos. Tel/Whats: (11) 97090-1461 — Pagamento na entrega: Pix, cartão, dinheiro.
    </div>
  </footer>)
}
