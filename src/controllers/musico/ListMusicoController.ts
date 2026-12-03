// Importa os tipos Request e Response do Express
import { Request, Response } from "express";

// Importa o service responsável pela lógica de listagem de músicos
import { ListMusicoService } from "../../services/musico/ListMusicoService";

// Classe responsável por controlar a listagem de músicos
class ListMusicoController {

    // Método assíncrono responsável por processar a requisição
    async handle(_req: Request, res: Response) {

        // Cria uma instância do service de listagem
        const listMusico = new ListMusicoService();

        // Executa o service para buscar os músicos no banco
        const musicos = await listMusico.execute();

        // Retorna status 200 (OK) junto com a lista de músicos
        res.status(200).json(musicos);
    }
}

// Exporta o controller para ser utilizado nas rotas
export { ListMusicoController }
