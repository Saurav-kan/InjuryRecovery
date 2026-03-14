
import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { PainContext } from '../context/PainContext';

// Define the clickable zones for each body part
const ZONES = {
  Knee: [
    { name: 'Patella', style: { top: '30%', left: '35%', width: '30%', height: '25%' } },
    { name: 'Medial Meniscus', style: { top: '55%', left: '55%', width: '30%', height: '20%' } },
    { name: 'Lateral Meniscus', style: { top: '55%', left: '15%', width: '30%', height: '20%' } },
  ],
  Shoulder: [
    { name: 'Acromion', style: { top: '10%', left: '35%', width: '30%', height: '20%' } },
    { name: 'Rotator Cuff', style: { top: '30%', left: '25%', width: '50%', height: '30%' } },
    { name: 'Deltoid', style: { top: '60%', left: '30%', width: '40%', height: '30%' } },
  ],
  // Add other body parts here...
  Head: [],
  Arm: [],
  Elbow: [],
  Forearm: [],
  Hand: [],
  Chest: [],
  Abdomen: [],
  Hip: [],
  Thigh: [],
  Shin: [],
  Foot: [],
};

export default function ZoomedDiagramScreen({ route, navigation }) {
  const { bodyPart } = route.params;
  const zones = ZONES[bodyPart] || [];
  const { updateInjuryReport } = useContext(PainContext);

  const [selectedZone, setSelectedZone] = useState(null);

  const handleSelectZone = (zoneName) => {
    setSelectedZone(zoneName);
    console.log(`Selected ${zoneName} in ${bodyPart}`);
  };

  const handleNext = () => {
    updateInjuryReport({ bodyPart, zone: selectedZone });
    navigation.navigate('PainDetails');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{bodyPart}</Text>
      <Text style={styles.subtitle}>Tap the specific area of pain</Text>

      <View style={styles.diagramContainer}>
        {zones.length > 0 ? (
          zones.map((zone) => (
            <TouchableOpacity
              key={zone.name}
              style={[
                styles.zoneButton, 
                zone.style,
                selectedZone === zone.name && styles.zoneButtonSelected // Apply selected style
              ]}
              onPress={() => handleSelectZone(zone.name)}
            >
              <Text style={styles.zoneText}>{zone.name}</Text>
            </TouchableOpacity>
          ))
        ) : (
          <Text style={styles.noZoneText}>No specific zones defined for {bodyPart}. Tap to continue.</Text>
        )}
        {zones.length === 0 && (
            <TouchableOpacity style={styles.fullZoneButton} onPress={() => handleSelectZone(bodyPart)} />
        )}
      </View>

      <View style={styles.navButtonContainer}>
        <TouchableOpacity style={[styles.navButton, styles.prevButton]} onPress={() => navigation.goBack()}>
          <Text style={styles.navButtonText}>Previous</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.navButton, styles.nextButton, !selectedZone && styles.disabledButton]} 
          onPress={handleNext}
          disabled={!selectedZone}
        >
          <Text style={styles.navButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#343a40',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#6c757d',
    marginBottom: 30,
  },
  diagramContainer: {
    width: 300,
    height: 300,
    backgroundColor: '#ffffff',
    borderWidth: 3,
    borderColor: '#ced4da',
    borderRadius: 150, // Make it a circle
    position: 'relative', // Needed for absolute positioning of children
    justifyContent: 'center',
    alignItems: 'center',
  },
  zoneButton: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: '#007bff',
    backgroundColor: 'rgba(0, 123, 255, 0.2)',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
  },
  zoneButtonSelected: {
    backgroundColor: 'rgba(0, 123, 255, 0.5)', // Darker when selected
    borderColor: '#0056b3',
  },
  zoneText: {
    fontWeight: 'bold',
    color: '#007bff',
    textAlign: 'center',
  },
  noZoneText: {
    fontSize: 16,
    color: '#6c757d',
    textAlign: 'center',
    padding: 20,
  },
  fullZoneButton: {
      width: '100%',
      height: '100%',
      position: 'absolute',
      borderRadius: 150,
  },
  navButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    position: 'absolute',
    bottom: 40,
  },
  navButton: { 
    flex: 1, 
    borderRadius: 10, 
    paddingVertical: 15, 
    alignItems: 'center' 
  },
  prevButton: { 
    backgroundColor: '#6c757d', // Gray for secondary action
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
  disabledButton: {
    backgroundColor: '#ced4da',
  },
});
