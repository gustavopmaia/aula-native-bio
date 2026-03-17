import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
export default function Sobre() {
  const router = useRouter();

  const techs = [{title: "🤡 NestJS"}, {title: "👻 Rust"}, {title: "📱 React Native"}];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>👤 Perfil</Text>
      <Text style={styles.descricao}>2CCPO - 2026</Text>
      <View style={styles.tecnologias}>
        {techs.map((tech) => (
          <TouchableOpacity key={tech.title} style={styles.tecnologia}>
            <Text style={styles.tecnologia.title}>{tech.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.voltar}>← Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  titulo: { fontSize: 28, fontWeight: "bold", marginBottom: 12 },
  descricao: { fontSize: 16, color: "#555", marginBottom: 24 },
  voltar: { fontSize: 16, color: "#E83D84", fontWeight: "600" },
  tecnologias: { display: "flex", flexDirection: "row", marginBottom: 20 },
  tecnologia: {
    display: "flex",
    backgroundColor: "#E83D84",
    marginRight: 10,
    width: 120,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 50,
    title: {
      color: "#fff",
      fontWeight: "bold",
      fontSize: 14,
    },
  },
});
