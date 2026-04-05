import axios from "axios";
import React, { Component } from "react";
import Main from "./components/MainComponent";
import "./App.css";
import { BrowserRouter } from "react-router-dom";
import MyProvider from "./contexts/MyProvider";


class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      message: "Loading ...",
    };
  }

  componentDidMount() {
    axios.get("/hello").then((res) => {
      const result = res.data;
      this.setState({ message: result.message });
    });
  }

  render() {
    return (
      <MyProvider>
        <BrowserRouter>
          <Main />
        </BrowserRouter>
      </MyProvider>
    );
  }
}

export default App;
