import React from "react";
import { Background, Overlay, Container, Title, Subtitle, Logo, Space } from "./styles";
import { Grade } from "../../components/Grade";
import { Cards } from "../../components/Cards";

const bgImage = require("../../assets/background.jpg");

export function Home() {
  return (
    <Background source={bgImage} resizeMode="cover">
      <Overlay>

        <Container> 
    
        <Logo>Book Família</Logo>
        <Title>Família Solyom Ansay</Title>
        <Grade />
     
  
        </Container>

        </Overlay>
    </Background>
  );
}