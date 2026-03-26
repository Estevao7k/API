import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";

dotenv.config();

import { Status } from "./entities/Status";
import { Member } from "./entities/Member";
import { Item } from "./entities/Item";
import { Category } from "./entities/Category";
import { ItemStatus } from "./entities/ItemStatus";

import { CreateStatusesTable1700000000001 } from "./migration/1700000000001-CreateStatusesTable";
import { CreateCategoriesTable1700000000002 } from "./migration/1700000000002-CreateCategoriesTable";
import { CreateItemStatusesTable1700000000003 } from "./migration/1700000000003-CreateItemStatusesTable";
import { CreateMembersTable1700000000004 } from "./migration/1700000000004-CreateMembersTable";
import { CreateItemsTable1700000000005 } from "./migration/1700000000005-CreateItemsTable";

export const AppDataSource = new DataSource({
    type: "mysql",
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 3306,
    username: process.env.DB_USER || "root",
    password: process.env.DB_PASS || "",
    database: process.env.DB_NAME || "nodeapi",
    entities: [
        Status,
        Member,
        Item,
        Category,
        ItemStatus
    ],
    migrations: [
        CreateStatusesTable1700000000001,
        CreateCategoriesTable1700000000002,
        CreateItemStatusesTable1700000000003,
        CreateMembersTable1700000000004,
        CreateItemsTable1700000000005
    ],
    synchronize: false,
    logging: false
});
