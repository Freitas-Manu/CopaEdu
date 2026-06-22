import { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, Image, TouchableOpacity, Modal } from 'react-native';

const API_URL = 'https://raw.githubusercontent.com/Freitas-Manu/copa2026-api/main/db.json';

export default function App() {
  const [selecoes, setSelecoes] = useState([]);
  const [apostaSelecionada, setApostaSelecionada] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then(response => response.json())
      .then(data => setSelecoes(data))
      .catch(error => console.error('Erro:', error));
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>🏆 Dashboard Copa 2026</Text>

      <FlatList
        key="grid"
        data={selecoes}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.bandeira }} style={styles.bandeira} />
            <Text style={styles.grupo}>Grupo {item.grupo}</Text>
            <Text style={styles.selecao}>{item.selecao}</Text>
            <TouchableOpacity
              style={styles.botao}
              onPress={() => setApostaSelecionada(item)}
            >
              <Text style={styles.botaoTexto}>Apostar</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Modal de aposta */}
      <Modal
        visible={apostaSelecionada !== null}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalFundo}>
          <View style={styles.modalBox}>
            <Text style={styles.modalEmoji}>🎯</Text>
            <Text style={styles.modalTitulo}>Aposta Confirmada!</Text>

            {apostaSelecionada && (
              <>
                <Image
                  source={{ uri: apostaSelecionada.bandeira }}
                  style={styles.modalBandeira}
                />
                <Text style={styles.modalPais}>{apostaSelecionada.selecao}</Text>
                <Text style={styles.modalTexto}>
                  Você apostou na vitória do {apostaSelecionada.selecao}! Boa sorte! 🍀
                </Text>
              </>
            )}

            <TouchableOpacity
              style={styles.modalBotao}
              onPress={() => setApostaSelecionada(null)}
            >
              <Text style={styles.modalBotaoTexto}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a1f44',
    paddingHorizontal: 8,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD700',
    textAlign: 'center',
    paddingVertical: 20,
  },
  card: {
    backgroundColor: '#1a3a6b',
    borderRadius: 12,
    padding: 16,
    margin: 6,
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  bandeira: {
    width: 80,
    height: 52,
    borderRadius: 6,
  },
  grupo: {
    color: '#FFD700',
    fontSize: 13,
    fontWeight: '600',
  },
  selecao: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  botao: {
    backgroundColor: '#FFD700',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 4,
  },
  botaoTexto: {
    color: '#0a1f44',
    fontWeight: 'bold',
    fontSize: 13,
  },

  // Modal
  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#1a3a6b',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    width: '80%',
    gap: 12,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  modalEmoji: {
    fontSize: 48,
  },
  modalTitulo: {
    color: '#FFD700',
    fontSize: 22,
    fontWeight: 'bold',
  },
  modalBandeira: {
    width: 120,
    height: 80,
    borderRadius: 8,
    marginVertical: 4,
  },
  modalPais: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  modalTexto: {
    color: '#aac4e8',
    fontSize: 14,
    textAlign: 'center',
  },
  modalBotao: {
    backgroundColor: '#FFD700',
    borderRadius: 10,
    paddingHorizontal: 32,
    paddingVertical: 12,
    marginTop: 8,
  },
  modalBotaoTexto: {
    color: '#0a1f44',
    fontWeight: 'bold',
    fontSize: 16,
  },
});