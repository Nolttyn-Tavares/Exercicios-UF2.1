

// ==========================================================================
// Ficha 2 - O Barco entre Ilhas
// Experimentem: npm install, npm run dev e abram http://localhost:3000
// ==========================================================================

//desculpe mas deixando do jeito que estava estava me dando muito trabalho, entao eu tive de trocar para oque me parece mais prático
import express from 'express';

const app = express();

// --------------------------------------------------------------------------
// Os dados: as viagens de hoje, a partir da Praia (não mudem estes valores)
// --------------------------------------------------------------------------

const viagens = [
  { id: 1, destino: "Fogo", hora: "08:00", preco: 3500, lugares: 12 },
  { id: 2, destino: "Brava", hora: "09:30", preco: 4200, lugares: 0 },
  { id: 3, destino: "Maio", hora: "10:00", preco: 2500, lugares: 30 },
  { id: 4, destino: "Fogo", hora: "15:00", preco: 3500, lugares: 3 },
  { id: 5, destino: "Boa Vista", hora: "18:00", preco: 5000, lugares: 20 },
];

 import  {getViagens}  from './data/viagens.js';
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Barco entre Ilhas: a API está a funcionar.");
});

// Escrevam aqui as vossas rotas.

//rota de visgens usando metodo get
app.get("/viagens",(req,res)=>{

  res.send(getViagens())
})
const id=[]
//rota de viagens/id
app.get("/viagens/:id",(req, res)=>{

const id=Number(req.params.id);
  if(Number.isNaN(id)){
   return res.status(400).send({error:"ID invalido!"});
 
  }

//buscar a lista de viagens
const viagens=getViagens();
const viagem=viagens.find((v)=>v.id===id);

if(!viagem){
  return res.status(404).send({error:"viagem nao encontrada"});
}
res.json(viagem);
})
//post viagens

app.post("/viagens",(req,res)=>{
  const novaViagem=req.body;
  const viagens=getViagens();

viagens.push(novaViagem);
res.status(201).send({viagens});

})
app.listen(3000, () => {
  console.log("Barco entre Ilhas a funcionar na porta 3000");
});
