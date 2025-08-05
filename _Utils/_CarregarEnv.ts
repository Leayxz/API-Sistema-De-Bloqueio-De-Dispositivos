import path from 'path';
import {fileURLToPath} from 'url';
import {config} from 'dotenv';

export function carregarEnv(caminhoEnv: string) {
    config({path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), caminhoEnv)});
}
