import { StatusBar } from "expo-status-bar";
import {
  Button,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import firebase from "../Config"; 
const auth = firebase.auth();
 
export default function Auth(props) {
  var email, password;
 
  return (
  <ImageBackground
    source={require("C:\\Users\\nesri\\ReactProjects\\ZarroukNesrineWhatsApp\\assets\\android-icon-background.png")}
    style={styles.container}
    blurRadius={3}
  >
    <View style={styles.overlay}>
      <Text style={styles.title}>WhatsApp Clone</Text>
      <Text style={styles.subtitle}>Connect with your friends</Text>

      <TextInput
        onChangeText={(txt) => {
          email = txt;
        }}
        style={styles.input}
        placeholderTextColor={"#ccc"}
        placeholder="Email"
        keyboardType="email-address"
      />

      <TextInput
        onChangeText={(txt) => {
          password = txt;
        }}
        style={styles.input}
        placeholderTextColor={"#ccc"}
        placeholder="Password"
        secureTextEntry={true}
      />

      <View style={styles.button}>
        <Button
          title="Login"
          color="#25D366"
          onPress={() => {
            auth
              .signInWithEmailAndPassword(email, password)
              .then(() => {
                props.navigation.navigate("Home");
              })
              .catch((error) => {
                alert(error);
              });
          }}
        />
      </View>

      <Text
        onPress={() => {
          props.navigation.navigate("Register");
        }}
        style={styles.create}
      >
        Create new account
      </Text>
    </View>

    <StatusBar style="light" />
  </ImageBackground>
);
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  overlay: {
    width: "90%",
    backgroundColor: "rgba(0,0,0,0.65)",
    padding: 25,
    borderRadius: 25,
    alignItems: "center",
  },

  title: {
    color: "#25D366",
    fontSize: 38,
    fontWeight: "bold",
    marginBottom: 10,
  },

  subtitle: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 25,
  },

  input: {
    width: "100%",
    height: 55,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 15,
    paddingHorizontal: 15,
    color: "#fff",
    marginBottom: 15,
    fontSize: 16,
  },

  button: {
    width: "100%",
    borderRadius: 15,
    overflow: "hidden",
    marginTop: 10,
  },

  create: {
    color: "#25D366",
    marginTop: 20,
    fontWeight: "bold",
    fontSize: 15,
  },
});