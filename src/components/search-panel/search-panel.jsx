import { Component } from "react";
import "./search-panel.css";

class SearchPanel extends Component {
  constructor(props) {
    super(props);
    this.state = {
      term: "",
    };
  }

  onUpdSearch = (event) => {
    const termValue = event.target.value;
    this.setState(function() {
      return {
        term: termValue
      }
    })
    
    this.props.onUpdateSearch(termValue)
  }

  render() {
    return (
      <div className="search-panel">
        <div className="search-panel__text">Looking for</div>
        <input
          value={this.state.term}
          placeholder="start typing here..."
          className="search-panel__input"
          type="text"
          onInput={this.onUpdSearch}
        />
      </div>
    );
  }
}

export default SearchPanel;
