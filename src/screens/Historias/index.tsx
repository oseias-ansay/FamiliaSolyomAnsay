import React from "react";
import { Background, Overlay, Container, Title, Subtitle, Logo } from "./styles";
import { Grade } from "../../components/Grade";
import { Album } from "@components/Album";

const bgImage = require("../../assets/background.jpg");

const ensaiosData = [
  { id: "1", title: "As viagens para Blumenau", imageSource: require("@assets/Ensaios.jpg") },
  { id: "3", title: "Chega de fotos!", imageSource: require("@assets/História/Rafa.jpg") },
  { id: "4", title: "A gotinha!", imageSource: require("@assets/História/Gotinha.jpg") },
  { id: "5", title: "Louise, a fotógrafa experimentalista", imageSource: require("@assets/História/Louise.jpg") },
  { id: "6", title: "O primeiro lugar em Publicidade na Federal", imageSource: require("@assets/História/Lari.jpg") },
  { id: "7", title: "O início de tudo", imageSource: require("@assets/História/Inicio.jpg") },
  { id: "2", title: "Honey, a cachorra que sorria", imageSource: require("@assets/História/Honey.jpg") },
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
      
          <Title>Histórias</Title>
          
          <Album data={ensaiosData} onItemPress={handleItemPress} />
        </Container>
      </Overlay>
    </Background>
  );
}