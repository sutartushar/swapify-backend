import { drizzle } from "drizzle-orm/neon-http";
import sql from "../config/dataBase";
import * as schema from "./schema";

export const db = drizzle(sql, { schema });
