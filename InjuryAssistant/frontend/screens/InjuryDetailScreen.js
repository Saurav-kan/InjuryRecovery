
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Dimensions } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { INJURY_DATA } from '../data/injuryData'; // Import the centralized data

const { width: screenWidth } = Dimensions.get('window');

const getProgressBarColor = (progress) => {
  if (progress < 34) return '#dc3545'; // Red
  if (progress < 67) return '#ffc107'; // Yellow
  return '#28a745'; // Green
};

const DetailBox = ({ title, children, iconName, accentColor }) => (
  <View style={[styles.detailBox, { borderTopColor: accentColor, borderTopWidth: 4 }]}>
    <View style={styles.headerContainer}>
      <MaterialCommunityIcons name={iconName} size={24} color={accentColor} />
      <Text style={styles.header}>{title}</Text>
    </View>
    {children}
  </View>
);

export default function InjuryDetailScreen({ route }) {
  const { injuryId } = route.params; // Get the ID passed from HomeScreen

  // Find the specific injury data from the centralized array
  const injuryData = INJURY_DATA.find(injury => injury.id === injuryId);

  // If no data is found for the ID, show a message
  if (!injuryData) {
    return (
      <View style={styles.container}>
        <Text>Injury data not found.</Text>
      </View>
    );
  }

  const progressBarColor = getProgressBarColor(injuryData.progress);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.carouselContainer}>
        <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
          {injuryData.images.map((image) => (
            <View style={styles.imageContainer} key={image.id}>
              <Image source={image.source} style={styles.image} resizeMode="contain" />
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={styles.detailsContent}>
        <DetailBox title="Recovery Status" iconName="chart-line" accentColor={progressBarColor}>
          <Text style={styles.bodyText}>{injuryData.status}</Text>
          <View style={styles.progressBarContainer}>
            <View style={[styles.progressBarFill, { width: `${injuryData.progress}%`, backgroundColor: progressBarColor }]} />
          </View>
        </DetailBox>

        <View style={styles.rowContainer}>
          <DetailBox title="Recovery Routine" iconName="clipboard-list-outline" accentColor="#17a2b8">
            <Text style={styles.bodyText}>{injuryData.routine}</Text>
          </DetailBox>
          <View style={[styles.timelineContainer, { borderTopColor: '#6f42c1', borderTopWidth: 4 }]}>
            <View style={styles.headerContainer}>
              <MaterialCommunityIcons name="clock-time-eight-outline" size={24} color="#6f42c1" />
              <Text style={styles.timelineHeader}>Timespan</Text>
            </View>
            <View style={[styles.timelineClock, { borderColor: '#6f42c1' }]}>
              <Text style={styles.timelineText}>{injuryData.timespan}</Text>
            </View>
          </View>
        </View>

        <DetailBox title="Detailed Summary" iconName="text-box-outline" accentColor="#343a40">
          <Text style={styles.bodyText}>{injuryData.detailedSummary}</Text>
        </DetailBox>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  carouselContainer: {
    height: 250,
  },
  imageContainer: {
    width: screenWidth,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#ffffff',
  },
  image: {
    width: '100%',
    height: 220,
  },
  detailsContent: {
    padding: 20,
  },
  detailBox: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3.84,
    elevation: 5,
    flex: 1,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#343a40',
    marginLeft: 8,
  },
  bodyText: {
    fontSize: 16,
    color: '#343a40',
    lineHeight: 24,
  },
  progressBarContainer: {
    height: 22,
    width: '100%',
    backgroundColor: '#e9ecef',
    borderRadius: 11,
    overflow: 'hidden',
    marginTop: 15,
  },
  progressBarFill: {
    height: '100%',
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  timelineContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 20,
    marginLeft: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3.84,
    elevation: 5,
    width: 150,
  },
  timelineHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#343a40',
    marginLeft: 8,
  },
  timelineClock: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#f8f9fa',
    borderWidth: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  timelineText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#343a40',
  },
});
