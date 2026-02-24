import React from "react";
import { Background, Overlay, Container, Title, Subtitle, Logo, Space } from "./styles";
import { Grade } from "../../components/Grade";
import { Cards } from "../../components/Cards";

const bgImage = require("../../assets/FotoHome.jpg");

export function Home() {
  return (
    <Background source={bgImage} resizeMode="cover">
      <Overlay>

        <Container> 
        <Space />
        
        <Grade />
     
  
        </Container>

        </Overlay>
    </Background>
  );
}