import { Container,Title} from "./styles";
import { TouchableOpacityProps } from 'react-native';

type Props = TouchableOpacityProps & {
   title: string;
};

export function Cards({ title, ...rest }: Props) {
    return (
        <Container activeOpacity={0.8} {...rest} >
          <Title>{title}</Title>
        </Container>
    );
}