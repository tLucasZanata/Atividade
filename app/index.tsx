import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { produtos } from '../data/produtos';
import { useCart } from '../context/CartContext';

export default function Home() {
  const { total, clearCart } = useCart();

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Produtos</Text>

      {produtos.map((p) => (
        <View key={p.id} style={styles.card}>
          <Text style={styles.nome}>{p.nome}</Text>
          <Text style={styles.preco}>R$ {p.preco}</Text>

          <Link href={`/produto/${p.id}`} asChild>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Ver detalhe</Text>
            </TouchableOpacity>
          </Link>
        </View>
      ))}

      <View style={styles.footer}>
        <Text style={styles.total}>Total: R$ {total}</Text>

        <TouchableOpacity
          style={[styles.button, total === 0 && styles.disabled]}
          onPress={clearCart}
          disabled={total === 0}
        >
          <Text style={styles.buttonText}>Limpar Carrinho</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#e6f0ff',
    flexGrow: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#003366',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 3,
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  preco: {
    marginBottom: 10,
    color: '#555',
  },
  button: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  footer: {
    marginTop: 20,
  },
  total: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  disabled: {
    backgroundColor: '#a0c4ff',
  },
});