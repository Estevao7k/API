import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateMembersTable1700000000004 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: "members",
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
                        name: "email",
                        type: "varchar",
                        length: "255"
                    },
                    {
                        name: "statusId",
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
            "members",
            new TableForeignKey({
                columnNames: ["statusId"],
                referencedColumnNames: ["id"],
                referencedTableName: "statuses",
                onDelete: "CASCADE"
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable("members");
        const foreignKey = table!.foreignKeys.find(
            (fk) => fk.columnNames.indexOf("statusId") !== -1
        );
        if (foreignKey) {
            await queryRunner.dropForeignKey("members", foreignKey);
        }
        await queryRunner.dropTable("members");
    }
}
