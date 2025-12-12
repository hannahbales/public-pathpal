import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Text, SegmentedButtons, Card, Button } from 'react-native-paper';
import { RouteProp, useRoute } from '@react-navigation/native';
import { loadActivities, clearActivities, ActivityItem } from '../services/api';

type parameters = {
  History: { user: string };
};

const HistoryScreen = () => {
  const route = useRoute<RouteProp<parameters, 'History'>>();
  const user = route.params.user;

  const [data, setData] = useState<ActivityItem[]>([]);
  const [filter, setFilter] = useState<'walk' | 'hike' | 'run' | 'all'>('all');

  useEffect(() => {
    const fetchData = async () => {
      const loaded = await loadActivities(user);
      if (loaded) setData(loaded);
    };

    fetchData();
  }, []);

  const filteredData =
    filter === 'all' ? data : data.filter((item) => item.type === filter);

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return (
      date.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }) +
      ' • ' +
      date.toLocaleTimeString(undefined, {
        hour: 'numeric',
        minute: '2-digit',
      })
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{user}'s History</Text>

      <SegmentedButtons
        value={filter}
        onValueChange={(value) =>
          setFilter(value as 'walk' | 'hike' | 'run' | 'all')
        }
        buttons={[
          { value: 'all', label: 'All' },
          { value: 'walk', label: 'Walks' },
          { value: 'hike', label: 'Hikes' },
          { value: 'run', label: 'Runs' },
        ]}
        style={styles.segmented}
        theme={{
          colors: {
            secondaryContainer: '#4CAF50',
            onSecondaryContainer: '#fff',
          },
        }}
      />

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          marginBottom: 16,
        }}>
        <Button
          mode="contained"
          onPress={async () => {
            const success = await clearActivities(user);
            if (success) {
              setData([]); // Clear locally too
              alert('History cleared!');
            } else {
              alert('Failed to clear history.');
            }
          }}
          style={{ backgroundColor: '#A94064' }}
          labelStyle={{ fontSize: 16 }}>
          Clear History
        </Button>
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }: { item: ActivityItem }) => (
          <Card style={styles.card}>
            <Card.Title
              title={
                item.title
                  ? item.title
                  : item.type === 'walk'
                  ? 'Walk'
                  : item.type === 'hike'
                  ? 'Hike'
                  : 'Run'
              }
              subtitle={formatDate(item.date)}
              titleStyle={styles.cardTitle}
              subtitleStyle={styles.cardSubtitle}
            />

            <Card.Content>
              <Text style={styles.cardText}>Duration: {item.duration}</Text>
              <Text style={styles.cardText}>Distance: {item.distance}</Text>
              {item.note ? (
                <Text style={styles.cardNote}>"{item.note}"</Text>
              ) : null}
            </Card.Content>
          </Card>
        )}
        ListEmptyComponent={() => (
          <Text style={styles.emptyText}>No activities yet</Text>
        )}
      />
    </View>
  );
};

export default HistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#2D4B5A',
  },
  header: {
    fontSize: 40,
    textAlign: 'center',
    marginBottom: 16,
    color: '#fff',
    fontFamily: 'BungeeInline_400Regular',
  },
  segmented: {
    marginBottom: 16,
  },
  card: {
    marginBottom: 12,
    backgroundColor: '#3E5A6C',
    borderRadius: 10,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  cardSubtitle: {
    color: '#ddd',
  },
  cardText: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 4,
  },
  cardNote: {
    color: '#ccc',
    fontSize: 16,
    fontStyle: 'italic',
    marginTop: 8,
  },
  emptyText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: 20,
    marginTop: 40,
  },
});
