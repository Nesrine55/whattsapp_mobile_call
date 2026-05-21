import React from "react";
import {
  FlatList,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const groupes = [
  {
    id: "1",
    nom: "Family",
    message: "Mom: Dinner is ready 🍕",
    heure: "20:15",
    image: require("../../assets/3917711.png"),
  },
  {
    id: "2",
    nom: "Developers",
    message: "Ahmed: Push the new update",
    heure: "18:42",
    image: require("../../assets/3917711.png"),
  },
  {
    id: "3",
    nom: "Best Friends",
    message: "Sarra: Let's go out tonight 😂",
    heure: "17:20",
    image: require("../../assets/3917711.png"),
  },
  {
    id: "4",
    nom: "University",
    message: "Prof: Exam next Monday",
    heure: "14:10",
    image: require("../../assets/3917711.png"),
  },
];

export default function Groupe() {
  return (
    <ImageBackground
      source={require("../../assets/android-icon-background.png")}
      style={styles.container}
      blurRadius={4}
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Groups</Text>

        <FlatList
          data={groupes}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            return (
              <TouchableOpacity activeOpacity={0.8} style={styles.card}>
                <Image source={item.image} style={styles.avatar} />

                <View style={styles.content}>
                  <View style={styles.header}>
                    <Text style={styles.groupName}>{item.nom}</Text>
                    <Text style={styles.time}>{item.heure}</Text>
                  </View>

                  <Text style={styles.message}>{item.message}</Text>
                </View>
              </TouchableOpacity>
            );
          }}
        />

        <TouchableOpacity style={styles.floatingButton}>
          <Text style={styles.plus}>+</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
    paddingTop: 60,
    paddingHorizontal: 15,
  },

  title: {
    color: "#25D366",
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 25,
    alignSelf: "center",
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    padding: 12,
    borderRadius: 18,
    marginBottom: 14,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },

  avatar: {
    width: 65,
    height: 65,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#25D366",
  },

  content: {
    flex: 1,
    marginLeft: 12,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  groupName: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  time: {
    color: "#25D366",
    fontSize: 12,
    fontWeight: "bold",
  },

  message: {
    color: "#ccc",
    marginTop: 5,
    fontSize: 14,
  },

  floatingButton: {
    position: "absolute",
    bottom: 25,
    right: 20,
    backgroundColor: "#25D366",
    width: 65,
    height: 65,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 7,
  },

  plus: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "bold",
  },
});