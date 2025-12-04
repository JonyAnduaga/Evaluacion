import React from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Post } from '../types';
import { usePosts } from '../hooks/usePosts';
import ReusableButton from '../components/ReusableButton';

type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
const HomeScreen: React.FC<HomeProps> = ({ navigation }) => {
  const { posts, isLoading, error } = usePosts();

  const handleNavigateToDetail = (post: Post) => {
    navigation.navigate('Detail', {
      postId: post.id,
      postTitle: post.title,
      postBody: post.body,
    });
  };

  const renderPostItem = ({ item }: { item: Post }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.body} numberOfLines={2}>
        {item.body}
      </Text>
      {}
      <ReusableButton
        title="Ver Detalle"
        onPress={() => handleNavigateToDetail(item)}
        style={styles.detailButton}
      />
    </View>
  );


  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.apiInfo}>
      </Text>
      {}
      <ReusableButton
        title="Ir a GPS (Recurso Móvil)"
        onPress={() => navigation.navigate('Location')}
        style={styles.gpsButton}
      />
    </View>
  );


  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={{ marginTop: 10 }}>Cargando datos de la API...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderPostItem}
      ListHeaderComponent={renderHeader}
      style={styles.list}
      contentContainerStyle={styles.listContent}
    />
  );
};

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { flex: 1, backgroundColor: '#f5f5f5' },
  listContent: { padding: 10 },
  itemContainer: {
    padding: 15,
    marginVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
  },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 5, color: '#333' },
  body: { fontSize: 14, color: '#666', marginBottom: 10 },
  detailButton: {
    backgroundColor: '#28a745', 
    alignSelf: 'flex-start',
    paddingHorizontal: 15,
  },
  errorText: { color: 'red', fontSize: 16 },
  headerContainer: {
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  apiInfo: { fontSize: 13, color: '#888', marginBottom: 10, textAlign: 'center' },
  gpsButton: {
    backgroundColor: '#f39c12', 
    width: '100%',
  },
});

export default HomeScreen;