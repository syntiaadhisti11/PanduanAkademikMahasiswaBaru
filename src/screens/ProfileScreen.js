import React from 'react';
import {
  ScrollView,
  StyleSheet,
} from 'react-native';

import Colors from '../constants/Colors';
import Student from '../constants/Student';
import ProfileCard from '../components/ProfileCard';
import { useCourses } from '../context/CourseContext';

export default function ProfileScreen() {
  const {
    selectedCourses,
    totalSKS,
  } = useCourses();

  return (
    <ScrollView style={styles.container}>
      <ProfileCard
        student={Student}
        selectedCourses={selectedCourses}
        totalSKS={totalSKS}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },
});