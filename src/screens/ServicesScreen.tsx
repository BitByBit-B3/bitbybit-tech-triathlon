import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';

const ServicesScreen = () => {
  const navigation = useNavigation();
  const [usageCounts, setUsageCounts] = useState<Record<string, number>>({});

  const services = [
    {
      category: 'Appointments',
      items: [
        { id: 1, title: 'DS Appointment', description: 'Schedule divisional secretariat appointments', icon: '📋' },
        { id: 2, title: 'Medical Appointments', description: 'Book medical consultations', icon: '🏥' },
      ]
    },
    {
      category: 'Vehicle Services',
      items: [
        { id: 3, title: 'Vehicle License Renewal', description: 'Renew your vehicle license', icon: '🚗' },
        { id: 4, title: 'Traffic Fines', description: 'Check and pay traffic violations', icon: '🚦' },
        { id: 5, title: 'Vehicle Information', description: 'Get vehicle details and history', icon: '📊' },
      ]
    },
    {
      category: 'Certificates',
      items: [
        { id: 6, title: 'Certificate Copy', description: 'Request certified copies of documents', icon: '📄' },
        { id: 7, title: 'Birth Certificate', description: 'Apply for birth certificates', icon: '👶' },
        { id: 8, title: 'Marriage Certificate', description: 'Apply for marriage certificates', icon: '💍' },
      ]
    },
    {
      category: 'Tax & Finance',
      items: [
        { id: 9, title: 'Tax Payments', description: 'Pay government taxes online', icon: '💰' },
        { id: 10, title: 'Pension Services', description: 'Manage pension benefits', icon: '👴' },
      ]
    },
    {
      category: 'Other Services',
      items: [
        { id: 11, title: 'Police Clearance', description: 'Apply for police clearance certificate', icon: '👮' },
        { id: 12, title: 'Land Records', description: 'Access land ownership documents', icon: '🏡' },
      ]
    }
  ];

  const handleServicePress = (serviceId: number, title: string) => {
    setUsageCounts(prev => ({ ...prev, [title]: (prev[title] || 0) + 1 }));
    switch (title) {
      case 'DS Appointment':
        // @ts-ignore
        navigation.navigate('DSAppointment');
        break;
      case 'Vehicle License Renewal':
        // @ts-ignore
        navigation.navigate('VehicleLicense');
        break;
      case 'Traffic Fines':
        // @ts-ignore
        navigation.navigate('TrafficFines');
        break;
      case 'Vehicle Information':
        // @ts-ignore
        navigation.navigate('VehicleInfo');
        break;
      case 'Certificate Copy':
        // @ts-ignore
        navigation.navigate('CertificateCopy');
        break;
      default:
        console.log(`Selected service: ${title} (ID: ${serviceId})`);
    }
  };

  const recentActivity = useMemo(() => {
    const items = Object.entries(usageCounts)
      .map(([title, count]) => ({ title, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);
    return items;
  }, [usageCounts]);

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Services" />
      <ScrollView contentContainerStyle={styles.content}>
        {/* Services List */}
        {services.map((category, categoryIndex) => (
          <View key={categoryIndex} style={styles.categorySection}>
            <Text style={styles.categoryTitle}>{category.category}</Text>
            <View style={styles.categoryItems}>
              {category.items.map((service) => (
                <TouchableOpacity
                  key={service.id}
                  style={styles.serviceItem}
                  onPress={() => handleServicePress(service.id, service.title)}
                >
                  <View style={styles.serviceIcon}>
                    <Text style={styles.serviceIconText}>{service.icon}</Text>
                  </View>
                  <View style={styles.serviceInfo}>
                    <Text style={styles.serviceTitle}>{service.title}</Text>
                    <Text style={styles.serviceDescription}>{service.description}</Text>
                    {!!usageCounts[service.title] && (
                      <Text style={styles.serviceUsage}>Used {usageCounts[service.title]} time(s)</Text>
                    )}
                  </View>
                  <View style={styles.serviceArrow}>
                    <Text style={styles.serviceArrowText}>›</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Activity Tracking Summary */}
        <View style={styles.activityCard}>
          <Text style={styles.activityTitle}>Recent Activity</Text>
          {recentActivity.length === 0 ? (
            <Text style={styles.activityEmpty}>No activity yet</Text>
          ) : (
            recentActivity.map(item => (
              <View key={item.title} style={styles.activityRow}>
                <Text style={styles.activityName}>{item.title}</Text>
                <Text style={styles.activityCount}>{item.count}</Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  header: {
    marginBottom: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
  },
  categorySection: {
    marginBottom: 24,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
    paddingLeft: 4,
  },
  categoryItems: { backgroundColor: '#FFFFFF', borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3, borderWidth: 1, borderColor: '#D9D9D9' },
  serviceItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#D9D9D9' },
  serviceIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  serviceIconText: {
    fontSize: 24,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 14,
    color: '#666666',
  },
  serviceUsage: {
    fontSize: 12,
    color: '#28A745',
    marginTop: 4,
  },
  serviceArrow: {
    marginLeft: 8,
  },
  serviceArrowText: {
    fontSize: 24,
    color: '#CCCCCC',
    fontWeight: 'bold',
  },
  activityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
  },
  activityEmpty: {
    fontSize: 14,
    color: '#666666',
  },
  activityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  activityName: {
    fontSize: 14,
    color: '#000000',
  },
  activityCount: {
    fontSize: 14,
    color: '#28A745',
    fontWeight: '600',
  },
});

export default ServicesScreen;