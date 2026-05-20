import { Component } from "react";
import { Link } from 'react-router-dom';

import "./menu.css";




class Menu extends Component {
  render() {
    const color = this.props.color || "black";
    const decorClass = color === "white" ? "menu__item_decor_white" : "menu__item_decor_black";
    return (
      <ul
        className={`menu ${this.props.className ? this.props.className : ""}
      ${this.props.big ? "title-big" : ""}`}
      >
        <li className={`menu__item menu__item_decor ${decorClass}`} style={{ color: color }}>
          <Link to="/" className="menu__link" href="#">
            Coffee house
          </Link>
        </li>
        <li className="menu__item" style={{ color: color }}>
          <Link to="/our-coffee" className="menu__link" href="#">
            Our coffee
          </Link>
        </li>
        <li className="menu__item" style={{ color: color }}>
          <Link to="/for-your-pleasure" className="menu__link" href="#">
            For your pleasure
          </Link>
        </li>
      </ul>
    );
  }
}

export default Menu;
