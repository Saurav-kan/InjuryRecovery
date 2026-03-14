
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { MaterialCommunityIcons } from '@expo/vector-icons'; // Import icons

const Tab = createBottomTabNavigator();

// A placeholder component that does nothing but allows us to trigger a modal.
function PlaceholderComponent() {
  return null;
}

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'New Injury') {
            iconName = 'plus-circle';
          } else if (route.name === 'Profile') {
            iconName = 'account-circle';
          }
          return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen 
        name="New Injury" 
        component={PlaceholderComponent} // Use the placeholder
        listeners={({ navigation }) => ({ // Add a listener
          tabPress: (e) => {
            e.preventDefault(); // Prevent default action
            navigation.navigate('NewInjuryFlow'); // Navigate to the modal
          },
        })}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
