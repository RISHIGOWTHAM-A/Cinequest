import HeroBanner from "../components/herobanner";
import Navbar from "../components/navbar";
import TrendingMovies from "../components/moviescard";
import TrendingMovies2 from "../components/moviescard2";
import TrendingMovies3 from "../components/moviescard3";
import ReasonsToJoin from "../components/reasontojoin";
import Questions from "../components/questions";
import GetStartedEmail from "../components/getstarted";
import Footer from "../components/footer";

const HomePage = () => {
  return (
    <div className="bg-black text-white flex flex-col">
      {/* Navbar */}
      <Navbar />
      {/* Hero Section */}
      <HeroBanner />

      {/* Trending Movies */}
      <div className="md:mt-7  md:ml-16 md:px-6 lg:mt-7 lg:ml-16 lg:px-6 xl:mt-7  xl:ml-16 xl:px-6">
        <TrendingMovies />
      </div>
      <div className="md:mt-7 md:mb-10 md:ml-16 md:px-6 lg:mt-7 lg:mb-10 lg:ml-16 lg:px-6 xl:mb-10 xl:ml-16">
        <TrendingMovies2 />
      </div>
      <div className="md:mt-7 md:mb-10 md:ml-16 md:px-6 lg:mt-7 lg:mb-10 lg:ml-16 lg:px-6 xl:mb-10 xl:ml-16">
        <TrendingMovies3 />
      </div>
      <div className="md:mt-7 md:mb-10 md:ml-16 md:px-6 lg:mt-7 lg:mb-10 lg:ml-16 lg:px-6 xl:mb-10 xl:ml-16">
        <ReasonsToJoin />
      </div>
      <div className="md:mt-7 md:mb-10 md:ml-16 md:px-6 lg:mt-7 lg:mb-10 lg:ml-16 lg:px-6 xl:mb-10 xl:ml-16">
        <Questions />
      </div>
      <div className="md:mt-7 md:mb-10 md:ml-16 md:px-6 lg:mt-7 lg:mb-10 lg:ml-16 lg:px-6 xl:mb-10 xl:ml-16">
        <GetStartedEmail />
      </div>
      <div className="md:mt-7 md:mb-10 md:ml-16 md:px-6 lg:mt-7 lg:mb-10 lg:ml-16 lg:px-6 xl:mb-10 xl:ml-16">
        <Footer />
      </div>
      
    </div>
  );
};

export default HomePage;
