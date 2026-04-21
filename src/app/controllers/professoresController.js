let professores =[
    {id: 1, nome: "Leo", disciplina: "Física"},
    {id: 2, nome: "Abreu", disciplina: "Matemática"},
    {id: 3, nome: "Israel", disciplina: "Qualidade e Teste de Software"}
];

class professoresController
{
    list(req, res)
    {
        console.log("GET :: /professores/:id", professores)
        return res.json(professores)
    }

    show(req, res)
    {
        const id = parseInt(req.params.id);
        const professor = professores.find(item => item.id === id)
        const status = professor ? 200 : 404;
        
        return res.status(status).json(professor)
    }

    create(req, res)
    {
        const { nome, disciplina } = req.body;
        const id = professores[professores.length - 1].id + 1;
        const newProfessor = { id, nome, disciplina };
        professores.push(newProfessor);

        return res.status(201).json(newProfessor);
    }

    update(req, res)
    {
        const id = parseInt(req.params.id);
        const {nome, disciplina} = req.body;

        const index = professores.findIndex(item => item.id === id);
        const status = index >= 0 ? 200 : 404;

        if (index >= 0)
        {
            professores[index] = {id: parseInt(id), nome, disciplina };
        }

        return res.status(status).json(professores[index])
    }

    delete(req, res)
    {
        const id = parseInt(req.params.id);
        const index = professores.findIndex(item => item.id === id);
        const status = index >= 0 ? 200 : 404;

        if (index >= 0)
        {
            professores.splice(index, 1);
        }
        return res.status(status).json(professores);
    }
}

export default new professoresController();