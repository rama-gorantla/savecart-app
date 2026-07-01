import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
} from 'react-native';

import Colors from '../../theme/colors';

type Props = {
  children: React.ReactNode;
};

const ScreenContainer = ({children}: Props) => {
  return (
    <SafeAreaView style={styles.container}>
      {children}
    </SafeAreaView>
  );
};

export default ScreenContainer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
});