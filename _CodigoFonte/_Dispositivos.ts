import {servidor} from "./_Servidor.js"
import {conexao} from "./_DB.js"
import {middleware} from "../_Utils/_JWT.js"

// LISTAGEM DOS DISPOSITIVOS
servidor.get("/user/dispositivos", middleware, async function (requisicao, resposta) {
    const {id} = (requisicao as any).cookieUsuario;

    const {rows: dispositivos} = await conexao.query("SELECT * FROM Dispositivos WHERE id = $1", [id]);
    resposta.json(dispositivos);
})

// REMOÇÃO DOS DISPOSITIVOS
servidor.delete("/user/dispositivos", middleware, async function (requisicao, resposta) {
    const {id} = (requisicao as any).cookieUsuario;
    const {deviceuser} = requisicao.body;

    return conexao.query("DELETE FROM Dispositivos WHERE id = $1 AND deviceuser = $2", [id, deviceuser])
        .then(() => {return resposta.sendStatus(200)})
        .catch(() => {return resposta.sendStatus(400)});
})

// REGISTRA NOVO DISPOSITIVO
servidor.post("/user/registrar", middleware, async function (requisicao, resposta) {
    const {id} = (requisicao as any).cookieUsuario;
    const {deviceuser} = requisicao.body;

    return conexao.query("INSERT INTO Dispositivos (id, deviceuser) VALUES ($1, $2)", [id, deviceuser])
        .then(() => {return resposta.sendStatus(200)})
        .catch(() => {return resposta.status(400).json({mensagem: "Erro Ao Atualizar Dispositivo!"})})
})
