import "./App.css";
import styled from "styled-components";
import { Component } from "react";
import Backdrop from "./Components/Backdrop/Backdrop";

const AppBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
`;
const AppTitle = styled.h1`
  color: red;
  font-size: 36px;
  margin-bottom: 10px;
  text-align: center;
`;
const AppBtn = styled.button`
  background-color: red;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 20px;
  font-size: 18px;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.26);
  transition: background-color 0.3s ease;

  &:hover {
    background-color: darkred;
  }
`;

class App extends Component {
  state = {
    isVisible: false,
  };
  componentDidMount() {
    document.addEventListener("keydown", this.handleKeyDown);
  }
  componentWillUnmount() {
    document.removeEventListener("keydown", this.handleKeyDown);
  }
  handleKeyDown = (event) => {
    if (event.key === "Escape" && this.state.isVisible) {
      this.CloseModal();
    }
  };
  OpenModal = () => {
    this.setState({ isVisible: true });
  };
  CloseModal = () => {
    this.setState({ isVisible: false });
  };
  render() {
    console.log(this.state.isVisible);
    return (
      <AppBox>
        <AppTitle>Акція!</AppTitle>
        <AppBtn onClick={this.OpenModal}>Взяти участь</AppBtn>
        <Backdrop isVisible={this.state.isVisible} onClose={this.CloseModal} />
      </AppBox>
    );
  }
}

export default App;
