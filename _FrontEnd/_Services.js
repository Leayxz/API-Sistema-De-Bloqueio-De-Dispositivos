// SALVA O DEVICEID
let deviceid = localStorage.getItem('deviceid');
if (!deviceid) localStorage.setItem("deviceid", deviceid = crypto.randomUUID());
const inputDevice = document.getElementById('deviceid');
if (inputDevice) inputDevice.value = deviceid;

// ENVIA EMAIL E SENHA PRA ROTA DE LOGIN, E ARMAZENA DEVICEID
document.getElementById("formlogin")?.addEventListener("submit", evento => {evento.preventDefault();
    fetch("/login", {method: "POST", headers: {"Content-Type": "application/json"}, credentials: "include", body: JSON.stringify(Object.fromEntries(new FormData(evento.target)))})
        .then(resposta => resposta.json())
        .then(resposta => {
            if (resposta.mensagem === "Email Não Encontrado!") return alert(resposta.mensagem);
            if (resposta.mensagem === "Senha Incorreta!") return alert(resposta.mensagem);
            if (resposta.mensagem === "Limite De Dispositivos Atingido!") return (alert(resposta.mensagem), window.location.href = "/user/remover");
            if (resposta) return window.location.href = "/user/parabens"})
        .catch(erro => alert(erro.message))})

// ENVIA EMAIL, SENHA PRA ROTA DE CADASTRO, ARMAZENA E RESPONDE
document.getElementById("formcadastro")?.addEventListener("submit", (evento) => {evento.preventDefault();
fetch("/cadastro", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(Object.fromEntries(new FormData(evento.target).entries()))})
    .then(resposta => resposta.json()).then((json) => alert(json.mensagem))
    .catch(erro => alert(erro.message))})
