// dependencies
import { type Request, type Response } from "express";
import { sendResponse } from "../utils/sendResponse.util.js";
import { createConnectionToDB, closeConnectionToDB } from "../utils/db.util.js";

import { pool } from "../lib/pg.client.js";
import { fetchQueries } from "../queries/music.queries.js";

const SUCCESS = <string>process.env.SUCCESS;
const SERVER_ERR = <string>process.env.SERVER_ERR;

// handle request for get all songs
const getSongs = async (req: Request, res: Response) => {
  // default output
  let output: object = { message: "failed" };
  const connection = await createConnectionToDB(pool);
  try {
    const query = fetchQueries("FETCH_MUSICS");
    const data = await connection.query(query);
    output = data.rows;
    sendResponse(SUCCESS, output, res);
  } catch (err) {
    console.log("Error occurred .. ", err);
    output = { ...output, error: JSON.stringify(err) };
    sendResponse(SERVER_ERR, output, res);
  } finally {
    closeConnectionToDB(connection);
  }
};

// handle request for /login API
const updateRating = async (req: Request, res: Response) => {
  let output: object = { message: "failed" };
  const connection = await createConnectionToDB(pool);

  try {
    // destructing es6 style
    let { id, rating } = req.params;
    console.log("id and rating", id, rating);

    // avoid NaN while saving the rating
    let ratingToSave = isNaN(parseInt(rating as string))
      ? 1
      : parseInt(rating as string);
    ratingToSave = ratingToSave > 5 ? 5 : ratingToSave;
    const query = fetchQueries("UPDATE_MUSIC");
    const values = [ratingToSave, id];
    const result = await connection.query(query, values);
    output = { message: "success" };
    sendResponse(SUCCESS, output, res);
  } catch (err) {
    console.log("Error occurred", err);
    output = { ...output, error: JSON.stringify(err) };
    sendResponse(SERVER_ERR, output, res);
  } finally {
    closeConnectionToDB(connection);
  }
};

// exports
export { getSongs, updateRating };
