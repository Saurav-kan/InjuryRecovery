import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import Button from './Button';

export default function InjuryHistoryCard({ image, summary, onDetailsPress }) {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.imagePlaceholder} />
      <View style={styles.textContainer}>
        <Text style={styles.summaryText}>{summary}</Text>
        <Button title="More Details" onPress={onDetailsPress} style={styles.detailsButton} textStyle={styles.detailsButtonText} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.20,
    shadowRadius: 1.41,
    elevation: 2,
  },
  imagePlaceholder: {
    width: 100,
    height: 100,
    backgroundColor: '#e9ecef',
    borderRadius: 10,
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  summaryText: {
    fontSize: 16,
    color: '#343a40',
    marginBottom: 10,
  },
  detailsButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
  },
  detailsButtonText: {
    fontSize: 14,
  },
});
