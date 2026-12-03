// Importa a biblioteca Zod
import { z } from "zod";

// Cria e exporta um schema chamado createInstrumentoSchema
// Esse schema será usado para validar os dados enviados na requisição
export const createInstrumentoSchema = z.object({

    // Define que será validado o corpo da requisição (req.body)
    body: z.object({

        // Define que o campo "nome" obrigatoriamente deve ser do tipo string
        nome: z
            .string({ message: "Instrumento precisa ser um texto" })
            .min(2, {
                message: "O nome do instrumento precisa ter no mínimo 2 letras"
            }),

        // Define que o campo "anoFabricacao" deve ser um número inteiro
        anoFabricacao: z
            .number({ message: "O ano de fabricação precisa ser um número" })
            .int({ message: "O ano de fabricação precisa ser um número inteiro" }),

        // Define que o campo "estadoConservacao" deve ser do tipo string
        estadoConservacao: z
            .string({ message: "O estado de conservação precisa ser um texto" }),

        // Define que o campo "naipe" deve ser do tipo string
        naipe: z
            .string({ message: "O naipe precisa ser um texto" }),

        // Define que o campo "afinacao" deve ser do tipo string
        afinacao: z
            .string({ message: "A afinação precisa ser um texto" }),
    }),
});
