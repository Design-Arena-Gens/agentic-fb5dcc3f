import { menuCategories } from "../src/menu";
import HomeClient from "../components/HomeClient";

const Home = () => {
  return <HomeClient categories={menuCategories} />;
};

export default Home;
