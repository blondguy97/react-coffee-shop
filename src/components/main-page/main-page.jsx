import { Component } from "react";
import "./main-page.css";
import Menu from "../menu/menu";
import Title from "../title/title";
import BeansDecor from "../beans-decor/beans-decor";

class MainPage extends Component {
  render() {
    return (
      <>
        <section className="top-section">
          <div className="big-container">
            <Menu className="top-section__menu"></Menu>
            <div className="top-section__wrapper">
              <Title className="top-section__title" big>
                Everything You Love About Coffee
              </Title>
              <BeansDecor
                color="white"
                className="top-section__decor"
              ></BeansDecor>
              <div className="top-section__descr">
                <div className="top-section__text">
                  We makes every day full of energy and taste
                </div>
                <div className="top-section__text">Want to try our beans?</div>
                <a className="top-section__btn" href="#">
                  More
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="about-us">
          <div className="container">
            <Title className="about-us__title">About Us</Title>
            <BeansDecor className="about-us__decor"></BeansDecor>

            <div className="about-us__descr">
              <div className="about-us__text">
                Extremity sweetness difficult behaviour he of. On disposal of as
                landlord horrible. Afraid at highly months do things on at.
                Situation recommend objection do intention so questions. As
                greatly removed calling pleased improve an. Last ask him cold
                feel met spot shy want. Children me laughing we prospect
                answered followed. At it went is song that held help face.
              </div>
              <div className="about-us__text">
                Now residence dashwoods she excellent you. Shade being under his
                bed her, Much read on as draw. Blessing for ignorant exercise
                any yourself unpacked. Pleasant horrible but confined day end
                marriage. Eagerness furniture set preserved far recommend. Did
                even but nor are most gave hope. Secure active living depend son
                repair day ladies now.
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }
}

export default MainPage;
