
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Button from '../components/shared/Button';
import InjuryHistoryCard from '../components/shared/InjuryHistoryCard';
import { useNavigation } from '@react-navigation/native';
import { INJURY_DATA } from '../data/injuryData'; // Import the centralized data

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.container}>
        <Button 
          title="New Injury" 
          onPress={() => navigation.navigate('NewInjuryFlow')} 
          style={styles.newInjuryButton} 
          textStyle={styles.newInjuryButtonText} 
        />
        <View style={styles.progressBox}>
          <Text style={styles.header}>Recovery Progress</Text>
          <Text style={styles.summaryText}>
            This is a placeholder for the recovery summary. You can describe the user's current status here.
          </Text>
          <View style={styles.progressBarContainer}>
            <View style={[styles.progressBarFill, { width: '50%' }]} />
          </View>
          <Button title="Start Tharapy" onPress={() => console.log('Start Therapy Pressed')} style={{ marginTop: 20, width: '60%' }} />
        </View>

        <Text style={styles.historyHeader}>Injury History</Text>
        {INJURY_DATA.map((injury) => (
          <InjuryHistoryCard 
            key={injury.id} 
            summary={injury.summary} 
            onDetailsPress={() => navigation.navigate('InjuryDetail', { injuryId: injury.id })} 
          />
        ))}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
  newInjuryButton: {
    marginBottom: 20, 
    width: '100%',
  },
  newInjuryButtonText: {
    fontSize: 22,
  },
  progressBox: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 20,
    width: '100%',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    marginBottom: 30,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#343a40',
  },
  summaryText: {
    fontSize: 16,
    color: '#343a40',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  progressBarContainer: {
    height: 20,
    width: '100%',
    backgroundColor: '#e9ecef',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#007bff',
  },
  historyHeader: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#343a40',
    alignSelf: 'flex-start',
    marginBottom: 15,
  },
});
