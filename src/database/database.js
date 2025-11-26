import { DataSource } from "typeorm";
import { User } from "../entities/user.js";


import { config } from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

config({ path: join(__dirname, '../../.env') });


export const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: parseInt(process.env.DB_PORT) || 5432,
    username: String(process.env.DB_USER),
    password: String(process.env.DB_PASS),
    database: String(process.env.DB_NAME),
    synchronize: true,
    logging: false,
    entities: [User],
    migrations: ["./migrations/*.js"],
    subscribers: [],
});

export async function initializeDatabase() {
    try {
        await AppDataSource.initialize();
        console.log("✅ PostgreSQL connected successfully");
        return AppDataSource;
    } catch (error) {
        console.error("❌ Database connection error:", error);
        process.exit(1);
    }
}