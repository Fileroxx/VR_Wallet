import React from 'react';
import { TextInput, View, TextInputProps } from 'react-native';
import Svg, { SvgProps } from 'react-native-svg';
import { InputMaskType, useInputHook } from './Input.hook';
import { useThemeColors } from '../../core/theme/useThemeColors';
import { Typography } from '../Typography/Typography';
import { styles } from './Input.styles';

interface InputProps extends TextInputProps {
  label?: string;
  leftIcon?: React.FC<SvgProps>;
  rightIcon?: React.FC<SvgProps>;
  mask?: InputMaskType;
}

export const Input = ({
  label,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  mask = InputMaskType.NONE,
  style,
  value,
  onChangeText,
  ...rest
}: InputProps) => {
  const colors = useThemeColors();
  const { text, handleChange } = useInputHook(mask, value);

  return (
    <View style={styles.container}>
      {label && (
        <Typography
          variant="p-small"
          color={colors.grey}
          align="left"
          style={{ marginBottom: 4 }}
        >
          {label}
        </Typography>
      )}

      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: colors.white,
            borderColor: colors.greyLight,
            shadowColor: colors.black,
          },
        ]}
      >
        {LeftIcon && (
          <View style={styles.iconLeft}>
            <LeftIcon width={20} height={20} fill={colors.greyDark} />
          </View>
        )}

        <TextInput
          style={[styles.input, { color: colors.black }, style]}
          placeholderTextColor={colors.grey}
          value={text}
          onChangeText={(input) => handleChange(input, onChangeText)}
          keyboardType={
            mask === InputMaskType.CVV || mask === InputMaskType.CARD_NUMBER
              ? 'numeric'
              : 'default'
          }
          {...rest}
        />

        {RightIcon && (
          <View style={styles.iconRight}>
            <RightIcon width={20} height={20} fill={colors.greyDark} />
          </View>
        )}
      </View>
    </View>
  );
};
