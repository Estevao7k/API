import { Request, Response } from "express";
import { MemberService } from "../services/MemberService";

export class MemberController {

    static async index(req: Request, res: Response) {
        try {
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 10;

            const result = await MemberService.findAll({ page, limit });
            return res.json(result);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao listar membros." });
        }
    }

    static async show(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const member = await MemberService.findById(Number(id));

            if (!member) {
                return res.status(404).json({ error: "Membro não encontrado." });
            }

            return res.json(member);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao buscar membro." });
        }
    }

    static async store(req: Request, res: Response) {
        try {
            const { name, email, statusId } = req.body;

            if (!name || !email || !statusId) {
                return res.status(400).json({ error: "Os campos name, email e statusId são obrigatórios." });
            }

            const member = await MemberService.create({ name, email, statusId });
            return res.status(201).json(member);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao criar membro." });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { name, email, statusId } = req.body;

            const member = await MemberService.update(Number(id), { name, email, statusId });

            if (!member) {
                return res.status(404).json({ error: "Membro não encontrado." });
            }

            return res.json(member);
        } catch (error) {
            return res.status(500).json({ error: "Erro ao atualizar membro." });
        }
    }

    static async destroy(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const member = await MemberService.delete(Number(id));

            if (!member) {
                return res.status(404).json({ error: "Membro não encontrado." });
            }

            return res.json({ message: "Membro deletado com sucesso." });
        } catch (error) {
            return res.status(500).json({ error: "Erro ao deletar membro." });
        }
    }
}
