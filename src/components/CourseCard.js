import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import Colors from '../constants/Colors';

export default function CourseCard({ course, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.title}>{course.name}</Text>

      <View style={styles.row}>
        <Text style={styles.label}>SKS:</Text>
        <Text style={styles.value}>{course.sks}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Dosen:</Text>
        <Text style={styles.value}>{course.lecturer}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    padding: 18,
    borderRadius: 18,
    marginBottom: 15,
  },

  title: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  row: {
    flexDirection: 'row',
    marginTop: 4,
  },

  label: {
    color: Colors.textSecondary,
    width: 60,
  },

  value: {
    color: Colors.white,
    flex: 1,
  },
});