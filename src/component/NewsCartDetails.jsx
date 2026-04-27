import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaArrowLeft } from "react-icons/fa";


const NewsCartDetails = ({ newsCart }) => {
  return (
    <div className="card  border border-gray-700 my-30">
      <div className="card-body">
        <figure>
          <Image
            src={newsCart.image_url}
            alt={newsCart.title}
            width={1000}
            height={400}
          ></Image>
        </figure>
        <h2 className="card-title">{newsCart.title}</h2>
        <p className="">{newsCart.details}</p>
        <Link href={`/category/${newsCart.category_id}`}>
          <button className="text-yellow-600 cursor-pointer flex items-center gap-1 border p-2">
            <FaArrowLeft /> All News in this Category
          </button>
        </Link>
        <div className="card-actions justify-end">
          <div className="badge badge-outline">Fashion</div>
          <div className="badge badge-outline">Products</div>
        </div>
      </div>
    </div>
  );
};

export default NewsCartDetails;
