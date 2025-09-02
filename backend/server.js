// importando os modulos das dependencias
const express = require("express");
const cors = require("cors");

// criando a instancia da aplicação express
const app = express();

// definindo a porta da aplicação que irá executar 
const port = 5001;


app.listen(port, ()=>{
    console.log(`Servidor rodando na porta ${5001}`)
})

