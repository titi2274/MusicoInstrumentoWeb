// Importa a instância do Prisma Client
// Responsável pela comunicação com o banco de dados
import prismaClient from "../../prisma";

// Classe responsável pela lógica de listagem de músicos
class ListMusicoService {

    // Método assíncrono para buscar músicos no banco
    async execute() {

        // Bloco de tentativa para tratamento de erros
        try {

            // Busca todos os músicos cadastrados
            const musicos = await prismaClient.musico.findMany({

                // Define quais campos serão retornados
                select: {
                    id: true,
                    nome: true,
                    foto: true,
                    cpf: true,
                    email: true,
                    especializacaoMusical: true,
                    createdAt: true,
                },

                // Ordena os músicos pela data de criação
                // "desc" = mais recentes primeiro
                orderBy: {
                    createdAt: "desc",
                },
            });

            // Retorna a lista de músicos
            return musicos;

        // Captura possíveis erros
        } catch (erro) {

            // Lança um erro personalizado
            throw new Error("Falha ao buscar músicos");
        }
    }
}

// Exporta o service para ser utilizado no controller
export { ListMusicoService }
