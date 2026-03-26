import { AppDataSource } from "./data-source";
import { StatusSeeder } from "./seeds/StatusSeeder";
import { CategorySeeder } from "./seeds/CategorySeeder";
import { ItemStatusSeeder } from "./seeds/ItemStatusSeeder";
import { MemberSeeder } from "./seeds/MemberSeeder";
import { ItemSeeder } from "./seeds/ItemSeeder";

async function runSeeds() {
    try {
        await AppDataSource.initialize();
        console.log("Conexão com o banco de dados estabelecida.");

        console.log("\n--- Executando Seeds ---\n");

        await StatusSeeder();
        await CategorySeeder();
        await ItemStatusSeeder();
        await MemberSeeder();
        await ItemSeeder();

        console.log("\n--- Seeds executadas com sucesso! ---\n");
    } catch (error) {
        console.error("Erro ao executar seeds:", error);
    } finally {
        await AppDataSource.destroy();
        process.exit(0);
    }
}

runSeeds();
