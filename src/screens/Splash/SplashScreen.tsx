import React, {useEffect} from 'react';
import {
  View,
  Text,
  ActivityIndicator,
} from 'react-native';

import styles from './styles';

const SplashScreen = ({navigation}: any) => {

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>

      <View style={styles.logoContainer}>
        <Text style={styles.logo}>🛒</Text>
      </View>

      <Text style={styles.title}>
        SaveCart
      </Text>

      <Text style={styles.subtitle}>
        Compare. Choose. Save.
      </Text>

      <ActivityIndicator
        size="large"
        style={styles.loading}
      />

    </View>
  );
};

export default SplashScreen;