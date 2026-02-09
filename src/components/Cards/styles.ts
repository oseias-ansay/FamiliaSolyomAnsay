import styled from 'styled-components/native';
import { TouchableOpacity } from 'react-native';

export const Container = styled(TouchableOpacity)`
    height: 200px;
    width: 150px;
    margin-right: 16px;
    border-radius: 8px;
    overflow: hidden;
    background-color: #ccc; /* ✅ Adicione isso para ver se o card aparece */
`;

export const Overlay = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.4);
  padding: 16px;
`;

export const Title = styled.Text`
  color: #FFFFFF; /* ✅ Use cor fixa para testar */
  font-size: 18px;
  font-weight: bold;
  text-align: center;
`;