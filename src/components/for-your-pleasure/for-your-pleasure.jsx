import { Component } from "react";
import Footer from "../footer/footer";
import HeaderBlock from "../header-block/header-block";
import forPleasureImage from "../../images/for-pleasure/for-pleasure.jpg";
import headerBlockImage from "../../images/header-block/header-block-image2.jpg";

import "./for-your-pleasure.css";
import AboutSection from "../about-section/about-section";

class ForYourPleasure extends Component {
  render() {

    return (
      <>
        <HeaderBlock bg={headerBlockImage} title="For your pleasure"></HeaderBlock>

        <AboutSection
          text1="Extremity sweetness difficult behaviour he of. On disposal of as landlord horrible."
          text2="Afraid at highly months do things on at. Situation recommend objection do intention
so questions. As greatly removed calling pleased improve an. Last ask him cold feel
met spot shy want. Children me laughing we prospect answered followed. At it went
is song that held help face."
          title="About our goods"
          image={forPleasureImage}
        ></AboutSection>

    
        <Footer></Footer>
      </>
    );
  }
}

export default ForYourPleasure;
