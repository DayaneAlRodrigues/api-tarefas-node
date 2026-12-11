import { readFile, writeFile } from 'node:fs/promises';

const arquivo = new URL('../data/tarefas.json', import.meta.url);

async function lerTarefas() {
    const dados = await readFile(arquivo, 'utf-8');
    return JSON.parse(dados);
}

async function salvarTarefas(tarefas) {
    const dados = JSON.stringify(tarefas, null, 2);
    await writeFile(arquivo, dados, 'utf-8');
}

// GET - listar tarefas
async function listar(req, res) {
    try {
        const tarefas = await lerTarefas();
        return res.status(200).json(tarefas);
    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao listar tarefas'
        });
    }
}

// GET - buscar tarefa por id
async function buscarPorId(req, res) {

    try {
        const id = Number(req.params.id);

        const tarefas = await lerTarefas();

        const tarefa = tarefas.find(t => t.id === id);

        if (!tarefa) {
            res.status(404).json({
                mensagem: 'Tarefa não encontrada.'
            });
        }
        return res.status(200).json(tarefa);
    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao buscar a tarefa.'
        });
    }
}

// POST criar tarefa
async function criar(req, res) {
    try {
        const { titulo, descricao } = req.body;

        if (!titulo || typeof titulo !== 'string' || !titulo.trim()) {
            return res.status(400).json({
                mensagem: 'O título é obrigatório'
            });
        }

        const tarefas = await lerTarefas();

        const novaTarefa = {
            id: tarefas.length > 0
                ? Math.max(...tarefas.map(t => t.id)) + 1
                : 1,
            titulo,
            descricao: descricao || '',
            concluida: false
        };

        tarefas.push(novaTarefa);

        await salvarTarefas(tarefas);

        return res.status(201).json(novaTarefa);

    } catch (erro) {
        console.error('Erro ao criar tarefa:', erro);
        return res.status(500).json({
            mensagem: 'Erro ao criar tarefa'
        });
    }
}

// DELETE excluir uma tarefa pelo id
async function excluir(req, res) {
    try {
        const id = Number(req.params.id);

        const tarefas = await lerTarefas();

        const tarefa = tarefas.find(t => t.id === id);

        if (!tarefa) {
            return res.status(404).json({
                mensagem: 'Tarefa não encontrada.'
            });
        }
        //cria um novo array sem a tarefa com o id que queremos excluir
        const novoArraydeTarefas = tarefas.filter(t => t.id !== id);

        await salvarTarefas(novoArraydeTarefas);

        return res.status(200).json({
            mensagem: 'Tarefa excluida com sucesso.'
        });
    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao excluir a tarefa'
        });
    }
}

export default {
    listar,
    buscarPorId,
    criar,
    excluir
};