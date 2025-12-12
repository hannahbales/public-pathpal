import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Dimensions, ActivityIndicator, Alert } from 'react-native';
import MapView, { Polyline, Marker } from 'react-native-maps';
import { Button, Text } from 'react-native-paper';
import * as Location from 'expo-location';
import { RouteProp, useRoute } from '@react-navigation/native';
import { saveActivity, ActivityItem } from '../services/api';
import { useNavigation } from '@react-navigation/native';

const screenHeight = Dimensions.get('window').height;

function getDistanceFromLatLonInKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) {
  const R = 6371; 
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; 
}

type parameters = {
  Map: { type: 'walk' | 'run' | 'hike'; user: string };
};

const MapScreen = () => {
  const route = useRoute<RouteProp<parameters, 'Map'>>();
  const { type: activityType, user } = route.params;

  const mapRef = useRef<MapView>(null);
  const [tracking, setTracking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [locations, setLocations] = useState<
    { latitude: number; longitude: number }[]
  >([]);
  const [distanceKm, setDistanceKm] = useState(0);
  const [initialRegion, setInitialRegion] = useState<{
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  } | null>(null);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.error('Permission to access location was denied');
        setLoading(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      setInitialRegion({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
      setLoading(false); // done loading
    })();
  }, []);

  const startWalk = async () => {
    setTracking(true);
    setPaused(false);
    setStartTime(Date.now());
    setElapsed(0);
    setLocations([]);
    setDistanceKm(0);
    startTimer();
    await startLocationTracking();
  };

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const pauseWalk = () => {
    setPaused(true);
    stopTimer();
  };

  const resumeWalk = () => {
    setPaused(false);
    startTimer();
  };

  const navigation = useNavigation();

  const stopWalk = async () => {
    stopTimer();
    setTracking(false);

    const durationMin = Math.floor(elapsed / 60)
      .toString()
      .padStart(2, '0');
    const durationSec = (elapsed % 60).toString().padStart(2, '0');
    const duration = `${durationMin}:${durationSec}`;

    const activity: ActivityItem = {
      id: Date.now().toString(),
      type: activityType,
      date: new Date().toISOString(),
      duration,
      distance: `${distanceKm.toFixed(2)} km`,
    };

    // nav to summary screen
    navigation.navigate('Summary', { activity, user });
  };

  const startLocationTracking = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return;

    await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 1000,
        distanceInterval: 1,
      },
      (loc) => {
        if (!paused) {
          const { latitude, longitude } = loc.coords;
          setLocations((prev) => {
            const updated = [...prev, { latitude, longitude }];

            if (prev.length > 0) {
              const last = prev[prev.length - 1];
              const d = getDistanceFromLatLonInKm(
                last.latitude,
                last.longitude,
                latitude,
                longitude
              );
              setDistanceKm((total) => total + d);
            }

            if (updated.length > 1 && mapRef.current) {
              mapRef.current.fitToCoordinates(updated, {
                edgePadding: { top: 80, bottom: 80, left: 80, right: 80 },
                animated: true,
              });
            }

            return updated;
          });
        }
      }
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Tracking</Text>

      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#FF6347" />
        </View>
      ) : (
        initialRegion && (
          <MapView
            ref={mapRef}
            style={styles.map}
            initialRegion={initialRegion}
            showsUserLocation
            followsUserLocation>
            {locations.length > 0 && (
              <>
                <Polyline
                  coordinates={locations}
                  strokeWidth={5}
                  strokeColor="#FF6347"
                />
                <Marker coordinate={locations[0]} title="Start" />
                <Marker
                  coordinate={locations[locations.length - 1]}
                  title="Current"
                />
              </>
            )}
          </MapView>
        )
      )}

      <View style={styles.statsContainer}>
        <Text style={styles.statsText}>
          Time Elapsed: {Math.floor(elapsed / 60)}:
          {(elapsed % 60).toString().padStart(2, '0')}
        </Text>
        <Text style={styles.statsText}>
          Distance Traveled: {distanceKm.toFixed(2)} km
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        {!tracking ? (
          <Button
            onPress={startWalk}
            mode="contained"
            style={[styles.button, { backgroundColor: '#4CAF50' }]}
            labelStyle={styles.label}>
            START
          </Button>
        ) : paused ? (
          <Button
            onPress={resumeWalk}
            mode="contained"
            style={[styles.button, { backgroundColor: '#2196F3' }]}
            labelStyle={styles.label}>
            RESUME
          </Button>
        ) : (
          <Button
            onPress={pauseWalk}
            mode="contained"
            style={[styles.button, { backgroundColor: '#2196F3' }]}
            labelStyle={styles.label}>
            PAUSE
          </Button>
        )}
        {tracking && (
          <Button
            onPress={stopWalk}
            mode="contained"
            style={[styles.button, { backgroundColor: '#A94064' }]}
            labelStyle={styles.label}>
            STOP
          </Button>
        )}
      </View>
    </View>
  );
};

export default MapScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#2D4B5A',
  },
  header: {
    fontSize: 48,
    marginBottom: 16,
    textAlign: 'center',
    color: '#fff',
    fontFamily: 'BungeeInline_400Regular',
  },
  map: {
    width: '100%',
    height: screenHeight * 0.4,
    borderRadius: 12,
    marginBottom: 16,
  },
  loaderContainer: {
    width: '100%',
    height: screenHeight * 0.4,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: '#1c3542',
  },
  statsContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  statsText: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 4,
  },
  buttonContainer: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 12,
  },
  button: {
    borderRadius: 10,
  },
  label: {
    fontSize: 24,
    fontWeight: '600',
    color: '#fff',
    lineHeight: 36,
  },
});