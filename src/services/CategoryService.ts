import { AppDataSource } from "../data-source";
import { Category } from "../entities/Category";

const categoryRepository = AppDataSource.getRepository(Category);

interface PaginationParams {
    page: number;
    limit: number;
}

export class CategoryService {

    static async findAll({ page, limit }: PaginationParams) {
        const skip = (page - 1) * limit;

        const [categories, total] = await categoryRepository.findAndCount({
            skip,
            take: limit,
            order: { id: "ASC" }
        });

        return {
            categories,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    }

    static async findById(id: number) {
        return await categoryRepository.findOne({
            where: { id },
            relations: ["items"]
        });
    }

    static async create(data: Partial<Category>) {
        const category = categoryRepository.create(data);
        return await categoryRepository.save(category);
    }

    static async update(id: number, data: Partial<Category>) {
        const category = await categoryRepository.findOneBy({ id });
        if (!category) return null;

        categoryRepository.merge(category, data);
        return await categoryRepository.save(category);
    }

    static async delete(id: number) {
        const category = await categoryRepository.findOneBy({ id });
        if (!category) return null;

        await categoryRepository.remove(category);
        return category;
    }
}
