// ==========================================================================
// Ficha 1 - O Servidor do Polidesportivo
// Experimentem: npm run dev e abram http://localhost:3000
// ==========================================================================


//// criando a aplicacao express
const express = require('express');
const app=express();
const port=3000;

app.use(express.json());


//as rotas 
app.get("/",(req,res)=>{
    res.send("Bem-vindos ao Polidesportivo do Bairro!")
});

app.get("/horario",(req,res)=>{
    res.send("Aberto todos os dias, das 8h às 22h.")
});
app.get(`/campos`,(req,res)=>{
    res.send("Relvado sintético, Futsal e Areia.")
});

app.listen(3000, () => {
  console.log("Polidesportivo a funcionar na porta  3030");
});