import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
} from 'react-native';

import styles from './styles';
import {
  requestLocationPermission,
  getCurrentLocation,
} from './locationService';requestLocationPermission

const LocationScreen = ({navigation}: any) => {

  const handleAllowLocation = async () => {

    const granted = await requestLocationPermission();

    if (!granted) {
      Alert.alert(
        'Permission Required',
        'Please allow location permission.',
      );
      return;
    }

    try {
      const location = await getCurrentLocation();

      console.log('Location:', location);

      navigation.replace('Login');

    } catch (error) {

      console.log(error);

      Alert.alert(
        'Location Error',
        'Unable to fetch current location.',
      );
    }
  };

  return (
    <View style={styles.container}>

      <View style={styles.content}>

        <Text style={styles.icon}>📍</Text>

        <Text style={styles.title}>
          Enable Your Location
        </Text>

        <Text style={styles.description}>
          We use your location to compare grocery
          prices available near you and provide
          accurate delivery information.
        </Text>

      </View>

      <View style={styles.footer}>

        <TouchableOpacity
          style={styles.button}
          onPress={handleAllowLocation}>

          <Text style={styles.buttonText}>
            Allow Location
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.skipButton}
          onPress={() => navigation.replace('Login')}>

          <Text style={styles.skipText}>
            Not Now
          </Text>

        </TouchableOpacity>

      </View>

    </View>
  );
};

export default LocationScreen;