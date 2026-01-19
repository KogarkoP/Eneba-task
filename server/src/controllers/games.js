import { pool } from "../../index.js";
import { v4 as uuidv4 } from "uuid";

export const INSERT_GAME = async (req, res) => {
  try {
    const game = {
      id: uuidv4(),
      title: req.body.title,
      genre: req.body.genre,
      device: req.body.device,
      platform: req.body.platform,
      price: req.body.price,
      release_date: req.body.release_date,
      img_url: req.body.img_url,
      region: req.body.region,
      like_count: req.body.like_count ?? 0,
      cashback: req.body.cashback ?? 0,
      discount: req.body.discount ?? 0,
    };

    const query = `
      INSERT INTO games (
        id, title, genre, device, platform,
        price, release_date, img_url,
        like_count, cashback, discount, region
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11, $12)
      RETURNING *;
    `;

    const values = [
      game.id,
      game.title,
      game.genre,
      game.device,
      game.platform,
      game.price,
      game.release_date,
      game.img_url,
      game.like_count,
      game.cashback,
      game.discount,
      game.region,
    ];

    const result = await pool.query(query, values);

    return res.status(201).json({
      message: "Game inserted successfully",
      game: result.rows[0],
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const GET_GAMES = async (req, res) => {
  const { search } = req.query;

  try {
    let query;
    const params = [];

    if (search && search.trim()) {
      const searchTerm = search.trim();
      params.push(searchTerm);

      query = `
        SELECT games.*,
               similarity(title, $1)    AS title_similarity,
               similarity(genre, $1)    AS genre_similarity,
               similarity(device, $1)   AS device_similarity,
               similarity(platform, $1) AS platform_similarity
        FROM games
        WHERE title % $1
           OR genre % $1
           OR device % $1
           OR platform % $1
        ORDER BY GREATEST(
          similarity(title, $1),
          similarity(genre, $1),
          similarity(device, $1),
          similarity(platform, $1)
        ) DESC,
        title
      `;
      await pool.query("SET pg_trgm.similarity_threshold = 0.1");
    } else {
      query = `
        SELECT *
        FROM games
        ORDER BY title
      `;
    }

    const result = await pool.query(query, params);

    return res.status(200).json({
      message: "Games fetched successfully",
      games: result.rows,
    });
  } catch (err) {
    console.error("Error fetching games:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
