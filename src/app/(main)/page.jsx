import { redirect } from "next/navigation";

const Home = async () => {

  const id = '01'

  return (
   redirect(`/category/${id}`)
  );
};

export default Home;
