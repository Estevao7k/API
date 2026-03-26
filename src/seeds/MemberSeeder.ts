import { AppDataSource } from "../data-source";
import { Member } from "../entities/Member";

export async function MemberSeeder() {
    const memberRepository = AppDataSource.getRepository(Member);

    const members = [
        { name: "Membro Um", email: "membro1@email.com", statusId: 1 },
        { name: "Membro Dois", email: "membro2@email.com", statusId: 1 },
        { name: "Membro Três", email: "membro3@email.com", statusId: 2 },
        { name: "Membro Quatro", email: "membro4@email.com", statusId: 1 },
        { name: "Membro Cinco", email: "membro5@email.com", statusId: 3 }
    ];

    for (const data of members) {
        const exists = await memberRepository.findOneBy({ email: data.email });
        if (!exists) {
            const member = memberRepository.create(data);
            await memberRepository.save(member);
            console.log(`Membro '${data.name}' criado com sucesso.`);
        } else {
            console.log(`Membro '${data.name}' já existe.`);
        }
    }
}
