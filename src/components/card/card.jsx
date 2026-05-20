import { Component } from "react";
import "./card.css";

class Card extends Component {
  render() {
    return (
      <div
        className={`card ${this.props.className ? this.props.className : ""}`}
      >
        <img className="card__image" src={this.props.image} alt="product" />
        <div className="card__title">{this.props.title}</div>
        <div className="card__country">{this.props.country}</div>
        <div className="card__price">{this.props.price + "$"}</div>
      </div>
    );
  }
}

export default Card;
