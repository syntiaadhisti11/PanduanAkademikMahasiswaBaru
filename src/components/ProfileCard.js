import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
} from 'react-native';

import Colors from '../constants/Colors';

export default function ProfileCard({
  student,
  selectedCourses,
  totalSKS,
}) {
  const progress = Math.round(
    ((totalSKS || 0) / 144) * 100
  );

  return (
    <View style={styles.card}>
      <Image
        source={{
          uri: 'https://i.pravatar.cc/300',
        }}
        style={styles.image}
      />

      <Text style={styles.name}>
        {student?.name || 'Nama Mahasiswa'}
      </Text>

      <Text style={styles.nim}>
        {student?.nim || 'NIM'}
      </Text>

      <View style={styles.divider} />

      <View style={styles.infoContainer}>
        <Text style={styles.label}>
          Program Studi
        </Text>

        <Text style={styles.value}>
          {student?.major ||
            'Teknik Informatika'}
        </Text>

        <Text style={styles.label}>
          Semester
        </Text>

        <Text style={styles.value}>
          {student?.semester || '6'}
        </Text>

        <Text style={styles.label}>
          Status
        </Text>

        <Text style={styles.value}>
          Mahasiswa Aktif
        </Text>

        {/* Statistik Akademik */}

        <View style={styles.statsCard}>
          <Text style={styles.sectionTitle}>
            📊 Statistik Akademik
          </Text>

          <Text style={styles.infoText}>
            Mata Kuliah Dipilih :
            {' '}
            {selectedCourses?.length || 0}
          </Text>

          <Text style={styles.infoText}>
            Total SKS :
            {' '}
            {totalSKS || 0}
          </Text>

          <Text style={styles.infoText}>
            Status :
            Aktif
          </Text>
        </View>

        {/* Progress Studi */}

        <View style={styles.progressCard}>
          <Text style={styles.sectionTitle}>
            📈 Progress Studi
          </Text>

          <Text style={styles.infoText}>
            {totalSKS || 0} / 144 SKS
          </Text>

          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${progress}%`,
                },
              ]}
            />
          </View>

          <Text style={styles.progressText}>
            {progress}%
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
  },

  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: 'center',
    marginBottom: 15,
  },

  name: {
    color: Colors.white,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  nim: {
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 5,
  },

  divider: {
    height: 1,
    backgroundColor: '#444',
    marginVertical: 20,
  },

  infoContainer: {
    width: '100%',
  },

  label: {
    color: Colors.primary,
    fontWeight: 'bold',
    marginTop: 12,
    fontSize: 16,
  },

  value: {
    color: Colors.white,
    marginTop: 5,
    fontSize: 16,
  },

  statsCard: {
    marginTop: 25,
    backgroundColor: '#241238',
    padding: 15,
    borderRadius: 15,
  },

  progressCard: {
    marginTop: 20,
    backgroundColor: '#241238',
    padding: 15,
    borderRadius: 15,
  },

  sectionTitle: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  infoText: {
    color: Colors.white,
    fontSize: 15,
    marginTop: 5,
  },

  progressBar: {
    height: 12,
    backgroundColor: '#3A2457',
    borderRadius: 10,
    marginTop: 15,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 10,
  },

  progressText: {
    color: Colors.primary,
    textAlign: 'center',
    fontWeight: 'bold',
    marginTop: 10,
  },
});