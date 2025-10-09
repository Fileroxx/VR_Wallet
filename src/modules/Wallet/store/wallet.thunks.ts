import { createAsyncThunk } from '@reduxjs/toolkit';

import { Card } from '../types/Wallet.types';
import { WalletService } from '../../../services/wallet/wallet-service';

export const getAllCards = createAsyncThunk<Card[]>(
  'wallet/getAll',
  async (_, { rejectWithValue }) => {
    try {
      return await WalletService.getAll();
    } catch (err) {
      return rejectWithValue('Erro ao buscar cartões');
    }
  }
);

export const createCard = createAsyncThunk<Card, Omit<Card, 'id'>>(
  'wallet/create',
  async (card, { rejectWithValue }) => {
    try {
      return await WalletService.create(card);
    } catch (err) {
      return rejectWithValue('Erro ao criar cartão');
    }
  }
);
