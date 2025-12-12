import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native'; 
import { loadActivities, ActivityItem, createUser } from '../services/api';

const LoginScreen = () => {
  const [username, setUsername] = useState('');
  const navigation = useNavigation(); 

  const handleLogin = async () => {
    if (!username.trim()) {
      Alert.alert('Error', 'Please enter a username.');
      return;
    }

    const data = await loadActivities(username);
    if (data === null) {
      const success = await createUser(username);
      if (!success) {
        Alert.alert('Error', 'Error creating new user. Please try again.');
        return;
      }
    }

    navigation.navigate('Home', { user: username });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to PathPal</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your username"
        placeholderTextColor="#888"
        value={username}
        onChangeText={setUsername}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: '#2D4B5A',
  },
  title: {
    fontSize: 56,
    marginBottom: 50,
    textAlign: 'center',
    color: '#fff',
    fontFamily: 'BungeeInline_400Regular',
  },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    fontSize: 18,
    marginBottom: 24,
  },
  button: {
    marginVertical: 12,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#fff',
    backgroundColor: 'transparent',
  },
  buttonText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: 24,
    fontWeight: '600',
    paddingVertical: 14,
  },
});

export default LoginScreen;