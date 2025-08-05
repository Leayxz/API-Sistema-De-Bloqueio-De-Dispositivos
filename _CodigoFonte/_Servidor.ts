import express from "express"
import path from "path"
import cors from "cors"
import {fileURLToPath} from "url";

export const servidor = express();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

servidor.use(express.json());
servidor.use(express.static(path.join(__dirname, "../_FrontEnd")));
servidor.use(cors({origin: "http://localhost:3000", credentials: true, methods: ["GET", "POST", "DELETE"]}));
