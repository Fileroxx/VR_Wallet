import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignSelf: 'stretch',
  },

  stackArea: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardWrapper: {
    width: '100%',
    alignItems: 'center',
  },

  focusCard: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  payButton: {
    backgroundColor: '#00C8FF',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignSelf: 'center',
  },

  bottomList: {
    position: 'absolute',
    bottom: -100,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 16,
  },
});
