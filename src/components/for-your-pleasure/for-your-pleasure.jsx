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
        <HeaderBlock
          bg={headerBlockImage}
          title="For your pleasure"
        ></HeaderBlock>

        <AboutSection
          text1="We believe that good quality speaks for itself. Even when life gets complicated, we make sure our products bring simplicity and joy. We listen to your needs and always strive to improve."
          text2="No matter the situation, you can count on us. Our team is dedicated to offering goods that combine comfort, reliability, and a touch of warmth. Every item is made with care — because you deserve the best.

"
          title="About our goods"
          image={forPleasureImage}
        ></AboutSection>

        <Footer></Footer>
      </>
    );
  }
}

export default ForYourPleasure;
