import { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
export default function App() {
  const [copos, setCopos] = useState(0);
  const [meta, setMeta] = useState(false);
  const [coposIcons, setCoposIcons] = useState("");
  const [fundinho, setFundinho] = useState();

  const texts = {
    title: "Vamos melhorar sua hidratação",
    message: "🏆 Meta do dia atingida!",
    button: "+",
    reset: "Resetar",
  };

  useEffect(() => {
    if(copos === 0) {
      setCoposIcons('')
    }
    if (copos === 8) setMeta(true); setFundinho("#002A22");
  }, [copos]);

  return (
    <View style={[styles.container, {backgroundColor: meta ? '#002A22' : '#1b1e23'}]}>
      <Text style={styles.msg}>{texts.title}</Text>
      <Text style={styles.msg}>{meta ? texts.message : ''}</Text>
      <Text style={styles.counter}>{copos}</Text>
      <Text style={styles.btnText}>{coposIcons}</Text>
        <TouchableOpacity
          style={styles.btnAdd}
          onPress={() => {setCopos(copos + 1); setCoposIcons(coposIcons + '🥤')}}
        >
          <Text style={styles.btnText}>{texts.button}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnReset} onPress={() => {setCopos(0); setMeta(false)}}>
          <Text style={styles.btnText}>{texts.reset}</Text>
        </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  msg: { color: "#aaa", fontSize: 16, marginBottom: 12 },
  counter: { color: "#fff", fontSize: 72, fontWeight: "bold" },
  btnAdd: {
    marginTop: 24,
    backgroundColor: "#6b8e23",
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 50,
  },
  btnReset: {
    marginTop: 24,
    backgroundColor: "#900020",
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 50,
  },
  buttons: {
    display: 'flex'
  },
  btnText: { color: "#fff", fontSize: 20, fontWeight: "bold" },
});
