import { Request, Response } from "express";
import { CategoryService } from "../services/CategoryService";

export class CategoryController {

    static async index(req: Request, res: Response) {
        try {
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 10;

            const result = await CategoryService.findAll({ page, limit });
            return res.json(result);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao listar categorias." });
        }
    }

    static async show(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const category = await CategoryService.findById(Number(id));

            if (!category) {
                return res.status(404).json({ error: "Categoria não encontrada." });
            }

            return res.json(category);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao buscar categoria." });
        }
    }

    static async store(req: Request, res: Response) {
        try {
            const { name } = req.body;

            if (!name) {
                return res.status(400).json({ error: "O campo name é obrigatório." });
            }

            const category = await CategoryService.create({ name });
            return res.status(201).json(category);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao criar categoria." });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { name } = req.body;

            const category = await CategoryService.update(Number(id), { name });

            if (!category) {
                return res.status(404).json({ error: "Categoria não encontrada." });
            }

            return res.json(category);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao atualizar categoria." });
        }
    }

    static async destroy(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const category = await CategoryService.delete(Number(id));

            if (!category) {
                return res.status(404).json({ error: "Categoria não encontrada." });
            }

            return res.json({ message: "Categoria deletada com sucesso." });
        } catch (error) {
            return res.status(500).json({ error: "Erro ao deletar categoria." });
        }
    }
}
