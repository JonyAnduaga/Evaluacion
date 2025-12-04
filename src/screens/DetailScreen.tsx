import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type DetailProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;
const DetailScreen: React.FC<DetailProps> = ({ route }) => {
  const { postId, postTitle, postBody } = route.params;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>ID:</Text>
        <Text style={styles.idText}>{postId}</Text>
        
        <Text style={styles.label}>Título Completo:</Text>
        <Text style={styles.titleText}>{postTitle}</Text>

        <Text style={styles.label}>Contenido de la Publicación:</Text>
        <Text style={styles.bodyText}>{postBody}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f0f2f5',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    elevation: 5,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
    marginTop: 20,
    marginBottom: 5,
  },
  idText: { fontSize: 16, color: '#666' },
  titleText: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  bodyText: { fontSize: 16, color: '#555', lineHeight: 24, marginTop: 5 },
});

export default DetailScreen;