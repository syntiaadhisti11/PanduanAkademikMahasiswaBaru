import {
  View,
  FlatList,
  StyleSheet,
  Text,
} from 'react-native';

import courses from '../data/courses';
import CourseCard from '../components/CourseCard';
import Colors from '../constants/Colors';

export default function CoursesScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        Mata Kuliah
      </Text>

      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CourseCard
            course={item}
            onPress={() =>
              navigation.navigate(
                'CourseDetail',
                { course: item }
              )
            }
          />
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
});