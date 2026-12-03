// Importa os tipos Request e Response do Express
import { Request, Response } from "express";

// Importa o service responsável pela lógica de listagem de instrumentos
import { ListInstrumentoService } from "../../services/instrumento/ListInstrumentoService";

// Classe responsável por controlar a listagem de instrumentos
class ListInstrumentoController {

    // Método assíncrono responsável por processar a requisição
    async handle(_req: Request, res: Response) {

        // Cria uma instância do service de listagem
        const listInstrumento = new ListInstrumentoService();

        // Executa o service para buscar os instrumentos no banco
        const instrumentos = await listInstrumento.execute();

        // Retorna status 200 (OK) junto com a lista de instrumentos
        res.status(200).json(instrumentos);
    }
}

// Exporta o controller para ser utilizado nas rotas
export { ListInstrumentoController }
