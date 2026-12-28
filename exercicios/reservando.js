import express from 'express';
import { getViagens } from './data/viagens.js';

const app = express();
const PORT = 3000;

// Essencial para o POST conseguir ler JSON no req.body
app.use(express.json());

// MISSÃO 1: Listar todas as viagens (GET /viagens)
app.get('/viagens', (req, res) => {
  const viagens = getViagens();
  res.json({ viagens });
});

// MISSÃO 2: Obter uma viagem pelo ID (GET /viagens/:id)
app.get('/viagens/:id', (req, res) => {
  const id = Number(req.params.id);

  // Verifica se não é um número válido
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'ID invalido!' });
  }

  const viagens = getViagens();
  const viagem = viagens.find((v) => v.id === id);

  // Verifica se a viagem existe
  if (!viagem) {
    return res.status(404).json({ error: 'Viagem nao encontrada' });
  }

  // Devolve a viagem encontrada com status 200
  res.status(200).json({ viagem });
});

// MISSÃO 3: Adicionar uma nova viagem (POST /viagens)
app.post('/viagens', (req, res) => {
  const novaViagem = req.body;
  const viagens = getViagens();

  viagens.push(novaViagem);

  res.status(201).json({ viagens });
});

app.listen(PORT, () => {
  console.log(`Servidor a correr em http://localhost:${PORT}`);
});
