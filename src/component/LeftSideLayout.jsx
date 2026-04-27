import Link from 'next/link';
import React from 'react';

const LeftSideLayout = async ({categoryData,activeId}) => {

    return (
        <div>
            {
                categoryData.news_category.map(item => (
                      <div key={item.category_id}>
                        <Link href={`/category/${item.category_id}`} className={` ${activeId === item.category_id  && 'bg-purple-500 border rounded-md text-white'} w-full block text-center font-medium mt-2 p-2 hover:bg-purple-400`}>{item.category_name}</Link>
                    </div>
                )
                  
                )
            }
        </div>
    );
};

export default LeftSideLayout;