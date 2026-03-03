import {
  View,
  Text,
  Image,
  StyleSheet,
  Linking,
  TouchableOpacity,
} from "react-native";

export default function App() {
  const usuario = {
    nome: "Gustavo Maia",
    curso: "Ciência da Computação - 2o Ano",
    bio: "Dev Fullstack - TypeScript",
    linkedin: "https://linkedin.com/in/gustavopmaia",
    github: "https://github.com/gustavopmaia",
    avatar:
      "https://avatars.githubusercontent.com/u/67283753?v=4&size=256",
  };

  const onPress = (link) => {
    Linking.openURL(link);
  };

  return (
    <View style={styles.container}>
      {/* Avatar */}
      <Image source={{ uri: usuario.avatar }} style={styles.avatar} />
      {/* Nome */}
      <Text style={styles.nome}>{usuario.nome}</Text>
      {/* Bio */}
      <Text style={styles.bio}>{usuario.bio}</Text>
      <Text style={styles.bio}>{usuario.curso}</Text>
      <View style={styles.buttons}>
        <TouchableOpacity onPress={() => onPress(usuario.github)}>
          <Text style={styles.button}>Github</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onPress(usuario.linkedin)}>
          <Text style={styles.button}>LinkedIn</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "	#eabcbc",
    padding: 20,
  },
  buttons: {
    backgroundColor: "#c88e8e",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  button: {
    color: "#eabcbc",
    textDecorationLine: "underline"
  },
  avatar: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 3,
    borderColor: "#ffb1b7",
    marginBottom: 16,
  },
  nome: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#b18686",
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: "	#b77e7e",
    textAlign: "center",
    marginBottom: 16,
  },
});
