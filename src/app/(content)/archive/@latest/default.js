import NewsList from "@/components/news-list";
import { getLatestNews } from "@/lib/news";
import React from "react";

const LatestNews = async () => {
  const news = await getLatestNews();
  return (
    <>
      <h2>LatestNews</h2>
      <NewsList news={news} />
    </>
  );
};

export default LatestNews;
