import {Pool} from "pg"
import {carregarEnv} from "../_Utils/_CarregarEnv.js"

carregarEnv("../../.env")

export const conexao = new Pool({host: process.env.HOST, database: process.env.DATABASE, user: process.env.USER , password: process.env.PASSWORD, port: Number(process.env.PORT)});

async function criarTabela() {
    await conexao.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"');
    await conexao.query("CREATE TABLE IF NOT EXISTS Users (id UUID PRIMARY KEY DEFAULT uuid_generate_v4(), email TEXT UNIQUE, senha TEXT)");
    await conexao.query("CREATE TABLE IF NOT EXISTS Dispositivos (id UUID REFERENCES Users(id), deviceuser TEXT, PRIMARY KEY (id, deviceuser))");
}

criarTabela();
