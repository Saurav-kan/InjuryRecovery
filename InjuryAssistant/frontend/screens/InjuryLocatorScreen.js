
import React from 'react';
import { View, Text } from 'react-native';
import FullBodyDiagram from '../components/diagrams/FullBodyDiagram';

export default function InjuryLocatorScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      {/* <Text>Injury Locator</Text> */}
      <FullBodyDiagram navigation={navigation} />
    </View>
  );
}
