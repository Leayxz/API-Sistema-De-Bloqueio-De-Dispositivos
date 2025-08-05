import {SignJWT, jwtVerify} from 'jose';
import {Request, Response, NextFunction} from 'express';
import {parseCookies} from "../_Utils/_CookieParser.js";

const JWT_SECRET = new TextEncoder().encode('segredo-super-secreto');

export async function gerarJWT(payload: {id: string}) {
  const token = await new SignJWT(payload).setProtectedHeader({alg: 'HS256'}).setIssuedAt().setExpirationTime('2h').sign(JWT_SECRET);
  return token
}

export async function verificarJWT(token: string) {
  const {payload} = await jwtVerify(token, JWT_SECRET);
  return payload
}

export async function middleware(requisicao: Request, resposta: Response, next: NextFunction) {
  const token = parseCookies(requisicao.headers.cookie).tokenUser;
  const dadosUsuario = await verificarJWT(token);
  (requisicao as any).cookieUsuario = dadosUsuario;
  next();
}
