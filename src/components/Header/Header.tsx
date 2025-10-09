import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Feather';

import { useThemeColors } from '../../core/theme/useThemeColors';
import { Typography } from '../Typography/Typography';
import { styles } from './Header.styles';
import { Grid } from '../Grid/Grid';
import { GridItem } from '../Grid/GridItem/GridItem';

export type HeaderVariant = 'primary' | 'secondary';

export interface HeaderProps {
  variant?: HeaderVariant;
  title: string;
  subtitle?: string;
  onBack?: () => void;
  onAction?: () => void;
  actionIcon?: 'plus' | 'none';
}

export const Header = ({
  variant = 'primary',
  ...props
}: HeaderProps) => {
  if (variant === 'secondary') return <HeaderSecondary {...props} />;
  return <HeaderPrimary {...props} />;
};

const HeaderPrimary = ({
  title,
  subtitle,
  onBack,
  onAction,
  actionIcon = 'none',
}: Omit<HeaderProps, 'variant'>) => {
  const colors = useThemeColors();

  return (
    <>
      <SafeAreaView
        style={[styles.container, { 
          backgroundColor: colors.white,
        }]}
      >
          <Grid align="center">
            <GridItem col={2}>
              <View style={styles.leftIconArea}>
                <TouchableOpacity
                  onPress={onBack}
                  disabled={!onBack}
                  style={styles.leftIconArea}
                >
                  <Icon name="arrow-left" size={22} color={colors.blueLight} />
                </TouchableOpacity>
              </View>

            </GridItem>

            <GridItem col={8}>
              <View style={{ width: '100%' }}>
                <Typography variant="h3" color={colors.blueDark} style={{ textAlign: 'center' }}>
                  {title}
                </Typography>
              </View>
            </GridItem>


            <GridItem col={2}>
              <View style={styles.rightIconArea}>
                {actionIcon === 'plus' && (
                  <TouchableOpacity onPress={onAction}>
                    <Icon name="plus" size={22} color={colors.blueLight} />
                  </TouchableOpacity>
                )}
              </View>
            </GridItem>
          </Grid>

      </SafeAreaView>

      {subtitle ? (
        <View style={[styles.subTitleArea, { zIndex: 1 }]}>
          <Typography
            variant="h4"
            color={colors.blueLight}
            style={{ textAlign: 'center' }}
          >
            {subtitle}
          </Typography>
        </View>
      ) : null}


    </>

  );
};

const HeaderSecondary = ({
  title,
  onBack,
  onAction,
  actionIcon = 'none',
}: Omit<HeaderProps, 'variant'>) => {
  const colors = useThemeColors();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.transparent }]}
    >
      <TouchableOpacity
        onPress={onBack}
        disabled={!onBack}
        style={styles.leftIconArea}
      >
        <Icon name="arrow-left" size={22} color={colors.blueLight} />
      </TouchableOpacity>

      <Typography variant="h3" color={colors.blueLight}>
        {title}
      </Typography>

      <View style={styles.rightIconArea}>
        {actionIcon === 'plus' && (
          <TouchableOpacity onPress={onAction}>
            <Icon name="plus" size={22} color={colors.blueLight} />
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};