import { View, Text, Image, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import data from "../data.json";
import { styles } from "../styles/AppStyles";

export default function UserList() {

  return (
    <View style={styles.container}>

      <Text style={styles.title}>User List</Text>

      {data.map((user: any, index: number) => (

        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() =>
            router.push({
              pathname: "/profile",
              params: {
                name: user.name,
                email: user.email,
                photo: user.photo_url
              }
            })
          }
        >

          <Image
            source={{ uri: user.photo_url }}
            style={styles.avatar}
          />

          <View>

            <Text style={styles.name}>
              {user.name}
            </Text>

            <Text style={styles.email}>
              {user.email}
            </Text>

          </View>

        </TouchableOpacity>

      ))}

    </View>
  );
}