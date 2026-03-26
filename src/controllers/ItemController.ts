import { Request, Response } from "express";
import { ItemService } from "../services/ItemService";

export class ItemController {

    static async index(req: Request, res: Response) {
        try {
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 10;

            const result = await ItemService.findAll({ page, limit });
            return res.json(result);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao listar itens." });
        }
    }

    static async show(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const item = await ItemService.findById(Number(id));

            if (!item) {
                return res.status(404).json({ error: "Item não encontrado." });
            }

            return res.json(item);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao buscar item." });
        }
    }

    static async store(req: Request, res: Response) {
        try {
            const { name, itemStatusId, categoryId } = req.body;

            if (!name || !itemStatusId || !categoryId) {
                return res.status(400).json({ error: "Os campos name, itemStatusId e categoryId são obrigatórios." });
            }

            const item = await ItemService.create({ name, itemStatusId, categoryId });
            return res.status(201).json(item);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao criar item." });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { name, itemStatusId, categoryId } = req.body;

            const item = await ItemService.update(Number(id), { name, itemStatusId, categoryId });

            if (!item) {
                return res.status(404).json({ error: "Item não encontrado." });
            }

            return res.json(item);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao atualizar item." });
        }
    }

    static async destroy(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const item = await ItemService.delete(Number(id));

            if (!item) {
                return res.status(404).json({ error: "Item não encontrado." });
            }

            return res.json({ message: "Item deletado com sucesso." });
        } catch (error) {
            return res.status(500).json({ error: "Erro ao deletar item." });
        }
    }
}
