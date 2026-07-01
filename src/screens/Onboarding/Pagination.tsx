import React from 'react';
import {View, StyleSheet} from 'react-native';

type Props = {
  currentIndex: number;
  total: number;
};

const Pagination = ({currentIndex, total}: Props) => {
  return (
    <View style={styles.container}>
      {Array.from({length: total}).map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            currentIndex === index && styles.activeDot,
          ]}
        />
      ))}
    </View>
  );
};

export default Pagination;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 25,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 6,
  },

  activeDot: {
    width: 28,
    backgroundColor: '#00C853',
  },
});