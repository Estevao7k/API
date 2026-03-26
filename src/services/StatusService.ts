import { AppDataSource } from "../data-source";
import { Status } from "../entities/Status";

const statusRepository = AppDataSource.getRepository(Status);

interface PaginationParams {
    page: number;
    limit: number;
}

export class StatusService {

    static async findAll({ page, limit }: PaginationParams) {
        const skip = (page - 1) * limit;

        const [statuses, total] = await statusRepository.findAndCount({
            skip,
            take: limit,
            order: { id: "ASC" }
        });

        return {
            statuses,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    }

    static async findById(id: number) {
        return await statusRepository.findOne({
            where: { id },
            relations: ["members"]
        });
    }

    static async create(data: Partial<Status>) {
        const status = statusRepository.create(data);
        return await statusRepository.save(status);
    }

    static async update(id: number, data: Partial<Status>) {
        const status = await statusRepository.findOneBy({ id });
        if (!status) return null;

        statusRepository.merge(status, data);
        return await statusRepository.save(status);
    }

    static async delete(id: number) {
        const status = await statusRepository.findOneBy({ id });
        if (!status) return null;

        await statusRepository.remove(status);
        return status;
    }
}
