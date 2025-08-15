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
import type { RootStackScreenProps } from '../types/navigation';
import Feather from 'react-native-vector-icons/Feather';
import Header from '../components/Header';
import { commonStyles, servicesStyles, colors } from '../styles';

const ServicesScreen = () => {
  const navigation = useNavigation<RootStackScreenProps<'Main'>['navigation']>();
  const [activeTab, setActiveTab] = useState<'services' | 'active'>('services');
  const [usageCounts, setUsageCounts] = useState<Record<string, number>>({});

  const services = [
    { id: 1, title: 'DS Appointment', icon: 'clipboard' },
    { id: 2, title: 'Vehicle License Renewal', icon: 'truck' },
    { id: 3, title: 'Certified Copy', icon: 'file-text' },
    { id: 4, title: 'Traffic Fines', icon: '🚦' },
    { id: 5, title: 'Vehicle Information', icon: '📊' },
  ];

  // Mock active services data
  const activeServices = [
    {
      id: '20240725-001',
      title: 'Birth Certificate',
      status: 'Application Submitted',
      date: '2024-07-25',
      type: 'Birth Certificate',
      action: 'Download Certificate',
      actionIcon: '📥',
      statusColor: '#28A745'
    },
    {
      id: '20240720-002',
      title: 'Marriage Certificate',
      status: 'Pending Payment',
      date: '2024-07-20',
      type: 'Marriage Certificate',
      action: 'Complete Payment',
      actionIcon: '💳',
      statusColor: '#FFA500'
    },
    {
      id: '20240715-003',
      title: 'Death Certificate',
      status: 'In Progress',
      date: '2024-07-15',
      type: 'Death Certificate',
      action: 'Continue Application',
      actionIcon: '➡️',
      statusColor: '#007BFF'
    },
    {
      id: '20240710-004',
      title: 'Vehicle License Renewal',
      status: 'Under Review',
      date: '2024-07-10',
      type: 'Vehicle License',
      action: 'View Details',
      actionIcon: '👁️',
      statusColor: '#6C757D'
    }
  ];

  const handleServicePress = (serviceId: number, title: string) => {
    setUsageCounts(prev => ({ ...prev, [title]: (prev[title] || 0) + 1 }));
    switch (title) {
      case 'DS Appointment':
        navigation.navigate('DSAppointment');
        break;
      case 'Vehicle License Renewal':
        navigation.navigate('VehicleLicense');
        break;
      case 'Traffic Fines':
        navigation.navigate('TrafficFines');
        break;
      case 'Vehicle Information':
        navigation.navigate('VehicleInfo');
        break;
      case 'Certificate Copy':
        navigation.navigate('CertificateCopy');
        break;
      default:
        console.log(`Selected service: ${title} (ID: ${serviceId})`);
    }
  };

  const handleActiveServiceAction = (service: any) => {
    console.log(`Action for ${service.title}: ${service.action}`);
    // Handle different actions based on service type and status
  };

  const renderServicesTab = () => (
    <View style={servicesStyles.servicesGrid}>
      {services.map((service, index) => (
        <TouchableOpacity
          key={service.id}
          style={[
            servicesStyles.serviceCard,
            index === services.length - 1 && services.length % 2 === 1 && servicesStyles.lastCard
          ]}
          onPress={() => handleServicePress(service.id, service.title)}
        >
          <Feather 
            name={service.icon as any} 
            size={32} 
            color={colors.text} 
            style={servicesStyles.serviceIcon}
          />
          <Text style={servicesStyles.serviceTitle}>{service.title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderActiveTab = () => (
    <View style={servicesStyles.activeServicesContainer}>
      {activeServices.map((service) => (
        <TouchableOpacity
          key={service.id}
          style={servicesStyles.activeServiceCard}
          onPress={() => handleActiveServiceAction(service)}
        >
          <View style={servicesStyles.activeServiceHeader}>
            <View style={servicesStyles.activeServiceIcon}>
              <Text style={servicesStyles.serviceIcon}>{service.actionIcon}</Text>
            </View>
            <View style={servicesStyles.activeServiceInfo}>
              <Text style={servicesStyles.activeServiceTitle}>{service.title}</Text>
              <Text style={servicesStyles.activeServiceSubtitle}>{service.type} • {service.date}</Text>
            </View>
            <View style={[
              servicesStyles.activeServiceStatus,
              service.status === 'Application Submitted' && servicesStyles.statusCompleted,
              service.status === 'Pending Payment' && servicesStyles.statusPending,
              service.status === 'In Progress' && servicesStyles.statusInProgress,
              service.status === 'Under Review' && servicesStyles.statusInProgress
            ]}>
              <Text style={[
                servicesStyles.activeServiceStatusText,
                service.status === 'Application Submitted' && servicesStyles.statusTextCompleted,
                service.status === 'Pending Payment' && servicesStyles.statusTextPending,
                service.status === 'In Progress' && servicesStyles.statusTextInProgress,
                service.status === 'Under Review' && servicesStyles.statusTextInProgress
              ]}>
                {service.status}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={{
              backgroundColor: colors.backgroundLight,
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 8,
              alignSelf: 'flex-start'
            }}
            onPress={() => handleActiveServiceAction(service)}
          >
            <Text style={{ color: colors.accent, fontSize: 14, fontWeight: '600' }}>
              {service.action}
            </Text>
          </TouchableOpacity>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={commonStyles.container}>
      <Header title="Services" showProfile={true} />
      <ScrollView contentContainerStyle={[commonStyles.content, { paddingHorizontal: 16 }]}>
        <View style={servicesStyles.tabContainer}>
          <TouchableOpacity
            style={[
              servicesStyles.tab,
              activeTab === 'services' && servicesStyles.activeTab
            ]}
            onPress={() => setActiveTab('services')}
          >
            <Text style={[
              servicesStyles.tabText,
              activeTab === 'services' && servicesStyles.activeTabText
            ]}>
              Services
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              servicesStyles.tab,
              activeTab === 'active' && servicesStyles.activeTab
            ]}
            onPress={() => setActiveTab('active')}
          >
            <Text style={[
              servicesStyles.tabText,
              activeTab === 'active' && servicesStyles.activeTabText
            ]}>
              Active
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'services' ? renderServicesTab() : renderActiveTab()}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ServicesScreen;