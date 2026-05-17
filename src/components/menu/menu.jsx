import { Component } from "react";
import "./menu.css";

class Menu extends Component {
  render() {
    return (
      <ul className={`menu ${this.props.className ? this.props.className : ""}
      ${this.props.big ? 'title-big' : ""}`}>
        <li className="menu__item menu__item_decor">
          <a className="menu__link" href="#">Coffee house</a>
        </li>
        <li className="menu__item">
          <a className="menu__link" href="#">Our coffee</a>
        </li>
        <li className="menu__item">
          <a className="menu__link" href="#">For your pleasure</a>
        </li>
      </ul>
    );
  }
}

export default Menu;