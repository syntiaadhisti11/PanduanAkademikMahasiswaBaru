import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

import Colors from '../constants/Colors';

export default function QuickMenuCard({
  title,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
    >
      <Text style={styles.text}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    padding: 20,
    borderRadius: 15,
    width: '48%',
    marginBottom: 10,
  },

  text: {
    color: Colors.white,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});