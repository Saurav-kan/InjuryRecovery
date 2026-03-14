import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import DropDownPicker from "react-native-dropdown-picker";
import { PainContext } from "../context/PainContext";

const PAIN_TYPES = [
  "Dull",
  "Sharp",
  "Aching",
  "Throbbing",
  "Stabbing",
  "Burning",
  "Numb",
  "Tingling",
];
const PAIN_LENGTH = [
  { label: "Less than 24 hours", value: "lt_day" },
  { label: "Less than a week", value: "few_days" },
  { label: "1-4 weeks", value: "few_week" },
  { label: "2-3 months", value: "several_months" },
  { label: "3+ months", value: "extremly_long" },
];

const PainTypeButton = ({ type, selected, onPress }) => (
  <TouchableOpacity
    style={[styles.painTypeButton, selected && styles.painTypeButtonSelected]}
    onPress={onPress}
  >
    <Text
      style={[styles.painTypeText, selected && styles.painTypeTextSelected]}
    >
      {type}
    </Text>
  </TouchableOpacity>
);

export default function PainDetailsScreen({ navigation }) {
  const { injuryReport, updateInjuryReport } = useContext(PainContext);
  const { painLevel, painTypes, painDuration, painFrequency } = injuryReport;

  // State for the dropdown
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(PAIN_LENGTH);

  const togglePainType = (type) => {
    const newPainTypes = painTypes.includes(type)
      ? painTypes.filter((t) => t !== type)
      : [...painTypes, type];
    updateInjuryReport({ painTypes: newPainTypes });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <Text style={styles.header}>Pain Details</Text>

      <View style={styles.questionBox}>
        <Text style={styles.questionText}>How severe is your pain?</Text>
        <Slider
          style={styles.slider}
          minimumValue={1}
          maximumValue={10}
          step={1}
          value={painLevel}
          onValueChange={(value) => updateInjuryReport({ painLevel: value })}
          minimumTrackTintColor="#ffa07a" // Orange
          maximumTrackTintColor="#d3d3d3" // Light Gray
          thumbTintColor="#FF7F50" // Darker Orange
        />
        <Text style={styles.sliderValue}>{painLevel}</Text>
      </View>

      <View style={styles.questionBox}>
        <Text style={styles.questionText}>What does your pain feel like?</Text>
        <View style={styles.painTypesContainer}>
          {PAIN_TYPES.map((type) => (
            <PainTypeButton
              key={type}
              type={type}
              selected={painTypes.includes(type)}
              onPress={() => togglePainType(type)}
            />
          ))}
        </View>
      </View>

      <View
        style={[
          styles.questionBox,
          { zIndex: 1000 /* zIndex is important for dropdowns */ },
        ]}
      >
        <Text style={styles.questionText}>
          How long have you had this pain?
        </Text>
        <DropDownPicker
          open={open}
          value={painDuration}
          items={items}
          setOpen={setOpen}
          setValue={(callback) => updateInjuryReport({ painDuration: callback() })}
          setItems={setItems}
          placeholder="Select how long"
          listMode="MODAL"
          style={styles.dropdown}
          textStyle={styles.dropdownText}
          labelStyle={styles.dropdownLabel}
          listItemLabelStyle={{ fontSize: 28, color: '#343a40' }}
          listItemContainerStyle={{
            // Use margin for spacing between items
            marginVertical: 15,
            marginHorizontal: 10,
            // Use padding for the inner touchable area
            // paddingVertical: 15,
            
      
            
            // Add visible borders
            borderWidth: 2,
            borderColor: '#ced4da',
            // bordermargin: 15,
            borderRadius: 8,
          }}
        />
        <TouchableOpacity
          style={styles.preciseDateButton}
          onPress={() => console.log("Date Picker Pressed")}
        >
          <Text style={styles.preciseDateText}>Or Select a Precise Date</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.frequencyContainer}>
        <TouchableOpacity
          style={[
            styles.frequencyButton,
            painFrequency === "Intermittent" && styles.frequencyButtonSelected,
          ]}
          onPress={() => updateInjuryReport({ painFrequency: "Intermittent" })}
        >
          <Text
            style={[
              styles.frequencyButtonText,
              painFrequency === "Intermittent" &&
                styles.frequencyButtonTextSelected,
            ]}
          >
            Intermittent
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.frequencyButton,
            painFrequency === "Constant" && styles.frequencyButtonSelected,
          ]}
          onPress={() => updateInjuryReport({ painFrequency: "Constant" })}
        >
          <Text
            style={[
              styles.frequencyButtonText,
              painFrequency === "Constant" &&
                styles.frequencyButtonTextSelected,
            ]}
          >
            Constant
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.navButtonContainer}>
        <TouchableOpacity style={[styles.navButton, styles.prevButton]} onPress={() => navigation.goBack()}>
          <Text style={styles.navButtonText}>Previous</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navButton, styles.nextButton]} onPress={() => navigation.navigate('MotionTest')}>
          <Text style={styles.navButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  contentContainer: { padding: 20 },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#343a40",
    marginBottom: 20,
    textAlign: "center",
  },
  questionBox: {
    backgroundColor: "#ffffff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  questionText: {
    fontSize: 18,
    fontWeight: "500",
    color: "#343a40",
    marginBottom: 15,
  },
  slider: { width: "100%", height: 40 },
  sliderValue: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
    color: "#FF7F50",
    marginTop: 10,
  },
  painTypesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
  },
  painTypeButton: {
    backgroundColor: "#e9ecef",
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 15,
    margin: 5,
  },
  painTypeButtonSelected: { backgroundColor: "#6c757d" },
  painTypeText: { color: "#6c757d", fontWeight: "500" },
  painTypeTextSelected: { color: "#ffffff" },
  dropdown: {
    backgroundColor: "#fafafa",
    borderColor: "#e9ecef",
    paddingVertical: 10,
  }, // Added padding
  dropdownText: { fontSize: 16 },
  dropdownLabel: { fontSize: 36, color: "#343a40" },
  preciseDateButton: { marginTop: 15, alignItems: "center" },
  preciseDateText: {
    fontSize: 16,
    color: "#007bff",
    textDecorationLine: "underline",
  },
  frequencyContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 30,
    marginTop: 20,
  },
  frequencyButton: {
    backgroundColor: "#e9ecef",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderWidth: 2,
    borderColor: "transparent",
  },
  frequencyButtonSelected: { borderColor: "#17a2b8" }, // Teal border
  frequencyButtonText: { fontSize: 16, fontWeight: "bold", color: "#6c757d" },
  frequencyButtonTextSelected: { color: "#17a2b8" },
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
    backgroundColor: '#6c757d', // Gray for secondary action
    marginRight: 10 
  },
  nextButton: { 
    backgroundColor: '#FF7F50', 
    marginLeft: 10 
  },
  navButtonText: { color: "#ffffff", fontSize: 18, fontWeight: "bold" },
});
