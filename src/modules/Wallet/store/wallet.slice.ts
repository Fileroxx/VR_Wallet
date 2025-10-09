import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Card } from '../types/Wallet.types';
import { getAllCards, createCard } from './wallet.thunks';

interface WalletState {
  cards: Card[];
  loading: boolean;
  error?: string;
}

const initialState: WalletState = {
  cards: [],
  loading: false,
};

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getAllCards.pending, state => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(getAllCards.fulfilled, (state, action: PayloadAction<Card[]>) => {
        state.loading = false;
        state.cards = action.payload;
      })
      .addCase(getAllCards.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })


      .addCase(createCard.pending, state => {
        state.loading = true;
      })
      .addCase(createCard.fulfilled, (state, action: PayloadAction<Card>) => {
        state.loading = false;
        state.cards.push(action.payload);
      })
      .addCase(createCard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const walletReducer = walletSlice.reducer;
