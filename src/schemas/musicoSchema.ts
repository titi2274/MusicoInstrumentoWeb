// Importa a biblioteca Zod
import { z } from "zod";

// Cria e exporta um schema chamado createMusicoSchema
// Esse schema será usado para validar os dados enviados na requisição
export const createMusicoSchema = z.object({

    // Define que será validado o corpo da requisição (req.body)
    body: z.object({

        // Define que o campo "nome" obrigatoriamente deve ser do tipo string
        nome: z
            .string({ message: "Músico precisa ser um texto" })
            .min(2, {
                message: "O nome do músico precisa ter no mínimo 2 letras"
            }),

        // Define que o campo "foto" deve ser do tipo string
        foto: z
            .string({ message: "A foto precisa ser um texto" }),

        // Define que o campo "cpf" deve ser do tipo string
        cpf: z
            .string({ message: "O CPF precisa ser um texto" }),

        // Define que o campo "email" deve ser um email válido
        email: z
            .email({ message: "Precisa ser um email válido" }),

        // Define que o campo "especializacaoMusical" deve ser do tipo string
        especializacaoMusical: z
            .string({ message: "A especialização musical precisa ser um texto" }),
    }),
});
