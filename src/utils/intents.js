import {
  Linking,
  Share,
  Alert,
} from 'react-native';

const PHONE_NUMBER = '+628123456789';
const EMAIL = 'dosen@kampus.ac.id';

export const callLecturer = async () => {
  const url = `tel:${PHONE_NUMBER}`;

  const supported =
    await Linking.canOpenURL(url);

  if (supported) {
    await Linking.openURL(url);
  } else {
    Alert.alert(
      'Error',
      'Aplikasi telepon tidak tersedia'
    );
  }
};

export const openWhatsApp = async () => {
  const url =
    `https://wa.me/${PHONE_NUMBER.replace(
      '+',
      ''
    )}?text=Halo%20Pak/Bu%20Dosen`;

  const supported =
    await Linking.canOpenURL(url);

  if (supported) {
    await Linking.openURL(url);
  } else {
    Alert.alert(
      'Error',
      'WhatsApp tidak terpasang'
    );
  }
};

export const openMaps = async () => {
  const url =
    'https://maps.google.com/?q=Universitas Lancang Kuning';

  const supported =
    await Linking.canOpenURL(url);

  if (supported) {
    await Linking.openURL(url);
  } else {
    Alert.alert(
      'Error',
      'Google Maps tidak tersedia'
    );
  }
};

export const sendEmail = async () => {
  const url =
    `mailto:${EMAIL}?subject=Konsultasi Mata Kuliah`;

  const supported =
    await Linking.canOpenURL(url);

  if (supported) {
    await Linking.openURL(url);
  } else {
    Alert.alert(
      'Error',
      'Aplikasi email tidak tersedia'
    );
  }
};

export const shareCourse = async (
  courseName
) => {
  try {
    await Share.share({
      title: 'Panduan Akademik Mahasiswa',
      message: `Saya mengambil mata kuliah ${courseName}`,
    });
  } catch (error) {
    Alert.alert(
      'Error',
      'Gagal membagikan mata kuliah'
    );
  }
};

export const openCampusWebsite = async () => {
  const url =
    'https://unilak.ac.id';

  const supported =
    await Linking.canOpenURL(url);

  if (supported) {
    await Linking.openURL(url);
  } else {
    Alert.alert(
      'Error',
      'Website tidak dapat dibuka'
    );
  }
};