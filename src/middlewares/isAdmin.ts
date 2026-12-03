import { Request, Response, NextFunction } from "express";
// Importa os tipos do Express usados no middleware

import prismaClient from "../prisma";
// Importa a instância do Prisma Client

export const isAdmin = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    // Cria e exporta o middleware isAdmin
    // Ele verifica se o usuário logado possui permissão de administrador

    const user_id = req.user_id;
    // Pega o ID do usuário salvo dentro da requisição
    // Esse user_id normalmente foi adicionado pelo middleware isAuthenticated

    if (!user_id) {
        // Verifica se não existe user_id na requisição
        res.status(401).json({
            error: "Usuário sem Permissão",
        });
        // Retorna status 401, indicando que o usuário não tem autorização

        return;
        // Encerra a execução do middleware
    }

    const user = await prismaClient.user.findFirst({
        // Busca no banco de dados um usuário com o ID recebido

        where: {
            id: user_id
        }
        // Procura o usuário cujo id seja igual ao user_id
    });

    if (!user) {
        // Verifica se nenhum usuário foi encontrado no banco

        res.status(401).json({
            error: "Usuário sem permissão",
        });
        // Retorna erro 401, pois o usuário não existe ou não é válido

        return;
    }

    if (user.role != "ADMIN") {
        // Verifica se o perfil do usuário é diferente de ADMIN

        res.status(401).json({
            error: "Usuário sem permissão",
        });
        // Retorna erro 401 informando falta de permissão

        return;
    }

    // Usuário é admin... então segue normal...
    next();
    // Chama o próximo middleware ou controller da rota
}
