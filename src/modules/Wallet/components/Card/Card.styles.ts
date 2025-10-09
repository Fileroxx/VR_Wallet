import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    height: 180,
    justifyContent: 'center',
    alignItems: 'stretch',
    width: 350,
    
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 10,
  },
  infoArea: {
    marginTop: 24,
  },
});