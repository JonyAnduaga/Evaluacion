import React, { useState } from 'react';
import { View, Text, StyleSheet, Platform, Alert, ScrollView } from 'react-native';
import * as Location from 'expo-location';
import ReusableButton from '../components/ReusableButton';

const LocationScreen = () => {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  const getLocation = async () => {
    setIsGettingLocation(true);
    setErrorMsg(null);
    setLocation(null);

    // 1. Solicitud de Permiso (REQUISITO: Manejo de Permisos)
    let { status } = await Location.requestForegroundPermissionsAsync();
    
    // Si el permiso es denegado
    if (status !== 'granted') {
      setErrorMsg('Permiso de acceso a la ubicación denegado.');
      Alert.alert('Permiso Requerido', 'Necesitamos acceso a tu ubicación.');
      setIsGettingLocation(false);
      return;
    }

    // 2. Obtención de la Ubicación (REQUISITO: Uso del Recurso)
    try {
      let currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
        timeInterval: 10000,
      });
      setLocation(currentLocation);
    } catch (e: any) { 
      setErrorMsg('No se pudo obtener la ubicación.');
      console.error(e); 
    } finally {
      setIsGettingLocation(false);
    }
  };

  return (
    <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.container}>
      <Text style={styles.header}>Recurso Móvil: Geolocalización (GPS)</Text>
      
      {}
      <ReusableButton
        title={isGettingLocation ? 'Cargando Ubicación...' : 'Obtener Ubicación Actual'}
        onPress={getLocation}
        style={styles.locationButton}
        disabled={isGettingLocation}
      />

      {errorMsg && <Text style={styles.errorText}>Error: {errorMsg}</Text>}

      {}
      {location && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultLabel}>Coordenadas Obtenidas:</Text>
          <Text style={styles.resultText}>
            **Latitud:** {location.coords.latitude.toFixed(6)}
          </Text>
          <Text style={styles.resultText}>
            **Longitud:** {location.coords.longitude.toFixed(6)}
          </Text>
          <Text style={styles.resultText}>
            **Precisión:** {location.coords.accuracy?.toFixed(2) || 'N/A'} m
          </Text>
        </View>
      )}
      
      {}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: { flex: 1, backgroundColor: '#fff' },
  container: {
    padding: 20,
    alignItems: 'center',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#007AFF',
  },
  locationButton: {
    backgroundColor: '#f39c12', // Naranja
    width: '100%',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
    marginVertical: 10,
    fontWeight: 'bold',
  },
  resultContainer: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    backgroundColor: '#e6f0ff',
    width: '100%',
  },
  resultLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 5,
  },
  resultText: {
    fontSize: 15,
    color: '#555',
    marginBottom: 5,
  },
  explanationBox: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    borderLeftWidth: 5,
    borderLeftColor: '#007AFF',
  },
  explanationTitle: {
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 10,
    color: '#333',
  },
  explanationText: {
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 5,
  }
});

export default LocationScreen;