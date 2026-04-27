import Image from "next/image";
import Link from "next/link";

const Main = async ({ allNewsData }) => {
    

  return (
    <div className="grid grid-cols-1 gap-6">
      {allNewsData.length > 0 ? (
        allNewsData.map((news) => (
          <div key={news._id} className="card bg-base-100 shadow-sm ">
            <div>
              <div className="flex items-center gap-3 p-3 bg-[#F3F3F3] dark:text-black rounded-t">
                <Image src={news.author.img} alt={news.author.name} width={50} height={50}
                 className="rounded-full" 
                />
                <div>
                  <h1>{news.author.name}</h1>
                  <p>{news.author.published_date}</p>
                </div>
              </div>
              <div></div>
            </div>

            <div className="card-body">
              <h2 className="card-title">{news.title}</h2>
              <figure>
                <Image
                  src={news.image_url}
                  alt={news.title}
                  width={900}
                  height={400}
                ></Image>
              </figure>
                
              <p className="line-clamp-3">{news.details}</p>
              <Link href={`news/${news._id}`}>
                <button className="text-yellow-600 cursor-pointer">Read more</button>
              </Link>
              <div className="card-actions justify-end">
                <div className="badge badge-outline">Fashion</div>
                <div className="badge badge-outline">Products</div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <h1 className="font-bold text-2xl text-center border mt-10">
          No News Found
        </h1>
      )}
    </div>
  );
};

export default Main;
