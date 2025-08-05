import {z} from "zod";

const schema = z.object({
    email: z.email("Email Inválido! Tente Novamente!"),
    senha: z.string().trim().min(6, "Senha Inválida! Digite 6 Caracteres!"),
});

export function validarZod(dados: unknown) {
    return schema.safeParse(dados);
}
