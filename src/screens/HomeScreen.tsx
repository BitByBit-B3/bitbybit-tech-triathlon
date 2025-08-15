import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import { 
  commonStyles, 
  headerStyles, 
  cardStyles, 
  colors, 
  spacing, 
  typography,
  borderRadius 
} from '../styles';

const HomeScreen = () => {
  const navigation = useNavigation();

  const quickSuggestions = [
    { id: 1, title: 'DS Appointment', screen: 'DSAppointment' },
    { id: 2, title: 'Vehicle License Renewal', screen: 'VehicleLicense' },
    { id: 3, title: 'Certificate Copy', screen: 'CertificateCopy' },
    { id: 4, title: 'Traffic Fines', screen: 'TrafficFines' },
    { id: 5, title: 'Vehicle Information', screen: 'VehicleInfo' },
  ];

  const handleQuickSuggestionPress = (screen: string) => {
    navigation.navigate(screen as never);
  };

  const recentActivities = [
    {
      id: 1,
      title: 'Birth Certificate Ready',
      subtitle: 'BC20250805',
      time: '2 hours ago',
      status: 'completed',
      icon: '✅',
    },
    {
      id: 2,
      title: 'Birth Certificate Processing',
      subtitle: 'BC20250804',
      time: '1 day ago',
      status: 'processing',
      icon: '🕒',
    },
    {
      id: 3,
      title: 'Birth Certificate Applied',
      subtitle: 'BC20250803',
      time: '2 days ago',
      status: 'applied',
      icon: '⭕',
    },
    {
      id: 4,
      title: 'Marriage Cert. Applied',
      subtitle: 'BC20250802',
      time: '3 days ago',
      status: 'applied',
      icon: '⭕',
    },
  ];

  const popularServices = [
    {
      id: 1,
      title: 'Birth Certificate',
      subtitle: 'Digital Certificate',
      processingTime: '2 - 3 hours',
      successRate: '98 %',
      queue: 'Low',
      icon: '📋',
    },
    {
      id: 2,
      title: 'NIC Registration',
      subtitle: 'Digital Certificate',
      processingTime: '1 - 2 days',
      successRate: '95 %',
      queue: 'Medium',
      icon: '📋',
    },
    {
      id: 3,
      title: 'Birth Certificate',
      subtitle: 'Digital Certificate',
      processingTime: '2 - 3 hours',
      successRate: '98 %',
      queue: 'Low',
      icon: '📋',
    },
  ];

  return (
    <SafeAreaView style={commonStyles.container}>
      <ScrollView contentContainerStyle={commonStyles.scrollContent}>
        {/* Header */}
        <View style={headerStyles.container}>
          <TouchableOpacity style={headerStyles.profileButton} onPress={() => navigation.navigate('Profile' as never)}>
            <Feather name="user" size={24} color={colors.text} />
          </TouchableOpacity>
          <View style={headerStyles.welcomeSection}>
            <Text style={headerStyles.welcomeTitle}>GOOD MORNING, USER</Text>
          </View>
          <TouchableOpacity style={headerStyles.iconButton} onPress={() => navigation.navigate('Notifications' as never)}>
            <Feather name="bell" size={20} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Govi Assistant Section */}
        <View style={styles.goviSection}>
          <View style={styles.goviHeader}>
            <View style={styles.goviIcon}>
              <Text style={styles.goviIconText}>🤖</Text>
            </View>
            <Text style={styles.goviTitle}>Meet Govi, your assistant</Text>
          </View>
        </View>

        {/* Quick Suggestions */}
        <View style={styles.quickSuggestionsSection}>
          <Text style={styles.sectionTitle}>Quick Suggestions</Text>
          <View style={styles.quickSuggestionsGrid}>
            {quickSuggestions.map((suggestion) => (
              <TouchableOpacity 
                key={suggestion.id}
                style={styles.suggestionButton} 
                onPress={() => handleQuickSuggestionPress(suggestion.screen)}
              >
                <Text style={styles.suggestionButtonText}>{suggestion.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Ask Anything Section */}
        <TouchableOpacity style={styles.askAnythingSection} onPress={() => navigation.navigate('Chat' as never)}>
          <Text style={styles.askAnythingText}>Ask me anything about government services</Text>
        </TouchableOpacity>

        {/* Recent Activities */}
        <View style={styles.recentActivitiesSection}>
          <Text style={styles.sectionTitle}>Recent Activities</Text>
          <View style={cardStyles.listCard}>
            {recentActivities.map((activity, index) => (
              <View key={activity.id} style={[
                cardStyles.listItem,
                index === recentActivities.length - 1 && cardStyles.listItemLast
              ]}>
                <View style={cardStyles.listItemIcon}>
                  <Text style={cardStyles.listItemIconText}>{activity.icon}</Text>
                </View>
                <View style={cardStyles.listItemInfo}>
                  <Text style={cardStyles.listItemTitle}>{activity.title}</Text>
                  <Text style={cardStyles.listItemSubtitle}>{activity.subtitle}</Text>
                  <Text style={cardStyles.listItemMeta}>{activity.time}</Text>
                </View>
                <View style={[
                  cardStyles.statusBadge,
                  activity.status === 'completed' && cardStyles.statusSuccess,
                  activity.status === 'processing' && cardStyles.statusPending,
                  activity.status === 'applied' && cardStyles.statusPending
                ]}>
                  <Text style={[
                    cardStyles.statusText,
                    activity.status === 'completed' && cardStyles.statusTextSuccess,
                    (activity.status === 'processing' || activity.status === 'applied') && cardStyles.statusTextPending
                  ]}>
                    {activity.status}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Popular Services */}
        <View style={styles.popularServicesSection}>
          <Text style={styles.sectionTitle}>Popular Services</Text>
          {popularServices.map((service) => (
            <View key={service.id} style={cardStyles.card}>
              <View style={styles.serviceHeader}>
                <View style={styles.serviceIcon}>
                  <Text style={styles.serviceIconText}>{service.icon}</Text>
                </View>
                <View style={styles.serviceInfo}>
                  <Text style={cardStyles.cardTitle}>{service.title}</Text>
                  <Text style={cardStyles.cardContent}>{service.subtitle}</Text>
                </View>
              </View>
              <View style={styles.serviceStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Processing Time</Text>
                  <Text style={styles.statValue}>{service.processingTime}</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Success Rate</Text>
                  <Text style={styles.statValue}>{service.successRate}</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Queue</Text>
                  <Text style={styles.statValue}>{service.queue}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  goviSection: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  goviHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goviIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  goviIconText: {
    fontSize: 20,
  },
  goviTitle: {
    ...typography.h5,
    color: colors.text,
  },
  quickSuggestionsSection: {
    borderRadius: borderRadius.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.black,
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
  },
  quickSuggestionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  suggestionButton: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  suggestionButtonText: {
    ...typography.body,
    color: colors.text,
    fontSize: 14,
  },
  askAnythingSection: {
    backgroundColor: colors.black,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  askAnythingText: {
    ...typography.body,
    color: colors.white,
    textAlign: 'center',
  },
  sectionTitle: {
    ...typography.h4,
    marginBottom: spacing.md,
    marginHorizontal: spacing.lg,
  },
  recentActivitiesSection: {
    marginBottom: spacing.xl,
  },
  popularServicesSection: {
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  serviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  serviceIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  serviceIconText: {
    fontSize: 24,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  statValue: {
    ...typography.label,
    color: colors.text,
  },
});

export default HomeScreen;