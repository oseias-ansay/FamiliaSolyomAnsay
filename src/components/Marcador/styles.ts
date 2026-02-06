import styled from "styled-components/native";
import { TouchableOpacity } from "react-native";

export const Container = styled(TouchableOpacity)`
  width: 350px;
  height: 180px;
  background-color: ${({ theme }) => theme.COLORS.BRANCO};
  border-radius: 10px;
  flex-direction: row;
  align-items: center;
  margin-bottom: 15px;
  margin-left: 5px;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.25;
  shadow-radius: 3.84px;
  elevation: 5;
  padding: 5px;
`;

export const ImageContainer = styled.View`
  width: 150px;
  height: 150px;
  margin: 5px;
`;

export const Image = styled.Image`
  width: 100%;
  height: 100%;
  border-radius: 8px;
`;

export const TextContainer = styled.View`
  flex: 1;
  height: 170px;
  justify-content: center;
  padding-left: 10px;
  padding-right: 10px;
`;

export const Title = styled.Text`
  color: ${({ theme }) => theme.COLORS.BACKGROUND};
  font-size: ${({ theme }) => theme.FONT_SIZE.MD}px;
  font-family: ${({ theme }) => theme.FONT_FAMILY.BOLD};
  text-align: left;
`;