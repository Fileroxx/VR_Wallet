import { StyleSheet, TextStyle } from 'react-native';

const typography: Record<string, TextStyle> = {
  h1: {
    fontSize: 28,
    fontFamily: 'PTSansCaption-Regular',
    fontWeight: '400',
  },
  h2: {
    fontSize: 26,
    fontFamily: 'PTSansCaption-Regular',
    fontWeight: '400',
  },
  h3: {
    fontSize: 22,
    fontFamily: 'PTSansCaption-Regular',
    fontWeight: '400',
  },
  h4: {
    fontSize: 20,
    fontFamily: 'PTSans-Regular',
    fontWeight: '400',
  },
  h5: {
    fontSize: 18,
    fontFamily: 'PTSans-Regular',
    fontWeight: '400',
  },
  p: {
    fontSize: 16,
    fontFamily: 'PTSans-Regular',
    fontWeight: '400',
  },
  'p-small': {
    fontSize: 14,
    fontFamily: 'PTSans-Regular',
    fontWeight: '400',
  },
};

export const getTypographyStyle = (variant: keyof typeof typography): TextStyle =>
  StyleSheet.create({
    text: typography[variant],
  }).text;
