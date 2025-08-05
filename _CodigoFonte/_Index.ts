// INICIANDO O SERVIDOR E IMPORTANDO TODA A API
import {servidor} from "./_Servidor.js";

import "./_Rotas.js"
import "./_CadastroLogin.js"
import "./_Dispositivos.js"


servidor.listen(3000, function () {console.log("Servidor Rodando!")});
