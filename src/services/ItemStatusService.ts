import { AppDataSource } from "../data-source";
import { ItemStatus } from "../entities/ItemStatus";

const itemStatusRepository = AppDataSource.getRepository(ItemStatus);

interface PaginationParams {
    page: number;
    limit: number;
}

export class ItemStatusService {

    static async findAll({ page, limit }: PaginationParams) {
        const skip = (page - 1) * limit;

        const [itemStatuses, total] = await itemStatusRepository.findAndCount({
            skip,
            take: limit,
            order: { id: "ASC" }
        });

        return {
            itemStatuses,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    }

    static async findById(id: number) {
        return await itemStatusRepository.findOne({
            where: { id },
            relations: ["items"]
        });
    }

    static async create(data: Partial<ItemStatus>) {
        const itemStatus = itemStatusRepository.create(data);
        return await itemStatusRepository.save(itemStatus);
    }

    static async update(id: number, data: Partial<ItemStatus>) {
        const itemStatus = await itemStatusRepository.findOneBy({ id });
        if (!itemStatus) return null;

        itemStatusRepository.merge(itemStatus, data);
        return await itemStatusRepository.save(itemStatus);
    }

    static async delete(id: number) {
        const itemStatus = await itemStatusRepository.findOneBy({ id });
        if (!itemStatus) return null;

        await itemStatusRepository.remove(itemStatus);
        return itemStatus;
    }
}
