import { View, Text, Image } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { styles } from "../styles/AppStyles";

export default function Profile() {

  const { name, email, photo } = useLocalSearchParams();

  return (
    <View style={styles.container}>

      <Image
        source={{ uri: "https://randomuser.me/api/portraits/men/1.jpg" }}
        style={styles.profileImage}
      />

      <Text style={styles.profileName}>
        {name}
      </Text>

      <Text style={styles.profileEmail}>
        {email}
      </Text>

    </View>
  );
}