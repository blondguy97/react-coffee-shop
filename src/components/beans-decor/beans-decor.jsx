import { Component } from "react";
import "./beans-decor.css";

import blackBeansImage from "../../images/icons/coffee-beans.svg";
import whiteBeansImage from "../../images/icons/coffee-beans_white.svg";

class BeansDecor extends Component {
  render() {
    const color = this.props.color || "black";
    const beansImg = color === "white" ? whiteBeansImage : blackBeansImage;

    return (
      <div className={`beans-decor ${this.props.className ? this.props.className : ""}`} >
        <div
          className="beans-decor__line"
          style={{ backgroundColor: color }}
        ></div>
        <img src={beansImg} alt="beans-decor" />
        <div
          className="beans-decor__line"
          style={{ backgroundColor: color }}
        ></div>
      </div>
    );

  }
}

export default BeansDecor;

 