const express = require('express')
const server = express();
const PORT = 3000;
server.use(express.json());
// Query params: parâmetro passado após o nome da rota, feito para fazer queries
// ?nome=Kauã&idade=17
// http://localhost:3000/health?nome=Kauã&idade=17
// opcionais, somente para buscas, pego pela req

server.get('/health', (req, res) =>{
    
    const { nome, idade } = req.query;
    
    return res.json({
        message: `Olá ${nome}, tudo bem?`,
        idade: idade
    })
})

// Route params: Parâmetros já integrados diretamente à rota
// /hello/:nome
// http://localhost:3000/health/kaua
server.get('/health/:nome', (req, res) => {
    const nome = req.params.nome
    return res.json({
        message: `Olá, ${nome}, tudo bom?`
    })
})

let professores =[
    {id: 1, name: "Leo", materia: "Física"},
    {id: 2, name: "Abreu", materia: "Matemática"},
    {id: 3, name: "Israel", materia: "Qualidade e Teste de Software"}
];

server.get('/professores', (req, res) =>{
    return res.json(professores)
})
server.get('/professores/:id', (req, res) =>{
    const id = parseInt(req.params.id);
    const professor = professores.find(item => item.id === id)
    const status = professor ? 200 : 404;
    
    return res.status(status).json(professor)
})

server.listen(PORT, (req, res) => {
    console.log(`App rodando na porta ${PORT}`);
})