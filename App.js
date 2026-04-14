import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export default function App() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmacaoSenha, setConfirmacaoSenha] = useState("");

  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const [confirmacaoVisivel, setConfirmacaoVisivel] = useState(false);

  const [canProceed, setCanProceed] = useState(false);
  const [erros, setErros] = useState({});

  const validar = () => {
    const novosErros = {};

    if (!email.includes("@")) {
      novosErros.email = "E-mail inválido";
    }

    if (senha.length < 6) {
      novosErros.senha = "Senha deve ter no mínimo 6 caracteres";
    }

    if (senha !== confirmacaoSenha) {
      novosErros.confirmacao = "As senhas não coincidem";
    }

    setErros(novosErros);

    return Object.keys(novosErros).length === 0;
  };

  const handleLogin = () => {
    if (validar()) {
      Alert.alert("Cadastro realizado!", `Bem-vindo, ${email}! 🎉`);
    }
  };

  useEffect(() => {
    const valido =
      email.includes("@") &&
      senha.length >= 6 &&
      senha === confirmacaoSenha;

    setCanProceed(valido);
  }, [email, senha, confirmacaoSenha]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Text style={styles.titulo}>🔐 Cadastro</Text>

      <TextInput
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />
      {erros.email && <Text style={styles.erro}>{erros.email}</Text>}
@
      <View style={styles.senhaContainer}>
        <TextInput
          placeholder="Senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry={!senhaVisivel}
          style={[styles.input, { flex: 1, marginBottom: 0, borderWidth: 0 }]}
        />

        <Text
          onPress={() => setSenhaVisivel(!senhaVisivel)}
          style={styles.olho}
        >
          {senhaVisivel ? "🙈" : "👁️"}
        </Text>
      </View>
      {erros.senha && <Text style={styles.erro}>{erros.senha}</Text>}

      <View style={styles.senhaContainer}>
        <TextInput
          placeholder="Confirmar senha"
          value={confirmacaoSenha}
          onChangeText={setConfirmacaoSenha}
          secureTextEntry={!confirmacaoVisivel}
          style={[styles.input, { flex: 1, marginBottom: 0, borderWidth: 0 }]}
        />

        <Text
          onPress={() => setConfirmacaoVisivel(!confirmacaoVisivel)}
          style={styles.olho}
        >
          {confirmacaoVisivel ? "🙈" : "👁️"}
        </Text>
      </View>

      {erros.confirmacao && (
        <Text style={styles.erro}>{erros.confirmacao}</Text>
      )}

      <TouchableOpacity
        style={canProceed ? styles.botaoConfirmar : styles.botao}
        onPress={handleLogin}
        disabled={!canProceed}
      >
        <Text style={styles.botaoTexto}>Entrar</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#f5f5f5",
  },
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 32,
    color: "#333",
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
  },
  senhaContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginTop: 8,
    marginBottom: 8,
    paddingRight: 10,
  },
  olho: {
    fontSize: 20,
    padding: 10,
  },
  erro: {
    color: "red",
    marginBottom: 8,
    marginLeft: 4,
  },
  botao: {
    backgroundColor: "#aaa",
    borderRadius: 10,
    padding: 16,
    marginTop: 16,
    alignItems: "center",
  },
  botaoConfirmar: {
    backgroundColor: "#6c47ff",
    borderRadius: 10,
    padding: 16,
    marginTop: 16,
    alignItems: "center",
  },
  botaoTexto: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});