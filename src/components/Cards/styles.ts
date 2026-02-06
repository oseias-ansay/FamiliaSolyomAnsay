import styled from 'styled-components/native';
import { TouchableOpacity } from 'react-native';

export const Container = styled(TouchableOpacity)`

    height:300px;
    width:300px;
    margin-right:16px;
    background-color:${({ theme }) =>theme.COLORS.BRANCO };
    align-items: center;
    justify-content: center; 
    border-radius:8px; 
`;
export const Title = styled.Text`
  font-size: ${({ theme }) => theme.FONT_SIZE.LG}px;
  font-family: ${({ theme }) => theme.FONT_FAMILY.REGULAR};
  color: ${({ theme }) => theme.COLORS.BRANCO};
`;
