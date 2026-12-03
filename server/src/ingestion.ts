import { pool } from "./lib/pg.client.js";
import { fetchQueries } from "./queries/music.queries.js";
import { createConnectionToDB } from "./utils/db.util.js";

export async function ingestion() {
  try {
    const connection = await createConnectionToDB(pool);
    const query = fetchQueries("CREATE_TABLE");
    await connection.query(query);
    console.log("DB Ingestion is done successfully");
    process.exit(0);
  } catch (err) {
    console.log("Error occurred while Ingestion", err);
  }
}

await ingestion();
