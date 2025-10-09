import { useMemo, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../../store/hooks';
import { createCard } from '../../store/wallet.thunks';
import { Card } from '../../types/Wallet.types';
import { useInputHook, InputMaskType } from '../../../../components/Input/Input.hook';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { WalletStackParamsList } from '../../routes/Wallet.routes';

export const useAddCard = () => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector(state => state.wallet);
  const navigation = useNavigation<StackNavigationProp<WalletStackParamsList>>();

  const [step, setStep] = useState<'form' | 'success'>('form');
  const [createdCard, setCreatedCard] = useState<Card | null>(null);

  const numberInput = useInputHook(InputMaskType.CARD_NUMBER);
  const nameInput = useInputHook(InputMaskType.NONE);
  const cvvInput = useInputHook(InputMaskType.CVV);
  const dateInput = useInputHook(InputMaskType.DATE);

  const isValid = useMemo(() => {
    return (
      nameInput.isFilled &&
      numberInput.isFilled &&
      cvvInput.isFilled &&
      dateInput.isFilled
    );
  }, [nameInput.isFilled, numberInput.isFilled, cvvInput.isFilled, dateInput.isFilled]);

  const handleSubmit = async () => {
    if (!isValid) return 'invalid';

    const form: Omit<Card, 'id'> = {
      name: nameInput.text,
      number: numberInput.text,
      cvv: cvvInput.text,
      validate: dateInput.text,
    };

    try {
      const card = await dispatch(createCard(form)).unwrap();

      nameInput.handleChange('');
      numberInput.handleChange('');
      cvvInput.handleChange('');
      dateInput.handleChange('');
      setCreatedCard(card);

      setStep('success');
      return 'success';
    } catch (err) {
      console.error('Erro ao criar cartão:', err);
      return 'error';
    }
  };

  return {
    step,
    createdCard,
    nameInput,
    numberInput,
    cvvInput,
    dateInput,
    handleSubmit,
    loading,
    isValid,
    setStep,
    navigation
  };
};
