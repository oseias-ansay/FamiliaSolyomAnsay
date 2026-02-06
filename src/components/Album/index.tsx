import React from 'react';
import { ScrollView } from 'react-native';
import { Card, CardImage, CardContent, CardTitle } from './styles';

type AlbumItem = {
  id: string;
  title: string;
  imageSource?: any;
};

type AlbumProps = {
  data: AlbumItem[];
  onItemPress: (item: AlbumItem) => void;
};

export function Album({ data, onItemPress }: AlbumProps) {
  return (
    <ScrollView 
      style={{ flex: 1, width: '100%' }}
      contentContainerStyle={{ padding: 10 }}
      showsVerticalScrollIndicator={false}
    >
      {data.map((item) => (
        <Card key={item.id} onPress={() => onItemPress(item)}>
          {item.imageSource && (
            <CardImage source={item.imageSource} resizeMode="cover" />
          )}
          <CardContent>
            <CardTitle>{item.title}</CardTitle>
          </CardContent>
        </Card>
      ))}
    </ScrollView>
  );
}