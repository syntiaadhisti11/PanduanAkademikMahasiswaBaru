import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import schedule from '../data/schedule';
import Colors from '../constants/Colors';

export default function ScheduleScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        📅 Jadwal Kuliah
      </Text>

      <FlatList
        data={schedule}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.day}>
              {item.day}
            </Text>

            <Text style={styles.course}>
              {item.course}
            </Text>

            <Text style={styles.info}>
              ⏰ {item.time}
            </Text>

            <Text style={styles.info}>
              📍 {item.room}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },

  header: {
    color: Colors.primary,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  card: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
  },

  day: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: 'bold',
  },

  course: {
    color: Colors.white,
    fontSize: 16,
    marginTop: 10,
  },

  info: {
    color: Colors.textSecondary,
    marginTop: 5,
  },
});