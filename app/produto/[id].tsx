import { useLocalSearchParams } from 'expo-router';
import { useRef } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../context/CartContext';
import { produtos } from '../../data/produtos';

export default function ProdutoDetalhe() {
  const { id } = useLocalSearchParams();
  const { addToCart } = useCart();

  const inputRef = useRef<TextInput>(null);

  const produto = produtos.find((p) => p.id === id);

  if (!produto) return <Text>Produto não encontrado</Text>;

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.card}>
        <Text style={styles.nome}>{produto.nome}</Text>
        <Text style={styles.preco}>R$ {produto.preco}</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => addToCart(produto)}
        >
          <Text style={styles.buttonText}>Adicionar ao carrinho</Text>
        </TouchableOpacity>

        <TextInput
          ref={inputRef}
          placeholder="Digite algo"
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={() => inputRef.current?.focus()}
        >
          <Text style={styles.buttonText}>Focar no input</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#e6f0ff',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    elevation: 3,
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  preco: {
    fontSize: 18,
    marginBottom: 15,
    color: '#555',
  },
  button: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginTop: 15,
  },
});