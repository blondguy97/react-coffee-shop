import { Component } from "react";
import MainPage from "../src/components/main-page/main-page";
import OurCoffeePage from "../src/components/our-coffee-page/our-coffee-page";
import coffeeCardImage1 from "../src/images/coffee-card-image-1.png";
import coffeeCardImage2 from "../src/images/coffee-card-image-2.jpg";
import coffeeCardImage3 from "../src/images/coffee-card-image-3.jpg";

import { Routes, Route } from "react-router-dom";

import nextId from "react-id-generator";
import ForYourPleasure from "./components/for-your-pleasure/for-your-pleasure";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      coffeeCards: [
        {
          image: coffeeCardImage3,
          title: "Brazilian Santos Coffee 20 kg",
          country: "Brazil",
          price: 14,
          id: nextId(),
        },
        {
          image: coffeeCardImage1,
          title: "Kenyan AA Coffee 2 kg",
          country: "Kenya",
          price: 11,
          id: nextId(),
        },
        {
          image: coffeeCardImage1,
          title: "Colombian Supremo Coffee 1 kg",
          country: "Colombia",
          price: 10,
          id: nextId(),
        },
        {
          image: coffeeCardImage1,
          title: "Ethiopian Yirgacheffe 4 kg",
          country: "Ethiopia",
          price: 9.99,
          id: nextId(),
        },
        {
          image: coffeeCardImage2,
          title: "Guatemala Antigua Coffee 1 kg",
          country: "Guatemala",
          price: 12.99,
          id: nextId(),
        },
        {
          image: coffeeCardImage3,
          title: "Costa Rica Tarrazu Coffee 6 kg",
          country: "Costa Rica",
          price: 8.99,
          id: nextId(),
        },
      ],
      term: "",
    };
  }

  searchCoffee = (items, term) => {
    if (term.length === "") {
      return items;
    }

    return items.filter(function (item) {
      return item.title.toLowerCase().includes(term.toLowerCase());
    });
  };

  onUpdateSearch = (someTerm) => {
    this.setState(function () {
      return {
        term: someTerm,
      };
    });
  };

  render() {
    const visibleData = this.searchCoffee(
      this.state.coffeeCards,
      this.state.term,
    );

    return (
      <Routes>
        <Route path="/" element={<MainPage coffeeCards={visibleData} />} />
        <Route
          path="/our-coffee"
          element={
            <OurCoffeePage
              onUpdateSearch={this.onUpdateSearch}
              coffeeCards={visibleData}
            />
          }
        />
        <Route path="/for-your-pleasure" element={<ForYourPleasure />} />
      </Routes>
    );
  }
}

export default App;
