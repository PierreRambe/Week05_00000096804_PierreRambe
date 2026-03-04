import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    marginTop: 40
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    padding: 15,
    marginBottom: 15,
    borderRadius: 10
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15
  },

  name: {
    fontSize: 18,
    fontWeight: "bold"
  },

  email: {
    fontSize: 14,
    color: "gray"
  },

  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    alignSelf: "center",
    marginBottom: 20
  },

  profileName: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center"
  },

  profileEmail: {
    fontSize: 16,
    textAlign: "center",
    color: "gray"
  }

});