import BestSeller from "../../components/best-seller/BestSeller";
import BottomBanner from "../../components/bottom-banner/BottomBanner";
import Categories from "../../components/categories/Categories";
import MainBanner from "../../components/main-banner/MainBanner";
import NewsLetter from "../../components/newsletter/NewsLetter";

const Home = () => {
  return (
    <div className="mt-10">
      <MainBanner />
      <Categories />
      <BestSeller />
      <BottomBanner />
      <NewsLetter />
   
    </div>
  );
};

export default Home;
