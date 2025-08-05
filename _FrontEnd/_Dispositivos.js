// ELEMENTOS E BOTÃO PRA EXCLUIR DISPOSITIVO 
fetch("/user/dispositivos", { credentials: "include" })
  .then(resposta => resposta.json())
  .then(dispositivos => dispositivos.forEach((dispositivo, indice) => {

    // ELEMENTO DA LISTA
    const item = document.createElement("li");
    item.innerHTML = `Dispositivo ${indice + 1}: ${dispositivo.deviceuser}`;

    // BOTÃO DA LISTA
    const botao = document.createElement("button");
    botao.textContent = "Remover";
    botao.style.marginLeft = "12px";

    // CLIQUE PARA REMOVER DISPOSITIVO
    botao.onclick = () => {
      const dispositivoatual = localStorage.getItem("deviceid");

      // REMOVE DISPOSITIVO
      fetch("/user/dispositivos", {method: "DELETE", credentials: "include", headers: {"Content-Type": "application/json"}, body: JSON.stringify({deviceuser: dispositivo.deviceuser})})
        .then(resposta => {
          if (!resposta.ok) return alert("Erro Ao Remover!");
          item.remove();

          // Se removeu o próprio acesso, redireciona pro login
          if (dispositivo.deviceuser === dispositivoatual) {alert("Você removeu seu próprio acesso. Faça Login Novamente!"); return window.location.href = "/login"}

          // REGISTRA NOVO DISPOSITIVO E SEGUE
          fetch("/user/registrar", {method: "POST", credentials: "include", headers: {"Content-Type": "application/json"}, body: JSON.stringify({deviceuser: dispositivoatual})})
            .then(resposta => {
              if (resposta.ok) window.location.href = "/user/parabens"})})};

    // ADICIONA ELEMENTOS NA LISTA
    item.appendChild(botao);
    document.getElementById("lista-dispositivos").appendChild(item)}))

  .catch(erro => console.error("Erro ao buscar dispositivos:", erro));
