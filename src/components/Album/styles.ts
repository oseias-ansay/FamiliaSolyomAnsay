import styled from "styled-components/native";
import { FlatList, FlatListProps } from "react-native";

type AlbumItem = {
  id: string;
  title: string;
};

export const Container = styled(FlatList as new () => FlatList<AlbumItem>)`
  flex: 1;
  width: 100%;
 margin-left: -8px;
` as unknown as typeof FlatList;