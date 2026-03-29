import sqlite from "better-sqlite3";
import cors from "cors";
import express from "express";

export const DUMMY_NEWS = [
  {
    id: "n1",
    slug: "ai-transforming-industries",
    title: "How AI Is Transforming Industries",
    image: "ai-robot.jpg",
    date: "2024-06-10",
    content:
      "Artificial Intelligence is rapidly transforming industries such as healthcare, finance, and education. Companies are using AI to automate repetitive tasks, analyze large datasets, and improve decision-making. While AI may replace certain jobs, it is also creating new opportunities that require human creativity, problem-solving, and strategic thinking.",
  },
  {
    id: "n2",
    slug: "climate-change-impact",
    title: "Understanding the Impact of Climate Change",
    image: "beaver.jpg",
    date: "2023-05-20",
    content:
      "Climate change continues to affect ecosystems, weather patterns, and global economies. Rising temperatures, melting glaciers, and extreme weather events highlight the importance of sustainable practices. Governments and organizations worldwide are focusing on renewable energy and environmental protection to reduce the long-term impact.",
  },
  {
    id: "n3",
    slug: "importance-of-quality-time",
    title: "Why Spending Quality Time Matters",
    image: "couple-cooking.jpg",
    date: "2024-04-15",
    content:
      "In today's fast-paced world, spending quality time with loved ones is more important than ever. Activities like cooking together, traveling, or simply sharing conversations help strengthen relationships and improve emotional well-being. Small moments spent together often create the most meaningful memories.",
  },
  {
    id: "n4",
    slug: "benefits-of-hiking",
    title: "The Physical and Mental Benefits of Hiking",
    image: "hiking.jpg",
    date: "2024-03-05",
    content:
      "Hiking is not only a great physical workout but also a powerful way to reduce stress and reconnect with nature. Walking through natural landscapes improves mental clarity, boosts mood, and enhances overall health. Whether it's a short trail or a mountain adventure, hiking offers benefits for both body and mind.",
  },
  {
    id: "n5",
    slug: "art-of-landscape-photography",
    title: "The Art of Landscape Photography",
    image: "landscape.jpg",
    date: "2022-02-10",
    content:
      "Landscape photography captures the beauty and diversity of nature. From mountains and forests to oceans and deserts, photographers use light, composition, and timing to create stunning images. With the rise of digital cameras and smartphones, more people are exploring photography as a creative hobby.",
  },
];

const db = sqlite("data.db");

function initDB() {
  db.prepare(
    "CREATE TABLE IF NOT EXISTS news (id INTEGER PRIMARY KEY, slug TEXT UNIQUE, title TEXT, content TEXT, date TEXT, image TEXT)"
  ).run();

  const count = db.prepare("SELECT COUNT(*) as count FROM news ").get();

  if (count.count === 0) {
    const insert = db.prepare(
      "INSERT INTO news (slug, title, content, date, image) VALUES (?, ?, ?, ?, ?)"
    );
    DUMMY_NEWS.forEach((news) => {
      insert.run(news.slug, news.title, news.content, news.date, news.image);
    });
    console.log(" Data inserted");
  }
}

const app = express();

app.use(cors());

app.get("/news", (req, res) => {
  const news = db.prepare("SELECT * FROM news").all();
  res.json(news);
});

initDB();

app.listen(8080);
