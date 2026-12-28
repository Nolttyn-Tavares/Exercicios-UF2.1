// ==========================================================================
// As viagens de hoje, a partir da Praia (não mudem estes valores)
// ==========================================================================

const viagens = [
  { id: 1, destino: "Fogo", hora: "08:00", preco: 3500, lugares: 12 },
  { id: 2, destino: "Brava", hora: "09:30", preco: 4200, lugares: 0 },
  { id: 3, destino: "Maio", hora: "10:00", preco: 2500, lugares: 30 },
  { id: 4, destino: "Fogo", hora: "15:00", preco: 3500, lugares: 3 },
  { id: 5, destino: "Boa Vista", hora: "18:00", preco: 5000, lugares: 20 },
];

// Missão 1: escrevam aqui a função getViagens (com export).

export function getViagens() {
  return viagens;
}
