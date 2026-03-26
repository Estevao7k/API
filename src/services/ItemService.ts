import { AppDataSource } from "../data-source";
import { Item } from "../entities/Item";

const itemRepository = AppDataSource.getRepository(Item);

interface PaginationParams {
    page: number;
    limit: number;
}

export class ItemService {

    static async findAll({ page, limit }: PaginationParams) {
        const skip = (page - 1) * limit;

        const [items, total] = await itemRepository.findAndCount({
            skip,
            take: limit,
            order: { id: "ASC" },
            relations: ["itemStatus", "category"]
        });

        return {
            items,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    }

    static async findById(id: number) {
        return await itemRepository.findOne({
            where: { id },
            relations: ["itemStatus", "category"]
        });
    }

    static async create(data: Partial<Item>) {
        const item = itemRepository.create(data);
        return await itemRepository.save(item);
    }

    static async update(id: number, data: Partial<Item>) {
        const item = await itemRepository.findOneBy({ id });
        if (!item) return null;

        itemRepository.merge(item, data);
        return await itemRepository.save(item);
    }

    static async delete(id: number) {
        const item = await itemRepository.findOneBy({ id });
        if (!item) return null;

        await itemRepository.remove(item);
        return item;
    }
}
