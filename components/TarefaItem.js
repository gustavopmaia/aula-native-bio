import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';

export default function TarefaItem({ tarefa, onRemover, onToggle }) {
  return (
    <View style={styles.container}>
      <Text style={!tarefa.isFinished ? styles.textoConcluido : styles.texto}>{tarefa.texto}</Text>
      <Switch onValueChange={() => onToggle(tarefa.id)} value={tarefa.isFinished} />
      <TouchableOpacity onPress={() => onRemover(tarefa.id)}>
        <Text style={styles.remover}>❌</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    marginVertical: 4,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  texto: { fontSize: 16 },
  texto: { fontSize: 16, color: 'green' },
  remover: { fontSize: 18 },
});