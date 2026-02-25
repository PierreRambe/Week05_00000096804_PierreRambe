import React, { useState } from "react";
import { View, FlatList } from "react-native";
import {
  Text,
  Card,
  Avatar,
  FAB,
  Snackbar,
  Searchbar,
  Appbar,
} from "react-native-paper";
import data from "../../data.json";
import { styles } from "../../styles/AppStyles";

export default function HomeScreen() {
  const [visible, setVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={{ flex: 1 }}>
      
      {/* Header Modern */}
      <Appbar.Header>
        <Appbar.Content title="User Directory" />
      </Appbar.Header>

      <View style={styles.container}>
        
        {/* Search Bar */}
        <Searchbar
          placeholder="Search user..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={{ marginBottom: 15 }}
        />

        {/* List User */}
        <FlatList
          data={filteredData}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <Card style={styles.card} mode="elevated">
              <Card.Title
                title={item.name}
                subtitle={item.email}
                left={() => (
                  <Avatar.Image
                    size={50}
                    source={{ uri: item.photo_url }}
                  />
                )}
              />
            </Card>
          )}
        />

        {/* Floating Button */}
        <FAB
          icon="plus"
          style={{
            position: "absolute",
            right: 20,
            bottom: 20,
          }}
          onPress={() => setVisible(true)}
        />

        {/* Snackbar Notification */}
        <Snackbar
          visible={visible}
          onDismiss={() => setVisible(false)}
          duration={2000}
        >
          FAB Pressed!
        </Snackbar>
      </View>
    </View>
  );
}