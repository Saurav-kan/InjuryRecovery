
import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { PainContext } from '../context/PainContext';

export default function SuggestionsScreen({ navigation }) {
  const { injuryReport } = useContext(PainContext);
  const [suggestion, setSuggestion] = useState('Loading...');

  useEffect(() => {
    const fetchSuggestion = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/suggestion', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(injuryReport),
        });
        const data = await response.json();
        // Assuming the AI response has a 'suggestion' field
        setSuggestion(data.suggestion || 'No suggestion received.');
      } catch (error) {
        console.error('Error fetching suggestion:', error);
        setSuggestion('Could not fetch suggestion. Please check your connection and backend server.');
      }
    };

    fetchSuggestion();
  }, [injuryReport]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Recovery Suggestions</Text>
      <View style={styles.suggestionBox}>
        <Text style={styles.suggestionText}>{suggestion}</Text>
      </View>
      <TouchableOpacity 
        style={styles.doneButton} 
        onPress={() => navigation.popToTop()} // Go back to the top of the stack (home)
      >
        <Text style={styles.doneButtonText}>Done</Text>
      </TouchableOpacity>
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
    fontSize: 26,
    fontWeight: 'bold',
    color: '#343a40',
    marginBottom: 30,
    textAlign: 'center',
  },
  suggestionBox: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 25,
    width: '100%',
    minHeight: 200,
    justifyContent: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    marginBottom: 30,
  },
  suggestionText: {
    fontSize: 18,
    color: '#495057',
    lineHeight: 26, // For better readability
  },
  doneButton: {
    backgroundColor: '#28a745',
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 40,
  },
  doneButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
