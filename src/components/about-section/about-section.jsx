import { Component } from "react";

import Title from "../title/title";
import BeansDecor from "../beans-decor/beans-decor";

import "./about-section.css";


class AboutSection extends Component {
  render() {
    return (
          <section className={`about-section ${this.props.className}`}>
          <div className="container">
            <div className="about-section__wrapper">
              <img
                className="about-section__image"
                src={this.props.image}
                alt="beans-image"
              />
              <div className="about-section__text">
                <Title className="about-section__title">
                  {this.props.title}
                </Title>
                <BeansDecor className="about-section__decor"></BeansDecor>
                <div className="about-section__descr">
                  <div className="about-section__text">
                    {this.props.text1}
                  </div>
                  <div className="about-section__text">
                 {this.props.text2}
                  </div>
                </div>
              </div>
            </div>
            <div className="about-section__divider"></div>
          </div>
        </section>
    );
  }
}

export default AboutSection;