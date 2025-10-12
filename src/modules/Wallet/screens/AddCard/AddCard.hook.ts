import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useAppDispatch, useAppSelector } from '../../../../store/hooks';
import { createCard } from '../../store/wallet.thunks';
import { AddCardStep, Card } from '../../types/Wallet.types';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { WalletStackParamsList } from '../../routes/Wallet.routes';

const CardSchema = Yup.object({
  number: Yup.string()
    .required('Informe o número do cartão')
    .matches(/^\d{4} \d{4} \d{4} \d{4}$/, 'Formato inválido'),
  name: Yup.string()
    .required('Informe o nome do titular')
    .min(4, 'Nome muito curto'),
  validate: Yup.string()
    .required('Informe a validade')
    .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Formato inválido (MM/AA)'),
  cvv: Yup.string()
    .required('Informe o CVV')
    .matches(/^\d{3}$/, 'CVV inválido'),
});

export const useAddCard = () => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector(state => state.wallet);
  const navigation = useNavigation<StackNavigationProp<WalletStackParamsList>>();

  const [step, setStep] = useState<AddCardStep>(AddCardStep.FORM);
  const [createdCard, setCreatedCard] = useState<Card | null>(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isValid },
  } = useForm<Omit<Card, 'id'>>({
    mode: 'onChange',
    resolver: yupResolver(CardSchema),
    defaultValues: { number: '', name: '', validate: '', cvv: '' },
  });

  const onSubmit = async (data: Omit<Card, 'id'>) => {
    try {
      const card = await dispatch(createCard(data)).unwrap();
      setCreatedCard(card);
      setStep(AddCardStep.SUCCESS);
      reset();
    } catch (err) {
      console.error('Erro ao criar cartão:', err);
      setStep(AddCardStep.ERROR);
    }
  };

  return { 
    control, 
    handleSubmit, 
    onSubmit, 
    step, 
    createdCard, 
    loading, 
    isValid, 
    navigation 
  };
};