import express from 'express';

import tarefasRoutes from './routes/tarefas.routes.js';

const app = express();

app.use(express.json());

app.use('/tarefas', tarefasRoutes);

const PORT =3000;

app.listen(PORT, ()=>{
    console.log(`Servidor funcionando na porta ${PORT}.`)
});