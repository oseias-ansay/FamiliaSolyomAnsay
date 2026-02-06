import React from "react";
import { FlatList, ListRenderItemInfo, ImageSourcePropType } from "react-native";
import { Marcador } from "@components/Marcador";
import { Container } from "./styles";

type AlbumItem = {
  id: string;
  title: string;
  imageSource: ImageSourcePropType;
};

type Props = {
  data: AlbumItem[];
  onItemPress?: (item: AlbumItem) => void;
};

export function Album({ data, onItemPress }: Props) {
  const renderItem = ({ item }: ListRenderItemInfo<AlbumItem>) => (
    <Marcador 
      title={item.title}
      imageSource={item.imageSource}
      onPress={() => onItemPress?.(item)}
    />
  );

  return (
    <Container
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 20 }}
    />
  );
}