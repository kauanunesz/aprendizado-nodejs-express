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
    {id: 1, nome: "Leo", disciplina: "Física"},
    {id: 2, nome: "Abreu", disciplina: "Matemática"},
    {id: 3, nome: "Israel", disciplina: "Qualidade e Teste de Software"}
];

// Lista todos os professores

server.get('/professores', (req, res) =>{
    return res.json(professores)
    console.log("GET :: /professores/:id", professor)
})

// Lista os professores de determinado Id

server.get('/professores/:id', (req, res) =>{
    const id = parseInt(req.params.id);
    const professor = professores.find(item => item.id === id)
    const status = professor ? 200 : 404;
    

    return res.status(status).json(professor)
})

// Cria novo professor

server.post('/professores', (req, res) => {
    const { nome, disciplina } = req.body;
    const id = professores[professores.length - 1].id + 1;
    const newProfessor = { id, nome, disciplina };
    professores.push(newProfessor);

    return res.status(201).json(newProfessor);
})

// Alterar professor

server.put('/professores/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const {nome, disciplina} = req.body;

    const index = professores.findIndex(item => item.id === id);
    const status = index >= 0 ? 200 : 404;

    if (index >= 0)
    {
        professores[index] = {id: parseInt(id), nome, disciplina };
    }

    return res.status(status).json(professores[index])
})

server.delete('/professores/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = professores.findIndex(item => item.id === id);
    const status = index >= 0 ? 200 : 404;

    if (index >= 0)
    {
        professores.splice(index, 1);
    }
    return res.status(status).json(professores);
})

server.listen(PORT, (req, res) => {
    console.log(`App rodando na porta ${PORT}`);
})