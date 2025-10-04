//importa o modulo
const express = require("express");

//criar instancia
const app = express();

//definir o numero da porta
const PORT = 8082;

//inicia o servidor na porta 8082
app.listen(PORT,() => {
    console.log(`servidor rodando na porta 8082 ${PORT}`);
});