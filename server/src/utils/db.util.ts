// npm dependencies
import { type PoolClient, type Pool } from "pg";

const createConnectionToDB = async (pool: Pool) => {
  return await pool.connect();
};

const closeConnectionToDB = (connection: PoolClient) => {
  connection.release();
};

export { createConnectionToDB, closeConnectionToDB };
