import NewsCartDetails from "@/component/NewsCartDetails";
import { getNewsDetailsById } from "@/lib/data";
import React from "react";

export const generateMetadata = async ({params}) => {
    const { id } = await params
    const news = await getNewsDetailsById(id)
    return{
     title: news.title,
     description: news.description
    }
};
const NewsDetailsPage = async ({ params }) => {
  const { id } = await params;
    
  const newsDetails = await getNewsDetailsById(id);
  console.log(newsDetails);
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="">Dragon News</h1>
      <NewsCartDetails newsCart={newsDetails}></NewsCartDetails>

    </div>
  );
};

export default NewsDetailsPage;
