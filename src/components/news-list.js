import Link from "next/link";
import React from "react";

const NewsList = ({ news }) => {
  console.log("INSIDE NewsList:", news, Array.isArray(news));
  return (
    <header>
      <ul className="news-list">
        {news.map((newsItem) => (
          <li key={newsItem.id}>
            <Link href={`/news/${newsItem.slug}`}>
              <img
                src={`/images/news/${newsItem.image}`}
                alt={newsItem.title}
              />
              <span>{newsItem.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </header>
  );
};

export default NewsList;
