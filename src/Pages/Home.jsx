import Hero from "../Components/Layout/Home/Hero/Hero";
import Works from "../Components/Layout/Home/Work/Works";
import Services from "../Components/Layout/Home/Services/Services.jsx";
import Sponsore from "../Components/Layout/Home/Teams/Sponsore.jsx";
import TrackingGuide from "../Components/Layout/Home/Traking/TrackingGuide.jsx";
import Merchant from "../Components/Layout/Home/Merchant/Merchant.jsx";
import Review from "../Components/Layout/Home/Reviews/Review.jsx";
import Faq from "../Components/Layout/Home/Faq/Faq.jsx";

const Home = () => {
      return (
            <>
                  <Hero />
                  <Works />
                  <Services />
                  <Sponsore />
                  <TrackingGuide />
                  <Merchant />
                  <Review />
                  <Faq />
            </>
      );
};

export default Home;
