import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const DSAppointmentScreen = () => {
  const navigation = useNavigation();
  const [formData, setFormData] = useState({
    nic: '',
    fullName: '',
    phoneNumber: '',
    location: '',
    serviceType: '',
    preferredDate: '',
    preferredTime: '',
    additionalNotes: '',
  });

  const serviceTypes = [
    'Birth Certificate',
    'Marriage Certificate',
    'Death Certificate',
    'Character Certificate',
    'Income Certificate',
    'Domicile Certificate',
    'Other',
  ];

  const timeSlots = [
    '9:00 AM - 10:00 AM',
    '10:00 AM - 11:00 AM',
    '11:00 AM - 12:00 PM',
    '2:00 PM - 3:00 PM',
    '3:00 PM - 4:00 PM',
    '4:00 PM - 5:00 PM',
  ];

  const locations = [
    'Colombo DS',
    'Gampaha DS',
    'Kandy DS',
    'Galle DS',
    'Kurunegala DS',
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = () => {
    // Basic validation
    if (!formData.nic || !formData.fullName || !formData.phoneNumber || 
        !formData.location || !formData.serviceType || !formData.preferredDate || !formData.preferredTime) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    // @ts-ignore
    navigation.navigate('DSAppointmentSuccess');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.title}>DS Appointment</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Form */}
        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Location (DS Office) *</Text>
            <View style={styles.pickerContainer}>
              {locations.map((loc, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.pickerOption,
                    formData.location === loc && styles.pickerOptionSelected
                  ]}
                  onPress={() => handleInputChange('location', loc)}
                >
                  <Text style={[
                    styles.pickerOptionText,
                    formData.location === loc && styles.pickerOptionTextSelected
                  ]}>
                    {loc}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>NIC Number *</Text>
            <TextInput
              style={styles.input}
              value={formData.nic}
              onChangeText={(value) => handleInputChange('nic', value)}
              placeholder="Enter your NIC number"
              placeholderTextColor="#999999"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.input}
              value={formData.fullName}
              onChangeText={(value) => handleInputChange('fullName', value)}
              placeholder="Enter your full name"
              placeholderTextColor="#999999"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Phone Number *</Text>
            <TextInput
              style={styles.input}
              value={formData.phoneNumber}
              onChangeText={(value) => handleInputChange('phoneNumber', value)}
              placeholder="Enter your phone number"
              placeholderTextColor="#999999"
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Service Type *</Text>
            <View style={styles.pickerContainer}>
              {serviceTypes.map((service, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.pickerOption,
                    formData.serviceType === service && styles.pickerOptionSelected
                  ]}
                  onPress={() => handleInputChange('serviceType', service)}
                >
                  <Text style={[
                    styles.pickerOptionText,
                    formData.serviceType === service && styles.pickerOptionTextSelected
                  ]}>
                    {service}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Preferred Date *</Text>
            <TextInput
              style={styles.input}
              value={formData.preferredDate}
              onChangeText={(value) => handleInputChange('preferredDate', value)}
              placeholder="DD/MM/YYYY"
              placeholderTextColor="#999999"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Preferred Time *</Text>
            <View style={styles.timeSlotContainer}>
              {timeSlots.map((slot, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.timeSlot,
                    formData.preferredTime === slot && styles.timeSlotSelected
                  ]}
                  onPress={() => handleInputChange('preferredTime', slot)}
                >
                  <Text style={[
                    styles.timeSlotText,
                    formData.preferredTime === slot && styles.timeSlotTextSelected
                  ]}>
                    {slot}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Additional Notes</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formData.additionalNotes}
              onChangeText={(value) => handleInputChange('additionalNotes', value)}
              placeholder="Any additional information or requirements"
              placeholderTextColor="#999999"
              multiline
              numberOfLines={4}
            />
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Schedule Appointment</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    paddingTop: 60,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  backButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 24,
    color: '#000000',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
  },
  placeholder: {
    width: 32,
  },
  form: {
    padding: 16,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#000000',
    backgroundColor: '#FFFFFF',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  pickerContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  pickerOption: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  pickerOptionSelected: {
    backgroundColor: '#000000',
  },
  pickerOptionText: {
    fontSize: 16,
    color: '#000000',
  },
  pickerOptionTextSelected: {
    color: '#FFFFFF',
  },
  timeSlotContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  timeSlot: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
  },
  timeSlotSelected: {
    backgroundColor: '#000000',
    borderColor: '#000000',
  },
  timeSlotText: {
    fontSize: 14,
    color: '#000000',
  },
  timeSlotTextSelected: {
    color: '#FFFFFF',
  },
  submitButton: {
    backgroundColor: '#000000',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginHorizontal: 16,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default DSAppointmentScreen;