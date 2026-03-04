import { View, Text, Button } from "react-native";
import { router } from "expo-router";
import { styles } from "../styles/AppStyles";

export default function Home() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Home Page</Text>

      <Button
        title="Go to User List Page"
        onPress={() => router.push("/userlist")}
      />

    </View>
  );
}