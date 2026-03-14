
import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { USER_DATA } from '../data/userData';

const ProfileHeader = ({ user }) => (
  <View style={styles.headerContainer}>
    <Image source={user.profilePicture} style={styles.profileImage} />
    <Text style={styles.username}>{user.username}</Text>
    <Text style={styles.email}>{user.email}</Text>
  </View>
);

const BiometricsBox = ({ biometrics }) => (
  <View style={styles.detailBox}>
    <Text style={styles.boxHeader}>Biometrics</Text>
    <View style={styles.bioRow}>
      <Text style={styles.bioLabel}>Height</Text>
      <Text style={styles.bioValue}>{biometrics.height}</Text>
    </View>
    <View style={styles.bioRow}>
      <Text style={styles.bioLabel}>Weight</Text>
      <Text style={styles.bioValue}>{biometrics.weight}</Text>
    </View>
    <View style={styles.bioRow}>
      <Text style={styles.bioLabel}>Age</Text>
      <Text style={styles.bioValue}>{biometrics.age}</Text>
    </View>
  </View>
);

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <ProfileHeader user={USER_DATA} />
      <View style={styles.contentContainer}>
        <BiometricsBox biometrics={USER_DATA.biometrics} />
        {/* You can add more boxes here for settings, stats, etc. */}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  headerContainer: {
    backgroundColor: '#ffffff',
    padding: 30,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#007bff',
  },
  username: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#343a40',
  },
  email: {
    fontSize: 18,
    color: '#6c757d',
    marginTop: 4,
  },
  contentContainer: {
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
  },
  boxHeader: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#343a40',
    marginBottom: 15,
  },
  bioRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  bioLabel: {
    fontSize: 18,
    color: '#343a40',
  },
  bioValue: {
    fontSize: 18,
    fontWeight: '500',
    color: '#007bff',
  },
});
