import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
export default function Home() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Gustavo Maia</Text>
      <View style={styles.profile}>
        <Text style={styles.profile.title}>GM</Text>
      </View>
      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.push("/perfil")}
      >
        <Text style={styles.botaoTexto}>Ver meu perfil</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
  },
  titulo: { fontSize: 32, fontWeight: "bold", marginBottom: 24 },
  botao: { backgroundColor: "#E83D84", padding: 16, borderRadius: 12 },
  botaoTexto: { color: "#fff", fontSize: 16, fontWeight: "600" },
  profile: {
    backgroundColor: "#E83D84",
    padding: 16,
    borderRadius: "50%",
    marginBottom: 20,
    width: 150,
    height: 150,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    title: {
      fontSize: 50,
      color: '#fff',
      fontWeight: 'bold'
    }
  },
});
