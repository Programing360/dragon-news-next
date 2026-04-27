import LeftSideLayout from "@/component/LeftSideLayout";
import RightSideLayout from "@/component/RightSideLayout";
import Main from "@/component/shered/Main";
import { allCategory, newsCategoryData } from "@/lib/data";
import React from "react";


const NewsCategoryPage = async ({ params }) => {
  const { id } = await params;

  const categoryData = await allCategory();
  const allNewsData = await newsCategoryData(id);
  
  return (
    <div className="container mx-auto grid grid-cols-12 gap-4 mt-20">
      <div className="col-span-3  p-4">
        <h1 className="font-bold text-2xl">All Category</h1>
        <div>
          <LeftSideLayout categoryData={categoryData} activeId={id}></LeftSideLayout>
        </div>
      </div>

      <div className="col-span-6 p-4">
        <h1 className="font-bold text-2xl">Dragon News Home</h1>
        <div>
          <Main allNewsData={allNewsData}></Main>
        </div>
      </div>

      <div className="col-span-3 p-4">
        <h1 className="font-bold text-2xl mb-2"> Login With</h1>
        <div>
          <RightSideLayout></RightSideLayout>
        </div>
      </div>
    </div>
  );
};

export default NewsCategoryPage;
