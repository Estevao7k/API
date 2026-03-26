import { AppDataSource } from "../data-source";
import { Member } from "../entities/Member";

const memberRepository = AppDataSource.getRepository(Member);

interface PaginationParams {
    page: number;
    limit: number;
}

export class MemberService {

    static async findAll({ page, limit }: PaginationParams) {
        const skip = (page - 1) * limit;

        const [members, total] = await memberRepository.findAndCount({
            skip,
            take: limit,
            order: { id: "ASC" },
            relations: ["status"]
        });

        return {
            members,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    }

    static async findById(id: number) {
        return await memberRepository.findOne({
            where: { id },
            relations: ["status"]
        });
    }

    static async create(data: Partial<Member>) {
        const member = memberRepository.create(data);
        return await memberRepository.save(member);
    }

    static async update(id: number, data: Partial<Member>) {
        const member = await memberRepository.findOneBy({ id });
        if (!member) return null;

        memberRepository.merge(member, data);
        return await memberRepository.save(member);
    }

    static async delete(id: number) {
        const member = await memberRepository.findOneBy({ id });
        if (!member) return null;

        await memberRepository.remove(member);
        return member;
    }
}
