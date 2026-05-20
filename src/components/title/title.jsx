import { Component } from "react";
import "./title.css";


class Title extends Component {
  render() {
    return (
      <h2 style={this.props.style} className={`title ${this.props.className ? this.props.className : ""}
      ${this.props.big ? 'title-big' : ""}`}>
        {this.props.children}
      </h2>
    );
  }
}

export default Title;