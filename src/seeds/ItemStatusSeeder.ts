import { AppDataSource } from "../data-source";
import { ItemStatus } from "../entities/ItemStatus";

export async function ItemStatusSeeder() {
    const itemStatusRepository = AppDataSource.getRepository(ItemStatus);

    const statuses = [
        { name: "Ativo" },
        { name: "Inativo" },
        { name: "Em Revisão" }
    ];

    for (const data of statuses) {
        const exists = await itemStatusRepository.findOneBy({ name: data.name });
        if (!exists) {
            const status = itemStatusRepository.create(data);
            await itemStatusRepository.save(status);
            console.log(`Status de item '${data.name}' criado com sucesso.`);
        } else {
            console.log(`Status de item '${data.name}' já existe.`);
        }
    }
}
