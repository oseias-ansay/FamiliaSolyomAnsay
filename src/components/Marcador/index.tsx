import { Container, ImageContainer, Image, TextContainer, Title } from "./styles";
import { TouchableOpacityProps, ImageSourcePropType } from 'react-native';

type Props = TouchableOpacityProps & {
   title: string;
   imageSource: ImageSourcePropType;
};

export function Marcador({ title, imageSource, ...rest }: Props) {
    return (
        <Container activeOpacity={0.8} {...rest} >
          <ImageContainer>
            <Image source={imageSource} resizeMode="cover" />
          </ImageContainer>
          
          <TextContainer>
            <Title>{title}</Title>
          </TextContainer>
        </Container>
    );
}