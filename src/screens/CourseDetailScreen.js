import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';

import Colors from '../constants/Colors';

import {
  callLecturer,
  openWhatsApp,
  openMaps,
  sendEmail,
  shareCourse,
} from '../utils/intents';

import { useCourses } from '../context/CourseContext';

export default function CourseDetailScreen({
  route,
  navigation,
}) {
  const { course } = route.params;

  const { addCourse } = useCourses();

  const handleRegister = () => {
    addCourse(course);

    Alert.alert(
      'Berhasil',
      `${course.name} berhasil ditambahkan`
    );

    navigation.navigate('Main', {
      screen: 'Home',
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        {course.name}
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          SKS
        </Text>

        <Text style={styles.value}>
          {course.sks}
        </Text>

        <Text style={styles.label}>
          Dosen Pengampu
        </Text>

        <Text style={styles.value}>
          {course.lecturer}
        </Text>

        <Text style={styles.label}>
          Deskripsi
        </Text>

        <Text style={styles.description}>
          {course.description}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={callLecturer}
      >
        <Text style={styles.actionText}>
          📞 Hubungi Dosen
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={openWhatsApp}
      >
        <Text style={styles.actionText}>
          💬 WhatsApp Dosen
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={openMaps}
      >
        <Text style={styles.actionText}>
          📍 Lihat Kampus
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={sendEmail}
      >
        <Text style={styles.actionText}>
          📧 Kirim Email
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={() =>
          shareCourse(course.name)
        }
      >
        <Text style={styles.actionText}>
          📤 Bagikan Mata Kuliah
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.registerButton}
        onPress={handleRegister}
      >
        <Text style={styles.registerText}>
          ➕ Tambah ke KRS
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },

  title: {
    color: Colors.primary,
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  card: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },

  label: {
    color: Colors.primary,
    fontWeight: 'bold',
    marginTop: 10,
    fontSize: 16,
  },

  value: {
    color: Colors.white,
    marginTop: 5,
    fontSize: 16,
  },

  description: {
    color: Colors.textSecondary,
    marginTop: 10,
    lineHeight: 24,
  },

  actionButton: {
    backgroundColor: '#241238',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
  },

  actionText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },

  registerButton: {
    backgroundColor: Colors.primary,
    padding: 18,
    borderRadius: 15,
    marginTop: 15,
    marginBottom: 30,
  },

  registerText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});