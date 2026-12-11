import express from 'express';
import tarefasController from '../controllers/tarefas.controller.js';

const router = express.Router();

router.get('/', tarefasController.listar);

router.get('/:id', tarefasController.buscarPorId);

router.post('/', tarefasController.criar);

router.delete('/:id', tarefasController.excluir);

export default router;