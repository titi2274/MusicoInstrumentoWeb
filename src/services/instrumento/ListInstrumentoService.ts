// Importa a instância do Prisma Client
// Responsável pela comunicação com o banco de dados
import prismaClient from "../../prisma";

// Classe responsável pela lógica de listagem de instrumentos
class ListInstrumentoService {

    // Método assíncrono para buscar instrumentos no banco
    async execute() {

        // Bloco de tentativa para tratamento de erros
        try {

            // Busca todos os instrumentos cadastrados
            const instrumentos = await prismaClient.instrumento.findMany({

                // Define quais campos serão retornados
                select: {
                    id: true,
                    nome: true,
                    anoFabricacao: true,
                    estadoConservacao: true,
                    naipe: true,
                    afinacao: true,
                    createdAt: true,
                },

                // Ordena os instrumentos pela data de criação
                // "desc" = mais recentes primeiro
                orderBy: {
                    createdAt: "desc",
                },
            });

            // Retorna a lista de instrumentos
            return instrumentos;

        // Captura possíveis erros
        } catch (erro) {

            // Lança um erro personalizado
            throw new Error("Falha ao buscar instrumentos");
        }
    }
}

// Exporta o service para ser utilizado no controller
export { ListInstrumentoService }
