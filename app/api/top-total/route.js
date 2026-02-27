import mysql from "mysql2/promise";

export async function GET() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "spotify_db",
  });

  const [rows] = await connection.execute(`
    SELECT 
        track AS Song,
        (spotify_streams + youtube_views + tiktok_views) AS Total_Views
    FROM spotify_most_streamed_2024
    ORDER BY Total_Views DESC
    LIMIT 10;
  `);

  return Response.json(rows);
}