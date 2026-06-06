import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import Student from '../constants/Student';
import Colors from '../constants/Colors';
import QuickMenuCard from '../components/QuickMenuCard';
import { useCourses } from '../context/CourseContext';

export default function HomeScreen({
  navigation,
}) {
  const {
  selectedCourses,
  removeCourse,
} = useCourses();

  const totalSKS =
    selectedCourses.reduce(
      (total, course) =>
        total + course.sks,
      0
    );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.heroCard}>
        <Text style={styles.title}>
          🎓 Panduan Akademik Mahasiswa
        </Text>

        <Text style={styles.welcome}>
          Selamat Datang
        </Text>

        <Text style={styles.name}>
          {Student.name}
        </Text>

        <Text style={styles.nim}>
          NIM : {Student.nim}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>
        Menu Cepat
      </Text>

      <View style={styles.menuContainer}>
        <QuickMenuCard
          title="📚 Mata Kuliah"
          onPress={() =>
            navigation.navigate('Courses')
          }
        />

        <QuickMenuCard
          title="👤 Profil"
          onPress={() =>
            navigation.navigate('Profile')
          }
        />
      </View>

      <View style={styles.courseCard}>
        <Text style={styles.courseTitle}>
          Mata Kuliah Dipilih
        </Text>

        {selectedCourses.length === 0 ? (
          <Text style={styles.courseName}>
            Belum memilih mata kuliah
          </Text>
        ) : (
          <>
            {selectedCourses.map((course) => (
  <View
    key={course.id}
    style={styles.courseRow}
  >
    <Text style={styles.courseName}>
      ✓ {course.name}
    </Text>

    <TouchableOpacity
      style={styles.deleteButton}
      onPress={() =>
        removeCourse(course.id)
      }
    >
      <Text style={styles.deleteText}>
        ×
      </Text>
    </TouchableOpacity>
  </View>
))}

            <Text style={styles.totalSKS}>
              Total SKS : {totalSKS}
            </Text>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },

  heroCard: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
  },

  courseRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 10,
},

deleteButton: {
  width: 28,
  height: 28,
  borderRadius: 14,
  backgroundColor: '#E11D48',
  justifyContent: 'center',
  alignItems: 'center',
},

deleteText: {
  color: '#fff',
  fontSize: 18,
  fontWeight: 'bold',
},

  title: {
    color: Colors.primary,
    fontSize: 24,
    fontWeight: 'bold',
  },

  welcome: {
    color: Colors.textSecondary,
    marginTop: 10,
  },

  name: {
    color: Colors.white,
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 5,
  },

  nim: {
    color: Colors.textSecondary,
    marginTop: 5,
  },

  sectionTitle: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 15,
  },

  menuContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },

  courseCard: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 20,
    marginTop: 25,
    marginBottom: 30,
  },

  courseTitle: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  courseName: {
    color: Colors.white,
    fontSize: 16,
    marginBottom: 8,
  },

  totalSKS: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
  },
});