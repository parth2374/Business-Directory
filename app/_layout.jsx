import { ClerkProvider, SignedIn, SignedOut } from "@clerk/clerk-expo";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import LoginScreen from './../components/LoginScreen';
import * as SecureStore from 'expo-secure-store'

const tokenCache = {
  async getToken(key) {
    try {
      return SecureStore.getItemAsync(key);
    } catch(err) {
      return null;
    }
  },
  async saveToken(key, value) {
    try {
      return SecureStore.setItemAsync(key, value);
    } catch(err) {
      return null;
    }
  }
};

export default function RootLayout() {

  useFonts({
    'regular': require('./../assets/fonts/Outfit-Regular.ttf'),
    'medium': require('./../assets/fonts/Outfit-Medium.ttf'),
    'bold': require('./../assets/fonts/Outfit-Bold.ttf'),
    'extra-bold': require('./../assets/fonts/Outfit-ExtraBold.ttf')
  })

  return (
    <ClerkProvider tokenCache={tokenCache} publishableKey={process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY}>
      <SignedIn>
        <Stack
          screenOptions={{
            headerShown: false
          }}
        >
          <Stack.Screen name='(tabs)' />
        </Stack>
      </SignedIn>
      
      <SignedOut>
        <LoginScreen />
      </SignedOut>
    </ClerkProvider>
  );
}
