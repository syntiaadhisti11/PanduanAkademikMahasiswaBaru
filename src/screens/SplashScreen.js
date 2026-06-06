import { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import Colors from '../constants/Colors';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    setTimeout(() => {
      navigation.replace('Main');
    }, 2000);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>
        🎓
      </Text>

      <Text style={styles.title}>
        Panduan Akademik Mahasiswa
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    fontSize: 70,
  },

  title: {
    color: Colors.white,
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 20,
  },
});