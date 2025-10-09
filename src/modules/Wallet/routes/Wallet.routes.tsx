import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AddCard from '../screens/AddCard/AddCard';
import Home from '../screens/Home/Home';
import Splash from '../screens/Splash/Splash';
import CardList from '../screens/CardList/CardList';
import Payment from '../screens/Payment/Payment';

export enum WALLET_SCREENS {
  SPLASH = 'WALLET_SPLASH',
  HOME = 'WALLET_HOME',
  ADD_CARD = 'WALLET_ADD_CARD',
  CARD_LIST = 'WALLET_CARD_LIST',
  PAYMENT = 'WALLET_PAYMENT',
}

export type WalletStackParamsList = {
  [WALLET_SCREENS.SPLASH]: undefined;
  [WALLET_SCREENS.HOME]: undefined;
  [WALLET_SCREENS.ADD_CARD]: undefined;
  [WALLET_SCREENS.CARD_LIST]: undefined;
  [WALLET_SCREENS.PAYMENT]: { cardId: string };
};

const Stack = createNativeStackNavigator<WalletStackParamsList>();

export default function WalletRoutes() {
  return (
      <Stack.Navigator
        initialRouteName={WALLET_SCREENS.HOME}
      >
          <Stack.Screen 
            name={WALLET_SCREENS.HOME} 
            component={Home} 
            options={{
              headerShown: false
            }}
          />

          <Stack.Screen 
            name={WALLET_SCREENS.SPLASH} 
            component={Splash} 
            options={{
              headerShown: false
            }}
          />

          <Stack.Screen 
            name={WALLET_SCREENS.ADD_CARD} 
            component={AddCard} 
            options={{
              headerShown: false
            }}
          />

          <Stack.Screen 
            name={WALLET_SCREENS.CARD_LIST} 
            component={CardList}
            options={{
              headerShown: false
            }} 
          />

          <Stack.Screen 
            name={WALLET_SCREENS.PAYMENT} 
            component={Payment} 
            options={{
              headerShown: false
            }}
          />
      </Stack.Navigator>
  );
}
