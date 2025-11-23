import styled from "styled-components";
import { Component } from "react";

const ModalBox = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: bisque;
  border-radius: 8px;
  padding: 20px 30px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.26);
  z-index: 2;
`;
const ModalTitle = styled.h2`
  color: #212121;
  font-size: 24px;
  margin-bottom: 20px;
  text-align: center;
`;
const ModalCloseBtn = styled.button`
  position: absolute;
  top: 5px;
  right: 5px;
  background: darkgray;
  border: 1px solid #757575;
  border-radius: 50%;
  font-size: 18px;
  cursor: pointer;
  padding: 0 6px;
  transition: background 0.3s ease;

  &:hover {
    background: gray;
  }
`;
const ModalTimeBox = styled.div`
  display: flex;
  justify-content: center;
  gap: 1px;
  background-color: #ffffff;
  border-radius: 8px;
  padding: 10px;
  align-items: center;
  margin-bottom: 20px;
`;
const ModalTimeText = styled.p`
  font-size: 32px;
  font-weight: bold;
  color: red;
`;
const ModalTimeSpacer = styled.span`
  font-size: 28px;
  font-weight: bold;
  color: #212121;
  margin: 0 2px;
`;

class Modal extends Component {
  state = {
    totalSeconds: 147599,
  };

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prev) => {
        if (prev.totalSeconds > 0) {
          return { totalSeconds: prev.totalSeconds - 1 };
        }
        return prev;
      });
    }, 1000);
  }
  componentDidUpdate() {
    if (this.state.totalSeconds === 0) {
      clearInterval(this.timer);
      console.log("Кінець акції!");
    }
  }
  componentWillUnmount() {
    clearInterval(this.timer);
  }
  calculateTime = () => {
    let seconds = this.state.totalSeconds;

    const days = Math.floor(seconds / (3600 * 24));
    seconds -= days * 3600 * 24;

    const hours = Math.floor(seconds / 3600);
    seconds -= hours * 3600;

    const minutes = Math.floor(seconds / 60);
    seconds -= minutes * 60;

    // Додаємо нулі на початку (01, 05, 12, ...) для кращого відображення
    const pad = (num) => String(num).padStart(2, "0");
    return {
      days: pad(days),
      hours: pad(hours),
      minutes: pad(minutes),
      seconds: pad(seconds),
    };
  };
  render() {
    const { days, hours, minutes, seconds } = this.calculateTime();
    const { onClose } = this.props;
    return (
      <ModalBox>
        <ModalTitle>До кінця акції</ModalTitle>
        <ModalCloseBtn onClick={onClose}>x</ModalCloseBtn>
        <ModalTimeBox>
          <ModalTimeText>{days}</ModalTimeText>
          <ModalTimeSpacer>:</ModalTimeSpacer>
          <ModalTimeText>{hours}</ModalTimeText>
          <ModalTimeSpacer>:</ModalTimeSpacer>
          <ModalTimeText>{minutes}</ModalTimeText>
          <ModalTimeSpacer>:</ModalTimeSpacer>
          <ModalTimeText>{seconds}</ModalTimeText>
        </ModalTimeBox>
      </ModalBox>
    );
  }
}
export default Modal;
