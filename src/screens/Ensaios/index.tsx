import React from "react";
import { Background, Overlay, Container, Title, Logo } from "./styles";
import { Album } from "../../components/Album";

const bgImage = require("../../assets/background.jpg");

// Dados de exemplo para o álbum
const ensaiosData = [
  { id: "1", title: "Larissa", imageSource: require("@assets/Ensaios/EnsaiosLarissa.jpg") },
  { id: "2", title: "Louise", imageSource: require("@assets/Ensaios/EnsaiosLouise.jpg") },
  { id: "3", title: "Rafael", imageSource: require("@assets/Ensaios/EnsaiosRafael.jpg") },
  { id: "4", title: "Lari, Lou e Nick", imageSource: require("@assets/Ensaios/LariLouNi.jpg") },
  { id: "5", title: "Lari, Lou e amigos", imageSource: require("@assets/Ensaios/LariLouamigos.jpg") },
 
];

export function Ensaios() {
  const handleItemPress = (item: { id: string; title: string }) => {
    console.log("Item pressionado:", item);
    // Aqui você pode adicionar navegação ou ação desejada
  };

  return (
    <Background source={bgImage} resizeMode="cover">
      <Overlay>
        <Container>
          <Logo>Ensaios</Logo>
         
          
          <Album data={ensaiosData} onItemPress={handleItemPress} />
        </Container>
      </Overlay>
    </Background>
  );
}