import { Component } from "react";
import "./header-block.css";
import Menu from "../menu/menu";
import Title from "../title/title";


class HeaderBlock extends Component {
  render() {
    return (
      <div style={{backgroundImage: `url(${this.props.bg})`}} className="header-block">
        <div className="big-container">
          <Menu color='white' className="header-block__menu"></Menu>
          <Title className="header-block__title">{this.props.title}</Title>
        </div>
      </div>
    );
  }
}

export default HeaderBlock;