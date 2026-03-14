
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './navigation/AppNavigator';
import { PainProvider } from './context/PainContext';

export default function App() {
  return (
    <PainProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </PainProvider>
  );
}
