import path from "node:path"
import {fileURLToPath} from "node:url"
import {servidor} from "./_Servidor.js"
import {middleware} from "../_Utils/_JWT.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// PÁGINA CADASTRO
servidor.get("/", function (requisicao, resposta) {
    resposta.sendFile(path.join(__dirname, "../_FrontEnd/_FormCadastro.html"));
})

// PÁGINA LOGIN
servidor.get("/login", function (requisicao, resposta) {
    resposta.sendFile(path.join(__dirname, "../_FrontEnd/_Login.html"));
})

// PÁGINA PROTEGIDA PRA REMOVER
servidor.get("/user/remover", middleware, function (requisicao, resposta) {
    resposta.sendFile(path.join(__dirname, "../_FrontEnd/_Remover.html"))
})

// PÁGINA PROTEGIDA OBJETIVO FINAL 
servidor.get("/user/parabens", middleware, async function (requisicao, resposta) {
    return resposta.sendFile(path.join(__dirname, "../_FrontEnd/_Parabens.html"))
})
