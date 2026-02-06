import styled from 'styled-components/native';

export const Card = styled.TouchableOpacity`
  width: 350px;
  height: 120px;
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  elevation: 3;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.25;
  shadow-radius: 3.84px;
  margin-bottom: 10px;
  flex-direction: row;
  align-self: center;
`;

export const CardImage = styled.Image`
  width: 115px;
  height: 115px;
  margin: 3px;
  border-radius: 5px;
`;

export const CardContent = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 10px;
`;

export const CardTitle = styled.Text`
  font-size: 16px;
  font-weight: 600;
  text-align: center;
  color: #333;
`;