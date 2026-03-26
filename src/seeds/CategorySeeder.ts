import { AppDataSource } from "../data-source";
import { Category } from "../entities/Category";

export async function CategorySeeder() {
    const categoryRepository = AppDataSource.getRepository(Category);

    const categories = [
        { name: "Recurso Digital" },
        { name: "Documento de Texto" },
        { name: "Coleção de Imagens" },
        { name: "Conjunto de Dados" }
    ];

    for (const data of categories) {
        const exists = await categoryRepository.findOneBy({ name: data.name });
        if (!exists) {
            const category = categoryRepository.create(data);
            await categoryRepository.save(category);
            console.log(`Categoria '${data.name}' criada com sucesso.`);
        } else {
            console.log(`Categoria '${data.name}' já existe.`);
        }
    }
}
