
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// A simple, clickable component for each body part
const BodyPart = ({ name, style, onSelect }) => (
  <TouchableOpacity style={[styles.part, style]} onPress={() => onSelect(name)}>
    <Text style={styles.partText}>{name}</Text>
  </TouchableOpacity>
);

export default function FullBodyDiagram({ navigation }) {
  const handleSelectPart = (bodyPart) => {
    console.log('Selected:', bodyPart);
    // Navigate to a zoomed-in view or the next step in the flow
    navigation.navigate('ZoomedDiagram', { bodyPart });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select the injured area</Text>
      <View style={styles.figure}>
        {/* Head */}
        <BodyPart name="Head" style={styles.head} onSelect={handleSelectPart} />

        <View style={styles.torsoContainer}>
          {/* Left Arm */}
          <View style={styles.armLeft}>
            <BodyPart name="Shoulder" style={styles.shoulder} onSelect={handleSelectPart} />
            <BodyPart name="Arm" style={styles.upperArm} onSelect={handleSelectPart} />
            <BodyPart name="Elbow" style={styles.elbow} onSelect={handleSelectPart} />
            <BodyPart name="Forearm" style={styles.forearm} onSelect={handleSelectPart} />
            <BodyPart name="Hand" style={styles.hand} onSelect={handleSelectPart} />
          </View>

          {/* Torso */}
          <View style={styles.torso}>
            <BodyPart name="Chest" style={styles.chest} onSelect={handleSelectPart} />
            <BodyPart name="Abdomen" style={styles.abdomen} onSelect={handleSelectPart} />
          </View>

          {/* Right Arm */}
          <View style={styles.armRight}>
            <BodyPart name="Shoulder" style={styles.shoulder} onSelect={handleSelectPart} />
            <BodyPart name="Arm" style={styles.upperArm} onSelect={handleSelectPart} />
            <BodyPart name="Elbow" style={styles.elbow} onSelect={handleSelectPart} />
            <BodyPart name="Forearm" style={styles.forearm} onSelect={handleSelectPart} />
            <BodyPart name="Hand" style={styles.hand} onSelect={handleSelectPart} />
          </View>
        </View>

        <View style={styles.legsContainer}>
          {/* Left Leg */}
          <View style={styles.leg}>
            <BodyPart name="Hip" style={styles.hip} onSelect={handleSelectPart} />
            <BodyPart name="Thigh" style={styles.thigh} onSelect={handleSelectPart} />
            <BodyPart name="Knee" style={styles.knee} onSelect={handleSelectPart} />
            <BodyPart name="Shin" style={styles.shin} onSelect={handleSelectPart} />
            <BodyPart name="Foot" style={styles.foot} onSelect={handleSelectPart} />
          </View>

          {/* Right Leg */}
          <View style={styles.leg}>
            <BodyPart name="Hip" style={styles.hip} onSelect={handleSelectPart} />
            <BodyPart name="Thigh" style={styles.thigh} onSelect={handleSelectPart} />
            <BodyPart name="Knee" style={styles.knee} onSelect={handleSelectPart} />
            <BodyPart name="Shin" style={styles.shin} onSelect={handleSelectPart} />
            <BodyPart name="Foot" style={styles.foot} onSelect={handleSelectPart} />
          </View>
        </View>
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
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#343a40',
    marginBottom: 30,
  },
  figure: {
    alignItems: 'center',
  },
  part: {
    backgroundColor: '#add8e6', // Light Blue
    borderWidth: 2,
    borderColor: '#007bff', // Darker Blue
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden', // Hide text that doesn't fit
  },
  partText: {
    color: '#343a40',
    fontWeight: '500',
    fontSize: 12,
  },
  head: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 5,
  },
  torsoContainer: {
    flexDirection: 'row',
  },
  torso: {
    width: 100,
    height: 150,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  chest: { flex: 1, borderBottomWidth: 1, borderColor: '#007bff' },
  abdomen: { flex: 1 },
  armLeft: { width: 50, marginRight: 5 },
  armRight: { width: 50, marginLeft: 5 },
  shoulder: { height: 40, borderTopLeftRadius: 25, borderTopRightRadius: 25 },
  upperArm: { height: 50 },
  elbow: { height: 20, backgroundColor: '#87ceeb' }, // Slightly different color for joints
  forearm: { height: 50 },
  hand: { height: 30, width: 30, alignSelf: 'center', borderRadius: 15 },
  legsContainer: {
    flexDirection: 'row',
    width: 160, // Torso width + arm widths
  },
  leg: {
    width: '50%',
  },
  hip: { height: 40, backgroundColor: '#87ceeb' },
  thigh: { height: 80 },
  knee: { height: 30, backgroundColor: '#87ceeb' },
  shin: { height: 80 },
  foot: { height: 30, width: 40, alignSelf: 'center', borderRadius: 5 },
});
