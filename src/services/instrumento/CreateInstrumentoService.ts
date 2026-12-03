// Importa a instância do Prisma Client
// Responsável por fazer a comunicação com o banco de dados
import prismaClient from "../../prisma";

// Interface que define os dados necessários para criar um instrumento
// Serve para tipar os parâmetros recebidos pelo service
interface CreateInstrumentoProps {

    // Define os dados do instrumento
    nome: string;
    anoFabricacao: number;
    estadoConservacao: string;
    naipe: string;
    afinacao: string;
}

// Classe responsável pela lógica de criação de instrumentos
class CreateInstrumentoService {

    // Método assíncrono responsável por criar um instrumento
    async execute({ nome, anoFabricacao, estadoConservacao, naipe, afinacao }: CreateInstrumentoProps) {

        // Bloco de tentativa para tratar possíveis erros
        try {

            // Cria um novo instrumento na tabela "instrumentos" do banco
            const instrumento = await prismaClient.instrumento.create({

                // Dados que serão salvos no banco
                data: {
                    nome: nome,
                    anoFabricacao: anoFabricacao,
                    estadoConservacao: estadoConservacao,
                    naipe: naipe,
                    afinacao: afinacao
                },

                // Define quais campos serão retornados após a criação
                select: {
                    id: true,
                    nome: true,
                    anoFabricacao: true,
                    estadoConservacao: true,
                    naipe: true,
                    afinacao: true,
                    createdAt: true,
                }
            });

            // Retorna o instrumento criado
            return instrumento;

        // Captura possíveis erros durante a criação
        } catch (erro) {

            // Lança um novo erro personalizado
            throw new Error("Falha ao criar Instrumento")
        }
    }
}

// Exporta o service para ser utilizado em controllers ou outros arquivos
export { CreateInstrumentoService }
