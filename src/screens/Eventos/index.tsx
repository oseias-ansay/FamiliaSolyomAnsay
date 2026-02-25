import React from "react";
import { Background, Overlay, Container, Title, Subtitle, Logo } from "./styles";
import { Grade } from "../../components/Grade";
import { Album } from "@components/Album";

const bgImage = require("../../assets/background.jpg");

const ensaiosData = [
  { id: "1", title: "Palavra da Vida, 2014", imageSource: require("@assets/Eventos/PalavradaVida.jpg") },
  { id: "2", title: "Bodas, Américo e Irany", imageSource: require("@assets/Eventos/Bodas.jpg") },
  { id: "3", title: "Natal, Louise e Matheus", imageSource: require("@assets/Eventos/LouKana.jpg") },
  { id: "4", title: "Aniversário Larissa, 2015", imageSource: require("@assets/Eventos/NiverLari.jpg") },

];

export function Eventos() {
   const handleItemPress = (item: { id: string; title: string }) => {
    console.log("Item pressionado:", item);
    // Aqui você pode adicionar navegação ou ação desejada
  };

  return (
    <Background source={bgImage} resizeMode="cover">
      <Overlay>
        <Container>
       
          <Title>Eventos</Title>
          
          <Album data={ensaiosData} onItemPress={handleItemPress} />
        </Container>
      </Overlay>
    </Background>
  );
}