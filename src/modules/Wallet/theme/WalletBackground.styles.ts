import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  assetTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: 200,
    opacity: 0.9,
  },
  assetBottom: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: '100%',
    height: 200,
    opacity: 0.9,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
});
