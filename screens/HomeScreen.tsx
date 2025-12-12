import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation();

  const user = 'testuser123'; // TODO: get real user

  const startActivity = (type: 'walk' | 'run' | 'hike') => {
    console.log(`Starting a new ${type}`);
    navigation.navigate('Map', { type, user });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PathPal</Text>

      <Button
        mode="contained"
        onPress={() => startActivity('walk')}
        style={[styles.button, { backgroundColor: '#4CAF50' }]}
        contentStyle={styles.buttonContent}
        labelStyle={styles.label}
      >
        New Walk
      </Button>

      <Button
        mode="contained"
        onPress={() => startActivity('run')}
        style={[styles.button, { backgroundColor: '#A94064' }]}
        contentStyle={styles.buttonContent}
        labelStyle={styles.label}
      >
        New Run
      </Button>

      <Button
        mode="contained"
        onPress={() => startActivity('hike')}
        style={[styles.button, { backgroundColor: '#2196F3' }]}
        contentStyle={styles.buttonContent}
        labelStyle={styles.label}
      >
        New Hike
      </Button>

      <Button
        mode="outlined"
        onPress={() => navigation.navigate('History', { user })}
        textColor="#fff"
        style={[styles.button, styles.outlinedButton]}
        contentStyle={styles.buttonContent}
        labelStyle={styles.label}
      >
        View History
      </Button>
    </View>
  );
};

export default HomeScreen;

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
  button: {
    marginVertical: 12,
    borderRadius: 10,
  },
  buttonContent: {
    height: 100,
  },
  label: {
    fontSize: 30,
    fontWeight: '600',
    lineHeight: 36,
  },
  outlinedButton: {
    borderColor: '#fff',
    borderWidth: 2,
  },
});