import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  FlatList,
  Image,
  TouchableOpacity
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

const messages = [
  {
    id: '1',
    name: 'Claudia Alves',
    message: 'Do more of what you love.',
    time: '3m ago',
    unread: 3,
    avatar: 'https://www.artstation.com/artwork/A90JEX'
  },
  {
    id: '2',
    name: 'Dani Martinez',
    message: 'Do your own thing.',
    time: '5m ago',
    unread: 1,
    avatar: 'https://randomuser.me/api/portraits/men/2.jpg'
  },
  {
    id: '3',
    name: 'Kimberly Nguyen',
    message: 'Kindness is beautiful.',
    time: '1h ago',
    unread: 2,
    avatar: 'https://randomuser.me/api/portraits/women/3.jpg'
  },
  {
    id: '4',
    name: 'Mariana Napolitani',
    message: 'Live your purpose.',
    time: '2h ago',
    unread: 1,
    avatar: 'https://randomuser.me/api/portraits/women/4.jpg'
  },
];

export default function App() {
  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />

      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.message}>{item.message}</Text>
      </View>

      <View style={styles.rightSection}>
        <Text style={styles.time}>{item.time}</Text>

        {item.unread > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.unread}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <Text style={styles.title}>Messages & Chat</Text>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Bottom Menu */}
      <View style={styles.bottomMenu}>
        <Ionicons name="home-outline" size={24} color="#4A5D9E" />
        <Ionicons name="chatbubble-outline" size={24} color="#4A5D9E" />
        <Ionicons name="mail-outline" size={24} color="#4A5D9E" />
        <Ionicons name="person-outline" size={24} color="#4A5D9E" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 2,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  message: {
    color: '#777',
    marginTop: 4,
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  time: {
    fontSize: 12,
    color: '#999',
  },
  badge: {
    marginTop: 8,
    backgroundColor: '#4A5D9E',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
  },
  bottomMenu: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 10,
  },
});