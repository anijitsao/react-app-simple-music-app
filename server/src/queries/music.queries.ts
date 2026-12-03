export function fetchQueries(query: string) {
  const allQueries: Record<string, string | undefined> = {
    CREATE_TABLE: `DROP TABLE IF EXISTS musics;
  CREATE TABLE musics(
    id SERIAL,
    _id VARCHAR(64),
    name VARCHAR(255),
    singers TEXT[],
    genre TEXT[],
    album VARCHAR(255),
    rating INT,
    url VARCHAR(255),
    PRIMARY KEY(id)
  );
  INSERT INTO musics(_id, name, singers, genre, album, rating, url)
    VALUES('605d89b5e477614e7dda46a0', 'Tum hi ho', ARRAY['Arijit Singh'],
    ARRAY['Romantic', 'Melody'], 'Aashiqui 2', 4, '/songs/605d89b5e477614e7dda46a0.mp3');

  `,

    FETCH_MUSICS: `SELECT _id, name, singers, genre, album, rating, url FROM musics;`,

    UPDATE_MUSIC: `UPDATE musics
    SET rating = $1
    WHERE _id = $2
    RETURNING *;
    `,
  };

  return allQueries[query] || "SELECT now()";
}
