import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import BottomTabNavigator from './BottomTabNavigator';
import InjuryLocatorScreen from '../screens/InjuryLocatorScreen';
import ZoomedDiagramScreen from '../screens/ZoomedDiagramScreen';
import PainMappingScreen from '../screens/PainMappingScreen';
import PainDetailsScreen from '../screens/PainDetailsScreen';
import SuggestionsScreen from '../screens/SuggestionsScreen';
import MotionTestScreen from '../screens/MotionTestScreen';
import AdditionalInfoScreen from '../screens/AdditionalInfoScreen';
import InjuryDetailScreen from '../screens/InjuryDetailScreen';

const RootStack = createStackNavigator();
const MainStack = createStackNavigator();

const CloseButton = ({ onPress }) => (
  <TouchableOpacity onPress={onPress} style={styles.closeButtonContainer}>
    <View style={styles.closeButton}>
      <MaterialCommunityIcons name="close" size={20} color="#343a40" />
    </View>
  </TouchableOpacity>
);

// This stack contains the main app with the bottom tabs
const MainAppStack = () => (
  <MainStack.Navigator screenOptions={{ headerShown: false }}>
    <MainStack.Screen name="Main" component={BottomTabNavigator} />
  </MainStack.Navigator>
);

// This is the root navigator that will manage the main app and the modal flows
export default function AppNavigator() {
  return (
    <RootStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#f8f9fa' },
        headerTitleStyle: { color: '#343a40' },
        headerShadowVisible: false,
      }}
    >
      <RootStack.Screen name="App" component={MainAppStack} options={{ headerShown: false }} />
      <RootStack.Screen
        name="NewInjuryFlow"
        options={({ navigation }) => ({
          headerTitle: 'Report New Injury',
          headerLeft: () => <CloseButton onPress={() => navigation.goBack()} />,
        })}
      >
        {() => (
          <MainStack.Navigator>
            <MainStack.Screen name="InjuryLocator" component={InjuryLocatorScreen} options={{ headerShown: false }} />
            <MainStack.Screen name="ZoomedDiagram" component={ZoomedDiagramScreen} options={{ headerShown: false }} />
            <MainStack.Screen name="PainMapping" component={PainMappingScreen} options={{ headerShown: false }} />
            <MainStack.Screen name="PainDetails" component={PainDetailsScreen} options={{ headerShown: false }} />
            <MainStack.Screen name="MotionTest" component={MotionTestScreen} options={{ headerTitle: '' }} />
            <MainStack.Screen name="AdditionalInfo" component={AdditionalInfoScreen} options={{ headerTitle: '' }} />
            <MainStack.Screen name="Suggestions" component={SuggestionsScreen} options={{ headerTitle: '' }} />
          </MainStack.Navigator>
        )}
      </RootStack.Screen>
      <RootStack.Screen 
        name="InjuryDetail" 
        component={InjuryDetailScreen} 
        options={({ navigation }) => ({
          presentation: 'modal',
          headerTitle: 'Injury Details',
          headerLeft: () => <CloseButton onPress={() => navigation.goBack()} />,
        })}
      />
    </RootStack.Navigator>
  );
}

const styles = StyleSheet.create({
  closeButtonContainer: {
    marginLeft: 15,
  },
  closeButton: {
    backgroundColor: '#e9ecef',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
