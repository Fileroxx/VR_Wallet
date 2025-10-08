import WalletRoutes from '../../modules/Wallet/routes/Wallet.routes';
import { WalletTheme } from '../../modules/Wallet/theme/Wallet.theme';
import { Theme } from '@react-navigation/native';

interface ModuleDefinition {
  name: string;
  routes: React.FC;
  theme: Theme;
}

export const moduleRegistry: Record<string, ModuleDefinition> = {
  wallet: {
    name: 'Wallet',
    routes: WalletRoutes,
    theme: WalletTheme,
  },
};

export function getModuleByName(name: string) {
  return moduleRegistry[name] || moduleRegistry.wallet;
}
