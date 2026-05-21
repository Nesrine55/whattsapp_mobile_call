import React from "react";
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Chat(props) {
  const user = props.route.params;

  return (
    <ImageBackground
      source={require("../../assets/whatsapp-mode-sombre.jpg")}
      style={styles.container}
    >
      <View style={styles.header}>
        <Image
          source={require("../../assets/3917711.png")}
          style={styles.avatar}
        />

        <View>
          <Text style={styles.name}>{user.Nom}</Text>
          <Text style={styles.status}>Online</Text>
        </View>
      </View>

      <ScrollView style={styles.messages}>
        <View style={styles.receiver}>
          <Text style={styles.messageText}>
            Hello 👋
          </Text>
        </View>

        <View style={styles.sender}>
          <Text style={styles.messageText}>
            Hi, how are you?
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottom}>
        <TextInput
          placeholder="Type a message..."
          placeholderTextColor="#aaa"
          style={styles.input}
        />

        <TouchableOpacity style={styles.send}>
          <Text style={{ color: "#fff", fontWeight: "bold" }}>
            Send
          </Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#1f1f1f",
    marginTop: 40,
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 50,
    marginRight: 12,
  },

  name: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  status: {
    color: "#25D366",
  },

  messages: {
    flex: 1,
    padding: 15,
  },

  sender: {
    alignSelf: "flex-end",
    backgroundColor: "#25D366",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    maxWidth: "75%",
  },

  receiver: {
    alignSelf: "flex-start",
    backgroundColor: "#333",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    maxWidth: "75%",
  },

  messageText: {
    color: "#fff",
    fontSize: 15,
  },

  bottom: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "#1f1f1f",
    alignItems: "center",
  },

  input: {
    flex: 1,
    backgroundColor: "#333",
    borderRadius: 30,
    paddingHorizontal: 15,
    color: "#fff",
    height: 50,
  },

  send: {
    marginLeft: 10,
    backgroundColor: "#25D366",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 30,
  },
});