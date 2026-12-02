
import Auto from "../Auto/Auto";
import Azadeh from "../Azadeh/Azadeh";
import BlackFriday from "../blackFriday/blackFriday";
import Circle from "../Circle/Circle";
import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import HeaderIcons from "../HeaderIcons/HeaderIcons";
import Kerem from "../Kerem/kerem";
import Picture1 from "../picture1/picture";
import Picture2 from "../picture2/Picture2";
import FooterMenu from "../ResFooter/FooterMenu";
import ResHeader from "../ResHeader/ResHeader";
import Shegeft from "../Shegeft/Shegeft";
import TwoPicture1 from "../twoPicture1/twoPicture1";
import BottomNav from "../Dashboard/BottomNav";
const Home = () => {
  return (
    <>
      <Header />
      <HeaderIcons/>
      <ResHeader/>
      <Auto />
      <Circle/>
      <Shegeft/>
      <Picture1/>
      <BlackFriday/>
      <Picture2/>
      <Azadeh/>
      <TwoPicture1/>
      <Kerem/>
      <Footer/>
      <FooterMenu/>
      <BottomNav/>
      
    </>
  );
};

export default Home;
