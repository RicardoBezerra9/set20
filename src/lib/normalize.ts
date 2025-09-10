
import raw from '@/data/vehicles-raw.json'
import type { Raw, Vehicle } from './types'
import { parseAh } from './format'

function mapOne(r:Raw):Vehicle{
  return {
    brand: r.Marca, model: r.Modelo, yearRange: r.ANO,
    mouraSku: r.BATERIA, price: Number(r['PREÇO DE VENDA'] ?? 0),
    technology: r.TECNOLOGIA,
    amperage: parseAh(r.Heliar_Amperagem) ?? parseAh(r.Economica_Amperagem),
    garMoura: r.GARANTIA ?? '24 meses',
    garHeliar: r.Heliar_Garantia ?? '24 meses',
    garEco: r.Economica_Garantia ?? '18 meses'
  }
}
export const vehicles:Vehicle[] = (raw as any[]).map(mapOne)
