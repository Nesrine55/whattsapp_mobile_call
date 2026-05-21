import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import firebase from "../../Config";

const database = firebase.database();
const ref_all_accounts = database.ref("ALLAccounts");

export default function MyAccount(props) {
  const [Nom, setNom] = useState("");
  const [Pseudo, setPseudo] = useState("");
  const [Email, setEmail] = useState("");
  const [Numero, setNumero] = useState("");

  return (
    <ImageBackground
      source={require("../../assets/whatsapp-mode-sombre.jpg")}
      style={styles.container}
      blurRadius={2}
    >
      <StatusBar style="light" />

      <View style={styles.overlay}>
        <Text style={styles.title}>My Account</Text>

        <Image
          source={require("../../assets/3917711.png")}
          style={styles.avatar}
        />

        <TextInput
          value={Nom}
          onChangeText={(text) => {
            setNom(text);
          }}
          placeholder="Full Name"
          placeholderTextColor="#bbb"
          style={styles.input}
        />

        <TextInput
          value={Pseudo}
          onChangeText={(text) => {
            setPseudo(text);
          }}
          placeholder="Username"
          placeholderTextColor="#bbb"
          style={styles.input}
        />

        <TextInput
          value={Email}
          onChangeText={(text) => {
            setEmail(text);
          }}
          placeholder="Email"
          placeholderTextColor="#bbb"
          keyboardType="email-address"
          style={styles.input}
        />

        <TextInput
          value={Numero}
          onChangeText={(text) => {
            setNumero(text);
          }}
          placeholder="Phone Number"
          placeholderTextColor="#bbb"
          keyboardType="phone-pad"
          style={styles.input}
        />

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#25D366" }]}
          activeOpacity={0.8}
          onPress={() => {
            const key = ref_all_accounts.push().key;
            const ref_one_account = ref_all_accounts.child(key);

            ref_one_account.set({
              Nom,
              Pseudo,
              Email,
              Numero,
            });

            alert("Account saved successfully");
          }}
        >
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>

        <TouchableOpacity
  style={[styles.button, { backgroundColor: "#3b5998" }]}
  activeOpacity={0.8}
  onPress={() => {
    firebase
      .auth()
      .signOut()
      .then(() => {
        props.navigation.replace("Auth");
      })
      .catch((error) => {
        alert(error.message);
      });
  }}
>
  <Text style={styles.buttonText}>Logout</Text>
</TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#ff4444" }]}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Delete Account</Text>
        </TouchableOpacity>
      </View>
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
    width: "92%",
    backgroundColor: "rgba(0,0,0,0.65)",
    borderRadius: 30,
    padding: 25,
    alignItems: "center",
  },

  title: {
    color: "#25D366",
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 20,
  },

  avatar: {
    width: 140,
    height: 140,
    borderRadius: 100,
    marginBottom: 25,
    borderWidth: 3,
    borderColor: "#25D366",
  },

  input: {
    width: "100%",
    height: 55,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 15,
    paddingHorizontal: 18,
    color: "#fff",
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },

  button: {
    width: "100%",
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 15,
    marginTop: 10,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});