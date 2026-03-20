const express = require('express'); 
const app = express(); 
const musicRoutes = require('./routes/MusicRoutes.js');  
 
// Middleware para interpretar JSON no corpo das requisições 
app.use(express.json()); 
 

app.use('/musicas', musicRoutes);  
 
// Inicia o servidor na porta 3000 
app.listen(3000, () => { 
    console.log('Servidor rodando em http://localhost:3000'); 
}); 