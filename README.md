# API Sistema De Bloqueio De Dispositivos - V001
Projeto PostgreSQL com JavaScript (Node.js), TypeScript e Autenticação JWT. Uma API para controle de acesso de dispositivos, onde cada usuário pode se cadastrar, fazer login e será limitado o uso a apenas dois dispositivos por vez. Implementa segurança com hashing de senhas, validação de dados, proteção via tokens JWT e gerenciamento de sessões com cookies HTTPOnly.

## 🚀 Tecnologias Utilizadas
- **Node.js & TypeScript** — Desenvolvimento moderno com tipagem estática e robusta;
- **Argon2** - Hash seguro de senhas;
- **Jose** - Geração e verificação de JWT com algoritmo HS256;
- **Zod** - Validação de dados;
- **PostgreSQL** - Banco de dados relacional com extensão uuid-ossp para IDs únicos;
- **Express** - Criação do servidor e rotas RESTful;
- **CORS** - Configurado para permitir credenciais e proteger o acesso;

## 📌 Funcionalidades
- Cadastro e login de usuários com email e senha;
- Geração de token JWT para autenticação via cookie;
- Limitação de no máximo 2 dispositivos por usuário;
- Registro, listagem e remoção dos dispositivos autorizados;
- Proteção de rotas com middleware JWT;
- Frontend simples para cadastro, login, e gerenciamento dos dispositivos;
- Geração automática e armazenamento de dispositivos para identificação do dispositivo;

## 🧠 Aprendizados
- Implementação segura de autenticação com JWT e cookies HTTPOnly;
- Hashing de senha com Argon2 para evitar armazenamento de senhas em texto puro;
- Validação de entradas com Zod para garantir dados consistentes;
- Gerenciamento eficiente de múltiplos dispositivos por usuário no banco de dados;
- Uso do middleware para proteger rotas no Express;
- Extração e manipulação de cookies para controle de sessões;
- Separação clara entre backend e frontend com uso de rotas estáticas e APIs REST;
- Uso funcional de .fetch, .then e .catch;

## 🧪 Caso Queira Testar
- Acredito que basta abrir o terminal e digitar:
```bash
git clone https://github.com/Leayxz/API-Sistema-De-Bloqueio-De-Dispositivos.git
npm install
npm run build
node CompiladoJS/_Index.js
```
- E no navegador: localhost:3000
- Faça cadastro e login. Para testar limite de dispositivos, faça login em dois navegadores e abas anônimas;
