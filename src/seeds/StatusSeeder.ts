import { AppDataSource } from "../data-source";
import { Status } from "../entities/Status";

export async function StatusSeeder() {
    const statusRepository = AppDataSource.getRepository(Status);

    const statuses = [
        { nameStatus: "Ativo" },
        { nameStatus: "Inativo" },
        { nameStatus: "Pendente" }
    ];

    for (const data of statuses) {
        const exists = await statusRepository.findOneBy({ nameStatus: data.nameStatus });
        if (!exists) {
            const status = statusRepository.create(data);
            await statusRepository.save(status);
            console.log(`Status '${data.nameStatus}' criado com sucesso.`);
        } else {
            console.log(`Status '${data.nameStatus}' já existe.`);
        }
    }
}
