import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  footer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },

  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  skip: {
    fontSize: 17,
    color: '#6B7280',
    fontWeight: '600',
  },

  nextButton: {
    backgroundColor: '#00C853',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 14,
  },

  nextText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default styles;