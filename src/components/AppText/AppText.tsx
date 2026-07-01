import React from 'react';
import {
  Text,
  TextStyle,
} from 'react-native';

type Props = {
  children: React.ReactNode;
  style?: TextStyle | TextStyle[];
};

const AppText = ({children, style}: Props) => {
  return <Text style={style}>{children}</Text>;
};

export default AppText;