import { Request, Response } from "express";
import { StatusService } from "../services/StatusService";

export class StatusController {

    static async index(req: Request, res: Response) {
        try {
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 10;

            const result = await StatusService.findAll({ page, limit });
            return res.json(result);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao listar status." });
        }
    }

    static async show(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const status = await StatusService.findById(Number(id));

            if (!status) {
                return res.status(404).json({ error: "Status não encontrado." });
            }

            return res.json(status);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao buscar status." });
        }
    }

    static async store(req: Request, res: Response) {
        try {
            const { nameStatus } = req.body;

            if (!nameStatus) {
                return res.status(400).json({ error: "O campo nameStatus é obrigatório." });
            }

            const status = await StatusService.create({ nameStatus });
            return res.status(201).json(status);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao criar status." });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { nameStatus } = req.body;

            const status = await StatusService.update(Number(id), { nameStatus });

            if (!status) {
                return res.status(404).json({ error: "Status não encontrado." });
            }

            return res.json(status);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao atualizar status." });
        }
    }

    static async destroy(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const status = await StatusService.delete(Number(id));

            if (!status) {
                return res.status(404).json({ error: "Status não encontrado." });
            }

            return res.json({ message: "Status deletado com sucesso." });
        } catch (error) {
            return res.status(500).json({ error: "Erro ao deletar status." });
        }
    }
}
