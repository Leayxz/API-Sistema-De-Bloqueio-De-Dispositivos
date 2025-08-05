import argon2 from "argon2"
import {servidor} from "./_Servidor.js"
import {conexao} from "./_DB.js"
import {gerarJWT} from "../_Utils/_JWT.js"
import {validarZod} from "../_Utils/_Zod.js"

// CADASTRO DO CLIENTE
servidor.post("/cadastro", async function (requisicao, resposta) {
    let {email, senha} = requisicao.body;

    // SANITIZA DADOS
    let resultado = validarZod(requisicao.body)
    if (!resultado.success) return resposta.status(404).json({mensagem: resultado.error.issues[0].message})

    // ARMAZENA CLIENTE
    const hash_senha = await argon2.hash(senha);
    return conexao.query("INSERT INTO Users (email, senha) VALUES ($1, $2)", [email, hash_senha])
        .then(() => {return resposta.status(201).json({mensagem: "Você Foi Cadastrado Com Sucesso!"})})
        .catch(() => {return resposta.status(400).json({mensagem: "Email Já Cadastrado!"})})
})

// LOGIN DO CLIENTE
servidor.post("/login", async function (requisicao, resposta) {
    let {email, senha, deviceid} = requisicao.body

    // VERIFICA EMAIL E SENHA
    const {rows: [dadosuser]} = await conexao.query("SELECT * FROM Users WHERE email = $1", [email]);
    if (!dadosuser) return resposta.status(404).json({mensagem: "Email Não Encontrado!"});
    const senha_certa = await argon2.verify(dadosuser.senha, senha);
    if (!senha_certa) return resposta.status(403).json({mensagem: "Senha Incorreta!"});

    // TOKEN
    const token = await gerarJWT({id: dadosuser.id});
    resposta.cookie("tokenUser", token, {httpOnly: true, secure: true, sameSite: "strict", path: "/user/", maxAge: 3600000});

    // VERIFICA DISPOSITIVOS E LIMITE
    const {rows: dispositivos} = await conexao.query("SELECT * FROM Dispositivos WHERE id = $1", [dadosuser.id]);
    if (dispositivos.length >= 2) return resposta.status(403).json({mensagem: "Limite De Dispositivos Atingido!"})
    await conexao.query("INSERT INTO Dispositivos (id, deviceuser) VALUES ($1, $2) ON CONFLICT DO NOTHING", [dadosuser.id, deviceid]);

    // LIBERA PÁGINA
    return resposta.status(200).json({});
})
