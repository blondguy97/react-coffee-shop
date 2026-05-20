import { Component } from "react";
import "./footer.css";
import Menu from "../menu/menu";
import BeansDecor from "../beans-decor/beans-decor";

class Footer extends Component {
  render() {
    return (
      <footer className="footer">
        <div className="container">
          <Menu className="footer__menu"></Menu>
          <BeansDecor className="footer__decor"></BeansDecor>
        </div>
      </footer>
    );
  }
}

export default Footer;
