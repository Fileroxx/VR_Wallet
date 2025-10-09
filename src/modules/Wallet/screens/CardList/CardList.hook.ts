import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { WalletStackParamsList } from "../../routes/Wallet.routes";


export const useCardList = () => {
  const navigation = useNavigation<StackNavigationProp<WalletStackParamsList>>();
  

  return {
    navigation
  }
}