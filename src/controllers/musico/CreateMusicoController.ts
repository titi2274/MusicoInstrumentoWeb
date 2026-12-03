// Importa os tipos Request e Response do Express
import { Request, Response } from "express";

// Importa o service responsável pela criação de músico
import { CreateMusicoService } from "../../services/musico/CreateMusicoService";

// Controllers recebem os dados da requisição e retornam respostas
class CreateMusicoController {

    // Método assíncrono responsável por processar a requisição
    async handle(req: Request, res: Response) {

        // Pega os campos enviados no corpo da requisição
        const { nome, foto, cpf, email, especializacaoMusical } = req.body;

        // Cria uma instância do service de criação de músico
        const createMusico = new CreateMusicoService();

        // Chama o método execute do service
        // O await espera a operação terminar
        const musico = await createMusico.execute({ nome: nome, foto: foto, cpf: cpf, email: email, especializacaoMusical: especializacaoMusical })

        // Retorna status HTTP 201 (Created)
        // Também retorna os dados do músico criado em JSON
        res.status(201).json(musico)
    }
}

// Exporta o controller para ser utilizado nas rotas da aplicação
export { CreateMusicoController }
