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
import type { RootStackScreenProps } from '../types/navigation';
import Feather from 'react-native-vector-icons/Feather';
import Header from '../components/Header';

const DSAppointmentScreen = () => {
  const navigation = useNavigation<RootStackScreenProps<'DSAppointment'>['navigation']>();
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [currentStep, setCurrentStep] = useState<'location' | 'date' | 'time' | 'message'>('location');
  const [message, setMessage] = useState('');

  const generateCalendar = () => {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const calendar = [];
    const weekDays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      calendar.push(null);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      calendar.push(day);
    }

    return { calendar, weekDays, monthName: 'September 2024' };
  };

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', 
    '11:00 AM', '11:30 AM', '1:00 PM', '1:30 PM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM'
  ];

  const handleContinue = () => {
    if (currentStep === 'location') {
      if (!selectedLocation) {
        Alert.alert('Error', 'Please select a location');
        return;
      }
      setCurrentStep('date');
    } else if (currentStep === 'date') {
      if (!selectedDate) {
        Alert.alert('Error', 'Please select a date');
        return;
      }
      setCurrentStep('time');
    } else if (currentStep === 'time') {
      if (!selectedTime) {
        Alert.alert('Error', 'Please select a time');
        return;
      }
      setCurrentStep('message');
    } else {
      navigation.navigate('DSAppointmentSuccess');
    }
  };

  const { calendar, weekDays, monthName } = generateCalendar();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="DS APPOINTMENT" showNotification={false} showProfile={true} />

        {currentStep === 'location' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Location</Text>
            <TouchableOpacity style={styles.locationInput}>
              <Text style={styles.locationInputText}>
                {selectedLocation || 'Location'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {currentStep === 'date' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Date</Text>
            
            <View style={styles.calendarHeader}>
              <TouchableOpacity>
                <Feather name="chevron-left" size={20} color="#000000" />
              </TouchableOpacity>
              <Text style={styles.monthText}>{monthName}</Text>
              <TouchableOpacity>
                <Feather name="chevron-right" size={20} color="#000000" />
              </TouchableOpacity>
            </View>

            <View style={styles.weekDaysContainer}>
              {weekDays.map((day, index) => (
                <Text key={index} style={styles.weekDayText}>{day}</Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {calendar.map((day, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.calendarDay,
                    day === 19 && styles.selectedDay,
                    !day && styles.emptyDay
                  ]}
                  onPress={() => day && setSelectedDate(day.toString())}
                  disabled={!day}
                >
                  {day && (
                    <Text style={[
                      styles.calendarDayText,
                      day === 19 && styles.selectedDayText
                    ]}>
                      {day}
                    </Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {currentStep === 'time' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Time</Text>
            
            <View style={styles.timeGrid}>
              {timeSlots.map((time, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.timeSlot,
                    selectedTime === time && styles.selectedTimeSlot
                  ]}
                  onPress={() => setSelectedTime(time)}
                >
                  <Text style={[
                    styles.timeSlotText,
                    selectedTime === time && styles.selectedTimeSlotText
                  ]}>
                    {time}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {currentStep === 'message' && (
          <View style={styles.section}>
            <TextInput
              style={styles.messageInput}
              value={message}
              onChangeText={setMessage}
              placeholder="Your Message"
              placeholderTextColor="#999999"
              multiline
            />
          </View>
        )}

        {/* Continue Button */}
        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
          <Text style={styles.continueButtonText}>
            {currentStep === 'message' ? 'Book' : 'Continue'}
          </Text>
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
    paddingBottom: 24,
  },
  section: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
  },
  locationInput: {
    backgroundColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  locationInputText: {
    fontSize: 16,
    color: '#666666',
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  monthText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#000000',
  },
  weekDaysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  weekDayText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666666',
    width: 32,
    textAlign: 'center',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  calendarDay: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  selectedDay: {
    backgroundColor: '#FF6B35',
    borderRadius: 16,
  },
  emptyDay: {
    opacity: 0,
  },
  calendarDayText: {
    fontSize: 16,
    color: '#000000',
  },
  selectedDayText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  timeSlot: {
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  selectedTimeSlot: {
    backgroundColor: '#000000',
    borderColor: '#000000',
  },
  timeSlotText: {
    fontSize: 14,
    color: '#000000',
  },
  selectedTimeSlotText: {
    color: '#FFFFFF',
  },
  messageInput: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#000000',
    backgroundColor: '#F8F8F8',
    height: 100,
    textAlignVertical: 'top',
  },
  continueButton: {
    backgroundColor: '#000000',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginHorizontal: 16,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default DSAppointmentScreen;