import { Request, Response } from "express";
import { ItemStatusService } from "../services/ItemStatusService";

export class ItemStatusController {

    static async index(req: Request, res: Response) {
        try {
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 10;

            const result = await ItemStatusService.findAll({ page, limit });
            return res.json(result);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao listar status de itens." });
        }
    }

    static async show(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const itemStatus = await ItemStatusService.findById(Number(id));

            if (!itemStatus) {
                return res.status(404).json({ error: "Status de item não encontrado." });
            }

            return res.json(itemStatus);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao buscar status de item." });
        }
    }

    static async store(req: Request, res: Response) {
        try {
            const { name } = req.body;

            if (!name) {
                return res.status(400).json({ error: "O campo name é obrigatório." });
            }

            const itemStatus = await ItemStatusService.create({ name });
            return res.status(201).json(itemStatus);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao criar status de item." });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { name } = req.body;

            const itemStatus = await ItemStatusService.update(Number(id), { name });

            if (!itemStatus) {
                return res.status(404).json({ error: "Status de item não encontrado." });
            }

            return res.json(itemStatus);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao atualizar status de item." });
        }
    }

    static async destroy(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const itemStatus = await ItemStatusService.delete(Number(id));

            if (!itemStatus) {
                return res.status(404).json({ error: "Status de item não encontrado." });
            }

            return res.json({ message: "Status de item deletado com sucesso." });
        } catch (error) {
            return res.status(500).json({ error: "Erro ao deletar status de item." });
        }
    }
}
