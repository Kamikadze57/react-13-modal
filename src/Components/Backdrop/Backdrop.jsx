import styled from "styled-components";
import { Component } from "react";
import Modal from "../Modal/Modal";

const BackdropDiv = styled.div`
  position: fixed;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1;
`;

class Backdrop extends Component {
  render() {
    const { isVisible, onClose } = this.props;
    if (isVisible) {
      return (
        <BackdropDiv onClick={onClose}>
          <div onClick={(e) => e.stopPropagation()}>
            <Modal onClose={onClose} />
          </div>
        </BackdropDiv>
      );
    }
  }
}
export default Backdrop;
