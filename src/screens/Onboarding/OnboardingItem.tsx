import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

type Props = {
  item: {
    id: string;
    icon: string;
    title: string;
    description: string;
  };
};

const OnboardingItem = ({item}: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{item.icon}</Text>

      <Text style={styles.title}>{item.title}</Text>

      <Text style={styles.description}>
        {item.description}
      </Text>
    </View>
  );
};

export default OnboardingItem;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  icon: {
    fontSize: 110,
    marginBottom: 50,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
  },

  description: {
    fontSize: 17,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 18,
    lineHeight: 28,
    paddingHorizontal: 10,
  },
});