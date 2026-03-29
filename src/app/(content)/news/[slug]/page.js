import React from "react";
import { notFound } from "next/navigation";
import { getNewsItem } from "@/lib/news";

const NewsDetails = async ({ params }) => {
  const { slug } = await params;
  const newsSlug = slug;
  const newsItem = await getNewsItem(newsSlug);

  if (!newsItem) {
    notFound();
  }
  return (
    <article className="news-article">
      <header>
        <img src={`/images/news/${newsItem.image}`} alt={`${newsItem.title}`} />
        <h1>{newsItem.title}</h1>
        <time dateTime={newsItem.date}>{newsItem.date}</time>
      </header>
      <p>{newsItem.content}</p>
    </article>
  );
};

export default NewsDetails;
