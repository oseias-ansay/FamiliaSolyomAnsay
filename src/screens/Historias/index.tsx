import React from "react";
import { Background, Overlay, Container, Title, Subtitle, Logo } from "./styles";
import { Grade } from "../../components/Grade";
import { Album } from "@components/Album";

const bgImage = require("../../assets/background.jpg");

const ensaiosData = [
  { id: "1", title: "Ensaio de Natal, 2025", imageSource: require("../../assets/background.jpg") },
  { id: "2", title: "Oséias e Giselle em Florianópolis", imageSource: require("../../assets/background.jpg") },
  { id: "3", title: "Larissa e Louise infância", imageSource: require("../../assets/background.jpg") },
  { id: "4", title: "Rafael, cinco anos", imageSource: require("../../assets/background.jpg") },
  { id: "5", title: "Ensaio Casal - João e Clara", imageSource: require("../../assets/background.jpg") },
  { id: "6", title: "Ensaio 15 Anos - Júlia", imageSource: require("../../assets/background.jpg") },
  { id: "7", title: "Ensaio Família - Páscoa 2025" },
  { id: "8", title: "Ensaio Pet - Rex" },
  { id: "9", title: "Ensaio Senior - Formatura" },
  { id: "10", title: "Ensaio Smash the Cake" },
];

export function Historias() {
 const handleItemPress = (item: { id: string; title: string }) => {
    console.log("Item pressionado:", item);
    // Aqui você pode adicionar navegação ou ação desejada
  };

  return (
    <Background source={bgImage} resizeMode="cover">
      <Overlay>
        <Container>
          <Logo>Família Solyom Ansay</Logo>
          <Title>Histórias</Title>
          
          <Album data={ensaiosData} onItemPress={handleItemPress} />
        </Container>
      </Overlay>
    </Background>
  );
}