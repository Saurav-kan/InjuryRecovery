import React, { useContext } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { PainContext } from '../context/PainContext';

const OPTIONAL_TAGS = ['Swelling', 'Bruising', 'Redness', 'Warmth', 'Instability'];

const TagButton = ({ tag, selected, onPress }) => (
  <TouchableOpacity 
    style={[styles.tagButton, selected && styles.tagButtonSelected]}
    onPress={onPress}
  >
    <Text style={[styles.tagButtonText, selected && styles.tagButtonTextSelected]}>{tag}</Text>
  </TouchableOpacity>
);

export default function AdditionalInfoScreen({ navigation }) {
  const { injuryReport, updateInjuryReport } = useContext(PainContext);
  const { notes, otherSymptoms } = injuryReport;

  const toggleTag = (tag) => {
    const newTags = otherSymptoms.includes(tag)
      ? otherSymptoms.filter(t => t !== tag)
      : [...otherSymptoms, tag];
    updateInjuryReport({ otherSymptoms: newTags });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.contentContainer}>
        <Text style={styles.title}>Additional Information (Optional)</Text>

        <View style={styles.notesContainer}>
          <Text style={styles.questionText}>Are there any other details you want to add?</Text>
          <TextInput
            style={styles.textInput}
            multiline
            numberOfLines={6}
            placeholder="e.g., I heard a popping sound, the pain is worse in the morning, etc."
            value={notes}
            onChangeText={(text) => updateInjuryReport({ notes: text })}
          />
        </View>

        <View style={styles.tagsContainer}>
          <Text style={styles.questionText}>Select any other symptoms:</Text>
          <View style={styles.tagsWrapper}>
            {OPTIONAL_TAGS.map(tag => (
              <TagButton 
                key={tag} 
                tag={tag} 
                selected={otherSymptoms.includes(tag)}
                onPress={() => toggleTag(tag)}
              />
            ))}
          </View>
        </View>

        <View style={styles.navButtonContainer}>
          <TouchableOpacity style={[styles.navButton, styles.prevButton]} onPress={() => navigation.goBack()}>
            <Text style={styles.navButtonText}>Previous</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.navButton, styles.nextButton]} onPress={() => navigation.navigate('Suggestions')}>
            <Text style={styles.navButtonText}>Finish</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f8f9fa' 
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#343a40',
    marginBottom: 20,
    textAlign: 'center',
  },
  notesContainer: {
    marginBottom: 20,
  },
  questionText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#343a40',
    marginBottom: 15,
  },
  textInput: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    textAlignVertical: 'top', // For multiline
    minHeight: 120,
    borderColor: '#ced4da',
    borderWidth: 1,
  },
  tagsContainer: {
    marginBottom: 30,
  },
  tagsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tagButton: {
    backgroundColor: '#e9ecef',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
    margin: 5,
  },
  tagButtonSelected: {
    backgroundColor: '#17a2b8', // Teal
  },
  tagButtonText: {
    color: '#495057',
    fontWeight: '500',
  },
  tagButtonTextSelected: {
    color: '#ffffff',
  },
  navButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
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
    backgroundColor: '#28a745', // Green for Finish
    marginLeft: 10 
  },
  navButtonText: { 
    color: '#ffffff', 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
});
