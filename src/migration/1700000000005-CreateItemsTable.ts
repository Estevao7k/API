import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateItemsTable1700000000005 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: "items",
                columns: [
                    {
                        name: "id",
                        type: "int",
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: "increment"
                    },
                    {
                        name: "name",
                        type: "varchar",
                        length: "255"
                    },
                    {
                        name: "itemStatusId",
                        type: "int"
                    },
                    {
                        name: "categoryId",
                        type: "int"
                    },
                    {
                        name: "createdAt",
                        type: "timestamp",
                        default: "CURRENT_TIMESTAMP"
                    },
                    {
                        name: "updatedAt",
                        type: "timestamp",
                        default: "CURRENT_TIMESTAMP",
                        onUpdate: "CURRENT_TIMESTAMP"
                    }
                ]
            })
        );

        await queryRunner.createForeignKey(
            "items",
            new TableForeignKey({
                columnNames: ["itemStatusId"],
                referencedColumnNames: ["id"],
                referencedTableName: "item_statuses",
                onDelete: "CASCADE"
            })
        );

        await queryRunner.createForeignKey(
            "items",
            new TableForeignKey({
                columnNames: ["categoryId"],
                referencedColumnNames: ["id"],
                referencedTableName: "categories",
                onDelete: "CASCADE"
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable("items");
        const foreignKeys = table!.foreignKeys.filter(
            (fk) =>
                fk.columnNames.indexOf("itemStatusId") !== -1 ||
                fk.columnNames.indexOf("categoryId") !== -1
        );
        for (const fk of foreignKeys) {
            await queryRunner.dropForeignKey("items", fk);
        }
        await queryRunner.dropTable("items");
    }
}
