import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import LocationScreen from '../screens/LocationScreen';

// Creamos una instancia del Stack Navigator
const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { backgroundColor: '#007AFF' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}>
      {}
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Lista de Publicaciones' }}
      />
      
      {}
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={({ route }) => ({ title: route.params.postTitle || 'Detalle' })}
      />

      {}
       <Stack.Screen
        name="Location"
        component={LocationScreen}
        options={{ title: 'Ubicación GPS (Permisos)' }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;