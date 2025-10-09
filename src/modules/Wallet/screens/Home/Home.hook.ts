import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { WALLET_SCREENS, WalletStackParamsList } from '../../routes/Wallet.routes';

export const useWalletHomeHook = () => {
  const navigation = useNavigation<StackNavigationProp<WalletStackParamsList>>();


  const handleGoToCardList = () => {
    navigation.navigate(WALLET_SCREENS.CARD_LIST);
  };

  const handleGoToAddCard = () => {
    navigation.navigate(WALLET_SCREENS.ADD_CARD);
  };

  return {
    handleGoToCardList,
    handleGoToAddCard,
    navigation
  };
};
