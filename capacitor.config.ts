import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'hn.ceutec.wallet',
  appName: 'CEUTEC Wallet',
  webDir: 'dist/ceutec-wallet/browser',
  plugins: {
    SplashScreen: {
      // El splash nativo aparece al instante y se oculta desde app.ts cuando Angular ya cargó.
      launchAutoHide: false,
      launchShowDuration: 0,
      backgroundColor: '#0E2347',
      androidScaleType: 'CENTER_INSIDE',
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
    },
  },
};

export default config;
