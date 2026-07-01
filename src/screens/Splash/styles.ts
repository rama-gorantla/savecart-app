import {StyleSheet} from 'react-native';
import Colors from '../../theme/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    // backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },

  logo: {
    fontSize: 60,
  },

  title: {
    fontSize: 34,
    fontWeight: '700',
    color: Colors.primary,
    marginTop: 30,
  },

  subtitle: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 10,
    textAlign: 'center',
  },

  loading: {
    marginTop: 40,
  },
});

export default styles;