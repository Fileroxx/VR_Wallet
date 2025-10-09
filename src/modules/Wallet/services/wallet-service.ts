import { Card } from "../types/Wallet.types";
import api from "../../../services/api";

export const WalletService = {
  async getAll(): Promise<Card[]> {
    const { data } = await api.get<Card[]>("/cards");
    return data;
  },

  async create(card: Omit<Card, "id">): Promise<Card> {
    const { data } = await api.post<Card>("/cards", card);
    return data;
  },
};
