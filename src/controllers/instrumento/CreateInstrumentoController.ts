// Importa os tipos Request e Response do Express
import { Request, Response } from "express";

// Importa o service responsável pela criação de instrumento
import { CreateInstrumentoService } from "../../services/instrumento/CreateInstrumentoService";

// Controllers recebem os dados da requisição e retornam respostas
class CreateInstrumentoController {

    // Método assíncrono responsável por processar a requisição
    async handle(req: Request, res: Response) {

        // Pega os campos enviados no corpo da requisição
        const { nome, anoFabricacao, estadoConservacao, naipe, afinacao } = req.body;

        // Cria uma instância do service de criação de instrumento
        const createInstrumento = new CreateInstrumentoService();

        // Chama o método execute do service
        // O await espera a operação terminar
        const instrumento = await createInstrumento.execute({ nome: nome, anoFabricacao: anoFabricacao, estadoConservacao: estadoConservacao, naipe: naipe, afinacao: afinacao })

        // Retorna status HTTP 201 (Created)
        // Também retorna os dados do instrumento criado em JSON
        res.status(201).json(instrumento)
    }
}

// Exporta o controller para ser utilizado nas rotas da aplicação
export { CreateInstrumentoController }
