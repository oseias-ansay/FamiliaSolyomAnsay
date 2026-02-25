import React from "react";
import { Background, Overlay, Container, Title, Logo } from "./styles";
import { Album } from "../../components/Album";

const bgImage = require("../../assets/background.jpg");

// Dados de exemplo para o álbum
const ensaiosData = [
  { id: "1", title: "Florianópolis, 2006", imageSource: require("@assets/Viagens/FotoFloripa2006.jpg")  },
  { id: "2", title: "Caiobá, 2006", imageSource: require("@assets/Viagens/FotoCaioba2006.jpg") },
 
];

export function Viagens() {
  const handleItemPress = (item: { id: string; title: string }) => {
    console.log("Item pressionado:", item);
    // Aqui você pode adicionar navegação ou ação desejada
  };

  return (
    <Background source={bgImage} resizeMode="cover">
      <Overlay>
        <Container>
          <Logo>Família Solyom Ansay</Logo>
          <Title>Viagens</Title>
          
          <Album data={ensaiosData} onItemPress={handleItemPress} />
        </Container>
      </Overlay>
    </Background>
  );
}