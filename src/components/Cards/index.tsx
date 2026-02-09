import { TouchableOpacityProps, Image } from "react-native";
import { Container, Overlay, Title } from "./styles";

type Props = TouchableOpacityProps & {
  title: string;
  imageSource: any;
}

export function Cards({ title, imageSource, ...rest }: Props) {
  return (
    <Container {...rest}>
      <Image 
        source={imageSource}
        style={{ 
          position: 'absolute',
          width: '100%', 
          height: '100%',
          top: 0,
          left: 0
        }}
        resizeMode="cover"
      />
      <Overlay>
        <Title>{title}</Title>
      </Overlay>
    </Container>
  );
}