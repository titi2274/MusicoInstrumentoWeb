// Importa a instância do Prisma Client
// Responsável por fazer a comunicação com o banco de dados
import prismaClient from "../../prisma";

// Interface que define os dados necessários para criar um músico
// Serve para tipar os parâmetros recebidos pelo service
interface CreateMusicoProps {

    // Define os dados do músico
    nome: string;
    foto: string;
    cpf: string;
    email: string;
    especializacaoMusical: string;
}

// Classe responsável pela lógica de criação de músicos
class CreateMusicoService {

    // Método assíncrono responsável por criar um músico
    async execute({ nome, foto, cpf, email, especializacaoMusical }: CreateMusicoProps) {

        // Bloco de tentativa para tratar possíveis erros
        try {

            // Cria um novo músico na tabela "musicos" do banco
            const musico = await prismaClient.musico.create({

                // Dados que serão salvos no banco
                data: {
                    nome: nome,
                    foto: foto,
                    cpf: cpf,
                    email: email,
                    especializacaoMusical: especializacaoMusical
                },

                // Define quais campos serão retornados após a criação
                select: {
                    id: true,
                    nome: true,
                    foto: true,
                    cpf: true,
                    email: true,
                    especializacaoMusical: true,
                    createdAt: true,
                }
            });

            // Retorna o músico criado
            return musico;

        // Captura possíveis erros durante a criação
        } catch (erro) {

            // Lança um novo erro personalizado
            throw new Error("Falha ao criar Músico")
        }
    }
}

// Exporta o service para ser utilizado em controllers ou outros arquivos
export { CreateMusicoService }
