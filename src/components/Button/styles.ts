import {StyleSheet} from 'react-native';
import Colors from '../../theme/colors';

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    height: 56,
    borderRadius: 16,

    justifyContent: 'center',
    alignItems: 'center',

    elevation: 4,
  },

  title: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '600',
  },

  disabled: {
    opacity: 0.5,
  },
});

export default styles;