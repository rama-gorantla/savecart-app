import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    paddingVertical: 50,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 90,
    marginBottom: 30,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 15,
  },

  description: {
    fontSize: 17,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 28,
  },

  footer: {
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#00C853',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },

  skipButton: {
    alignItems: 'center',
    marginTop: 18,
  },

  skipText: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default styles;