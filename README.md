# api-tarefas-node
Uma API para cadastrar e atualizar tarefas

## Requisitos para rodar a API
- nodejs

rode no terminal 
npm install
para baixar as dependencias

no

## 1. Instalação e configuração

### 1.1. Pré-requisitos

Antes de iniciar, certifique-se de que possui as seguintes ferramentas instaladas:

- Nodejs;
- Git;


### 1.2. Clonar o repositório

Clone o repositório e acesse a pasta do projeto:

```bash
git clone URL_DO_REPOSITORIO
cd api-tarefas-node
```

Substitua `URL_DO_REPOSITORIO` pela URL real do repositório no GitHub e ajuste o nome da pasta, se necessário.

### 1.3. Instalar as dependências

Execute o comando:

```bash
npm install
```

### 1.4. Rodar a aplicação

Execute o comando:
```bash
npm run dev
```

## 2. Endpoints da API

### GET `http://localhost:3000/tarefas`

Objetivo: Listar tarefas

**Response**
```json
[
    {
        "id": 1,
        "titulo": "Estudar Node",
        "descricao": "Praticando com a criação de um api",
        "concluida": false
    },
    {
        "id": 2,
        "titulo": "Arrays e Objetos",
        "descricao": "Rever conceitos e práticas de arrays e objetos em Js.",
        "concluida": false
    }
]

```

### GET `http://localhost:3000/tarefas/1`

Objetivo: Consultar uma tarefa pelo identificador

**Response**
```json
    {
        "id": 1,
        "titulo": "Estudar Node",
        "descricao": "Praticando com a criação de um api",
        "concluida": false
    }

```
### POST `http://localhost:3000/tarefas`

Objetivo: Criar tarefa

**Request**
```json
{
   "titulo": "Arrays e Objetos",
    "descricao": "Rever conceitos e práticas de arrays e objetos em Js." 
}
```

**Response**
```json
    {
        "id": 2,
        "titulo": "Arrays e Objetos",
        "descricao": "Rever conceitos e práticas de arrays e objetos em Js.",
        "concluida": false
    }
```

### DELETE `http://localhost:3000/tarefas/2`

Objetivo: Excluir tarefa a partir do identificador


**Response**
```json
{
    "mensagem": "Tarefa excluida com sucesso."
}
```



