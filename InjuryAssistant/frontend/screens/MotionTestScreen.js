import React, { useContext } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import Slider from '@react-native-community/slider';
import { PainContext } from '../context/PainContext';

// Placeholder for the motion animation.
const motionAnimation = require('../assets/splash.png');

export default function MotionTestScreen({ navigation, route }) {
  const { injuryReport, updateInjuryReport } = useContext(PainContext);
  const { motionPainLevel } = injuryReport;

  const handleContinue = () => {
    navigation.navigate('AdditionalInfo');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Knee Flexion Test</Text>
      <Text style={styles.subtitle}>Perform the motion shown below.</Text>

      <View style={styles.animationContainer}>
        <Image source={motionAnimation} style={styles.animation} resizeMode="contain" />
      </View>

      <Text style={styles.questionText}>How much pain do you feel during this motion?</Text>

      <View style={styles.sliderContainer}>
        <Slider
          style={styles.slider}
          minimumValue={0} // Start at 0
          maximumValue={10}
          step={1}
          value={motionPainLevel}
          onValueChange={(value) => updateInjuryReport({ motionPainLevel: value })}
          minimumTrackTintColor="#ffa07a"
          maximumTrackTintColor="#d3d3d3"
          thumbTintColor="#FF7F50"
        />
        <Text style={styles.sliderValue}>
          {motionPainLevel === 0 ? 'No Pain' : motionPainLevel}
        </Text>
      </View>

      <View style={styles.navButtonContainer}>
        <TouchableOpacity style={[styles.navButton, styles.prevButton]} onPress={() => navigation.goBack()}>
          <Text style={styles.navButtonText}>Previous</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navButton, styles.nextButton]} onPress={handleContinue}>
          <Text style={styles.navButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#343a40',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#6c757d',
    textAlign: 'center',
    marginBottom: 30,
  },
  animationContainer: {
    width: '90%',
    aspectRatio: 1,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    overflow: 'hidden',
  },
  animation: {
    width: '100%',
    height: '100%',
  },
  questionText: {
    fontSize: 22,
    fontWeight: '500',
    color: '#343a40',
    marginBottom: 20,
  },
  sliderContainer: {
    width: '100%',
    alignItems: 'center',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF7F50',
    marginTop: 10,
  },
  continueButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  navButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 40,
  },
  navButton: { 
    flex: 1, 
    borderRadius: 10, 
    paddingVertical: 15, 
    alignItems: 'center' 
  },
  prevButton: { 
    backgroundColor: '#6c757d', 
    marginRight: 10 
  },
  nextButton: { 
    backgroundColor: '#FF7F50', 
    marginLeft: 10 
  },
  navButtonText: { 
    color: '#ffffff', 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
});
