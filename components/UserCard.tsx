import React from 'react';
import { Card, Avatar } from 'react-native-paper';
import { styles } from '../styles/AppStyles';

type Props = {
  name: string;
  email: string;
  photo_url: string;
};

export default function UserCard({ name, email, photo_url }: Props) {
  return (
    <Card style={styles.card} mode="elevated">
      <Card.Title
        title={name}
        subtitle={email}
        left={() => (
          <Avatar.Image
            size={50}
            source={{ uri: photo_url }}
          />
        )}
      />
    </Card>
  );
}