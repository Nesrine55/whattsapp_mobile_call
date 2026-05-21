import {
  FlatList,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";

import firebase from "../../Config";
import { useState,useEffect } from "react";
const database = firebase.database();
const ref_all_accounts = database.ref("ALLAccounts");



export default function ListAccount(props) {
  const [data, setData] = useState([]);
  useEffect(() => {
    var d=[];
    ref_all_accounts.on("value",(snapshot)=>{
      snapshot.forEach((one_account)=>{
        d.push(one_account.val());
      });
      setData(d);
    });

  
    return () => {
      ref_all_accounts.off();
    };
  }, [])
  
  return (
    <ImageBackground
      style={styles.container}
      source={require("../../assets/whatsapp-mode-sombre.jpg")}
    >
      <Text
        style={{
          fontWeight: "bold",
          fontSize: 26,
        }}
      >
        ListAccount
      </Text>
      <FlatList
        data={data}
        renderItem={({ item }) => {
          return (
           <TouchableOpacity
              style={styles.card}
              activeOpacity={0.8}
              onPress={() => {
                props.navigation.navigate("Chat", item);
              }}
            >
  <Image
    style={styles.avatar}
    source={require("../../assets/3917711.png")}
  />

  <View style={{ marginLeft: 12 }}>
    <Text style={styles.name}>{item.Nom}</Text>
    <Text style={styles.info}>{item.Pseudo}</Text>
    <Text style={styles.info}>{item.Email}</Text>
    <Text style={styles.info}>{item.Numero}</Text>
  </View>
</TouchableOpacity>
          );
        }}
        style={{
          backgroundColor: "#0003",
          width: "95%",
        }}
      ></FlatList>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    marginTop: 30,
    backgroundColor: "#111"
  },
  card: {
  flexDirection: "row",
  backgroundColor: "rgba(255,255,255,0.12)",
  padding: 12,
  marginVertical: 6,
  borderRadius: 18,
  alignItems: "center",
},

avatar: {
  width: 65,
  height: 65,
  borderRadius: 50,
},

name: {
  color: "#fff",
  fontWeight: "bold",
  fontSize: 18,
},

info: {
  color: "#ddd",
  fontSize: 14,
},
});