import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View, TouchableOpacity, Alert, Image } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const EMAIL_FIXO = "natanet@gmail.com";
  const SENHA_FIXA = "12345678";

  const entrar = () => {
    if (email === EMAIL_FIXO && senha === SENHA_FIXA) {
      Alert.alert('Sucesso', 'Login realizado com sucesso!');
    } else {
      Alert.alert('Erro', 'Email ou senha incorretos!');
    }
  };

  const criarConta = () => {
    Alert.alert('Criar Conta', 'Tela de cadastro ainda não criada.');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Image  
        source={require('./barbie-logo-png.png')}
        style={styles.image}
      />

      <Text style={styles.title}>Bem-vindo(a)</Text>
      <Text style={styles.subtitle}>Faça login para continuar</Text>

      <TextInput 
        style={styles.input}
        placeholder="Seu E-mail"
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
      />

      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.inputPassword}
          placeholder="Sua Senha"
          placeholderTextColor="#999"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry={!mostrarSenha}
        />
        <TouchableOpacity onPress={() => setMostrarSenha(!mostrarSenha)}>
          <Ionicons 
            name={mostrarSenha ? "eye" : "eye-off"} 
            size={24} 
            color="#666" 
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={entrar}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={criarConta}>
        <Text style={styles.link}>Esqueceu sua senha? Recuperar Senha</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFC0CB',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },
    
  image: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 25,
    resizeMode: 'cover',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },

  subtitle: {
    fontSize: 16,
    color: '#f0f0f0',
    marginBottom: 30,
  },

  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
  },

  inputContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
  },

  inputPassword: {
    flex: 1,
    height: 50,
  },

  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#000',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  link: {
    marginTop: 20,
    color: '#fff',
    textDecorationLine: 'underline',
    fontSize: 16,
  },
});