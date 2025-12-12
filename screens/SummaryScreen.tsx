import React, { useEffect, useState } from 'react';
import { View, TextInput, StyleSheet, Alert } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { RouteProp, useRoute} from '@react-navigation/native';
import { saveActivity, ActivityItem } from '../services/api';
import { useNavigation } from '@react-navigation/native';

type SummaryParams = {
  Summary: { activity: ActivityItem; user: string };
};

const SummaryScreen = () => {
  const route = useRoute<RouteProp<SummaryParams, 'Summary'>>();
  const navigation = useNavigation();
  const { activity, user } = route.params;

  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');

  const handleSave = async () => {
    const updatedActivity: ActivityItem = {
      ...activity,
      title: title.trim() || undefined,
      note: note.trim() || undefined,
    };

    const success = await saveActivity(user, updatedActivity);
    if (success) {
      alert('Activity saved!');
      navigation.navigate('Home', { user }); 
    } else {
      alert('Error saving activity');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Activity Summary</Text>

      <Text style={styles.label}>Type: {activity.type}</Text>
      <Text style={styles.label}>Date: {activity.date}</Text>
      <Text style={styles.label}>Duration: {activity.duration}</Text>
      <Text style={styles.label}>Distance: {activity.distance}</Text>

      <TextInput
        style={styles.input}
        placeholder="Title (e.g., Park Trail)"
        value={title}
        onChangeText={setTitle}
        placeholderTextColor="#aaa"
      />
      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Notes (e.g., Saw a deer!)"
        value={note}
        onChangeText={setNote}
        multiline
        placeholderTextColor="#aaa"
      />

      <Button mode="contained" onPress={handleSave} style={styles.button}>
        Save Activity
      </Button>
    </View>
  );
};

export default SummaryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2D4B5A',
    padding: 16,
  },
  header: {
    fontSize: 36,
    textAlign: 'center',
    color: '#fff',
    marginBottom: 24,
    fontFamily: 'BungeeInline_400Regular',
  },
  label: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#1c3542',
    color: '#fff',
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
    fontSize: 16,
  },
  button: {
    marginTop: 24,
    backgroundColor: '#4CAF50',
    borderRadius: 10,
    padding: 8,
  },
});