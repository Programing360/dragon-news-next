import React from "react";
import bannerImage from "../assets/logo.png";
import Image from "next/image";
import { format } from "date-fns";
import Marquee from "react-fast-marquee";
const Header = () => {
  const date = format(new Date(), "EEEE, LLLL dd, yyyy");

  return (
    <div className="text-center my-12 space-y-2">
      <Image
        src={bannerImage}
        alt="the daily star"
        className="border  mx-auto"
        width={400}
        height={400}
      ></Image>
      <p className="text-[#706F6F]">Journalism Without Fear or Favour</p>
      <p className="">{date}</p>
      <div className="bg-gray-200 py-4 p-3 flex items-center container mx-auto">
        <div>
          <button className="bg-pink-600 text-white btn">Latest</button>
        </div>
        <div>
          <Marquee>
            <p className="dark:text-black">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Natus
              qui odio laudantium sed pariatur aperiam, quod aliquam nam vero
              minima nulla debitis. Illum natus optio repudiandae facere dolores
              non maxime.
            </p>
          </Marquee>
        </div>
      </div>
    </div>
  );
};

export default Header;
