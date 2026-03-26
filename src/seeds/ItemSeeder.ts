import { AppDataSource } from "../data-source";
import { Item } from "../entities/Item";

export async function ItemSeeder() {
    const itemRepository = AppDataSource.getRepository(Item);

    const items = [
        { name: "Artigo sobre IA", itemStatusId: 1, categoryId: 1 },
        { name: "Relatório de Vendas", itemStatusId: 1, categoryId: 2 },
        { name: "Galeria de Fotos", itemStatusId: 1, categoryId: 3 },
        { name: "Dados de Censo", itemStatusId: 3, categoryId: 4 },
        { name: "Manual do Usuário", itemStatusId: 1, categoryId: 1 },
        { name: "Apresentação de Projeto", itemStatusId: 2, categoryId: 2 }
    ];

    for (const data of items) {
        const exists = await itemRepository.findOneBy({ name: data.name });
        if (!exists) {
            const item = itemRepository.create(data);
            await itemRepository.save(item);
            console.log(`Item '${data.name}' criado com sucesso.`);
        } else {
            console.log(`Item '${data.name}' já existe.`);
        }
    }
}
