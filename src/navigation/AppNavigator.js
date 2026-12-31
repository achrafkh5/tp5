/**
 * @file src/navigation/AppNavigator.js
 * @description Guest-first native stack navigator for LOADOUT.
 * Opens directly on Products after SplashScreen. Login/Register is optional
 * and reachable from the header user icon or when a guest taps Checkout.
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { SplashScreen } from '../screens/SplashScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { ProductsScreen } from '../screens/ProductsScreen';
import { ProductDetailsScreen } from '../screens/ProductDetailsScreen';
import { CartScreen } from '../screens/CartScreen';
import { OrdersScreen } from '../screens/OrdersScreen';
import { colors } from '../theme/colors';

const Stack = createNativeStackNavigator();

export function AppNavigator() {
  const { isRestoring } = useAuth();

  if (isRestoring) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Products"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.ink },
          animation: 'fade',
        }}
      >
        <Stack.Screen
          name="Products"
          component={ProductsScreen}
          options={{ animation: 'fade' }}
        />
        <Stack.Screen
          name="ProductDetails"
          component={ProductDetailsScreen}
          options={{ animation: 'fade_from_bottom', animationDuration: 260 }}
        />
        <Stack.Screen
          name="Cart"
          component={CartScreen}
          options={{ animation: 'slide_from_right', animationDuration: 240 }}
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ animation: 'fade' }}
        />
        <Stack.Screen
          name="Orders"
          component={OrdersScreen}
          options={{ animation: 'slide_from_right', animationDuration: 240 }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
