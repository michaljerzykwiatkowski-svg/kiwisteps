import type { CapacitorConfig } from '@capacitor/cli';

/**
 * KiwiSteps phone app.
 *
 * The web app (TanStack Start on Lovable) renders on the server and uses server
 * functions for payments, AI drafts and account deletion, so it cannot be bundled
 * as static files. The native app therefore loads the published site and shows
 * www/offline.html when the device has no connection.
 *
 * appId is permanent once the app is uploaded to either store.
 */
const LIVE_URL = 'https://kiwisteps.lovable.app';

const config: CapacitorConfig = {
  appId: 'com.kiwisteps.app',
  appName: 'KiwiSteps',
  webDir: 'www',
  backgroundColor: '#f5f3ed',
  // Lets the website tell it is running inside the store app (e.g. to hide web checkout).
  appendUserAgent: 'KiwiStepsApp/1.0',
  server: {
    url: LIVE_URL,
    errorPath: 'offline.html',
    // Only the KiwiSteps site stays inside the app; any other link opens in the system browser.
    allowNavigation: ['kiwisteps.lovable.app'],
    cleartext: false,
  },
  ios: {
    contentInset: 'automatic',
    limitsNavigationsToAppBoundDomains: false,
  },
  android: {
    allowMixedContent: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      launchAutoHide: true,
      backgroundColor: '#094b3e',
      showSpinner: false,
      androidScaleType: 'CENTER_CROP',
    },
    SystemBars: {
      insetsHandling: 'native',
    },
  },
};

export default config;
