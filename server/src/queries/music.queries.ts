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

  INSERT INTO musics(_id, name, singers, genre, album, rating, url)
    VALUES('6060559403668548b04f4c7c', 'Saans', ARRAY['Shreya Ghosal', 'Mohit Chauhan'],
    ARRAY['Romantic', 'Melody'], 'Jab Taak Hai Jaan', 4, '/songs/6060559403668548b04f4c7c.mp3');

  INSERT INTO musics(_id, name, singers, genre, album, rating, url)
    VALUES('6060561603668548b04f4c7d', 'Ala Barfi', ARRAY['Mohit Chauhan'],
    ARRAY['Romantic', 'Melody', 'Comedy'], 'Barfi', 3, '/songs/6060561603668548b04f4c7d.mp3');

  INSERT INTO musics(_id, name, singers, genre, album, rating, url)
    VALUES('6060568e03668548b04f4c7e', 'Tum Hi Ho Bandhu', ARRAY['Neeraj Shridhar', 'Neha Kakkar'],
    ARRAY['Romantic', 'Melody', 'Comedy'], 'Cocktail', 5, '/songs/6060568e03668548b04f4c7e.mp3');

  INSERT INTO musics(_id, name, singers, genre, album, rating, url)
    VALUES('6060573f03668548b04f4c7f', 'Saturday Saturday', ARRAY['Sharib Toshi'],
    ARRAY['Dance', 'Melody', 'Comedy'], 'Humpty Sharma Ki Dulhania', 2, '/songs/6060573f03668548b04f4c7f.mp3');

  INSERT INTO musics(_id, name, singers, genre, album, rating, url)
    VALUES('606057b103668548b04f4c80', 'Samjhawaan', ARRAY['Alia Bhatt'],
    ARRAY['Romance', 'Melody'], 'Humpty Sharma Ki Dulhania', 2, '/songs/606057b103668548b04f4c80.mp3');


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
