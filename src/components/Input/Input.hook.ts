import { useMemo, useState } from 'react';

export enum InputMaskType {
  NONE = 'none',
  DATE = 'date',
  CVV = 'cvv',
  CARD_NUMBER = 'cardNumber',
}

interface InputMaskStrategy {
  format(value: string): string;
}

class NoneMask implements InputMaskStrategy {
  format(value: string) {
    return value;
  }
}

class DateMask implements InputMaskStrategy {
  format(value: string) {
    return value
      .replace(/\D/g, '')
      .slice(0, 4)
      .replace(/(\d{2})(\d{0,2})/, '$1/$2');
  }
}

class CvvMask implements InputMaskStrategy {
  format(value: string) {
    return value.replace(/\D/g, '').slice(0, 3);
  }
}

class CardNumberMask implements InputMaskStrategy {
  format(value: string) {
    return value
      .replace(/\D/g, '')
      .slice(0, 16)
      .replace(/(\d{4})(?=\d)/g, '$1 ');
  }
}

const getMaskStrategy = (maskType: InputMaskType): InputMaskStrategy => {
  switch (maskType) {
    case InputMaskType.DATE:
      return new DateMask();
    case InputMaskType.CVV:
      return new CvvMask();
    case InputMaskType.CARD_NUMBER:
      return new CardNumberMask();
    default:
      return new NoneMask();
  }
};

export const useInputHook = (maskType: InputMaskType, initialValue?: string) => {
  const [text, setText] = useState(initialValue ?? '');
  const maskStrategy = useMemo(() => getMaskStrategy(maskType), [maskType]);

  const handleChange = (input: string, onChangeText?: (value: string) => void) => {
    const formatted = maskStrategy.format(input);
    setText(formatted);
    onChangeText?.(formatted);
  };

  return {
    text,
    handleChange,
  };
};
