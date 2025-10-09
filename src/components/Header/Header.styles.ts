import { Platform, StyleSheet } from 'react-native';
import { colors } from '../../core/theme/colors';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 10,

    zIndex: 10,
    position: 'relative'
  },

  primaryContainer: {
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
  },

  subTitleArea: {
    backgroundColor: colors.white,
    width: '100%',
    textAlign: 'center',

    paddingVertical: 16,
    paddingHorizontal: 8,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,

  },

  secondaryContainer: {

  },

  leftIconArea: {
    width: 'auto',
  },

  rightIconArea: {
    width: 'auto',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
});
