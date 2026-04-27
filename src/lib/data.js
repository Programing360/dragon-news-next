export const allCategory = async () => {
  const data = await fetch(
    "https://openapi.programming-hero.com/api/news/categories",
  );
  const res = await data.json();
  return res.data;
};

export const newsCategoryData = async (categoryId) => {
  const data = await fetch(
    `https://openapi.programming-hero.com/api/news/category/${categoryId}`,
  );
  const res = await data.json();
  return res.data;
};
export async function getNewsDetailsById(news_id) {
  const res = await fetch(
    `https://openapi.programming-hero.com/api/news/${news_id}`,
  );
  const data = await res.json();
  return data.data[0];
}
