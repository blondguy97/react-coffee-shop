import { Component } from "react";
import Footer from "../footer/footer";
import Card from "../card/card";
import HeaderBlock from "../header-block/header-block";
import SearchPanel from "../search-panel/search-panel";

import ourBeansImage from "../../images/our-coffee/about-our-beans-image.jpg";

import headerBlockImage from "../../images/header-block/header-block-image1.jpg";

import "./our-coffee-page.css";
import AboutSection from "../about-section/about-section";

class OurCoffeePage extends Component {
  render() {
    const cards = this.props.coffeeCards.map(function (card) {
      return (
        <Card
          className="goods__card"
          image={card.image}
          title={card.title}
          country={card.country}
          price={card.price}
          key={card.id}
        ></Card>
      );
    });
    return (
      <>
        <HeaderBlock bg={headerBlockImage} title="Our Coffee"></HeaderBlock>

        <AboutSection
          text1="Extremity sweetness difficult behaviour he of. On disposal of as landlord horrible."
          text2="Afraid at highly months do things on at. Situation recommend
                    objection do intention so questions. 
                    As greatly removed calling pleased improve an. Last ask him
                    cold feel 
                    met spot shy want. Children me laughing we prospect answered
                    followed. At it went is song that held help face."
          title="About our beans"
          image={ourBeansImage}
        ></AboutSection>

        <section className="goods">
          <div className="container">
            <div className="goods__interactiv">
              <SearchPanel
                onUpdateSearch={this.props.onUpdateSearch}
              ></SearchPanel>
            </div>
            <div className="goods__cards">{cards}</div>
          </div>
        </section>
        <Footer></Footer>
      </>
    );
  }
}

export default OurCoffeePage;
