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

const HomeScreen = () => {
  const navigation = useNavigation();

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
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.welcomeSection}>
            <Text style={styles.welcomeText}>GOOD MORNING, USER</Text>
          </View>
          <TouchableOpacity style={styles.profileIcon} onPress={() => navigation.navigate('ChangePassword' as never)}>
            <Text style={styles.profileIconText}>👤</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.notificationButton} onPress={() => navigation.navigate('Notifications' as never)}>
            <Feather name="bell" size={20} color="#000000" />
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
          
          <Text style={styles.quickSuggestionsTitle}>Quick Suggestions</Text>
          <View style={styles.suggestionsGrid}>
            <TouchableOpacity style={styles.suggestionButton}>
              <Text style={styles.suggestionText}>NIC Registration</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.suggestionButton}>
              <Text style={styles.suggestionText}>Certificate Renewal</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.suggestionButton}>
              <Text style={styles.suggestionText}>Certificate Renewal</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.suggestionButton}>
              <Text style={styles.suggestionText}>Certificate Renewal</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={styles.askGoviButton}
            onPress={() => navigation.navigate('Chat' as never)}
          >
            <Text style={styles.askGoviIcon}>💬</Text>
            <Text style={styles.askGoviButtonText}>Ask me anything about government services</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Activity */}
        <View style={styles.recentSection}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.activityCard}>
            {recentActivities.map((activity) => (
              <View key={activity.id} style={styles.activityItem}>
                <View style={styles.activityIcon}>
                  <Text style={styles.activityIconText}>{activity.icon}</Text>
                </View>
                <View style={styles.activityInfo}>
                  <Text style={styles.activityTitle}>{activity.title}</Text>
                  <Text style={styles.activitySubtitle}>{activity.subtitle}</Text>
                </View>
                <Text style={styles.activityDate}>{activity.time}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Popular Services */}
        <View style={styles.popularSection}>
          <View style={styles.popularHeader}>
            <Text style={styles.sectionTitle}>Popular Services</Text>
            <View style={styles.trendingBadge}>
              <Text style={styles.trendingIcon}>📈</Text>
              <Text style={styles.trendingText}>Most Used this Week</Text>
            </View>
          </View>
          
          {popularServices.map((service) => (
            <View key={service.id} style={styles.popularCard}>
              <View style={styles.popularIcon}>
                <Text style={styles.popularIconText}>{service.icon}</Text>
              </View>
              <View style={styles.popularInfo}>
                <Text style={styles.popularTitle}>{service.title}</Text>
                <Text style={styles.popularSubtitle}>{service.subtitle}</Text>
                <View style={styles.popularStats}>
                  <Text style={styles.popularStatLabel}>Processing Time</Text>
                  <Text style={styles.popularStatValue}>{service.processingTime}</Text>
                  <Text style={styles.popularStatLabel}>Success Rate</Text>
                  <Text style={styles.popularStatValue}>{service.successRate}</Text>
                  <Text style={styles.popularStatLabel}>Queue</Text>
                  <Text style={styles.popularStatValue}>{service.queue}</Text>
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
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 0,
  },
  welcomeSection: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    letterSpacing: 0.5,
  },
  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E5E5E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  profileIconText: {
    fontSize: 20,
  },
  notificationButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationIcon: {
    fontSize: 20,
  },
  goviSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  goviHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  goviIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E5E5E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  goviIconText: {
    fontSize: 20,
  },
  goviTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
    flex: 1,
  },
  quickSuggestionsTitle: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 12,
  },
  suggestionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  suggestionButton: {
    backgroundColor: '#F0F0F0',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  suggestionText: {
    fontSize: 12,
    color: '#666666',
  },
  askGoviButton: {
    backgroundColor: '#000000',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  askGoviIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  askGoviButtonText: {
    fontSize: 14,
    color: '#FFFFFF',
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
  },
  recentSection: {
    marginBottom: 24,
  },
  activityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityIconText: {
    fontSize: 16,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000000',
  },
  activitySubtitle: {
    fontSize: 12,
    color: '#666666',
  },
  activityDate: {
    fontSize: 12,
    color: '#666666',
  },
  popularSection: {
    marginBottom: 24,
  },
  popularHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  trendingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  trendingIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  trendingText: {
    fontSize: 10,
    color: '#666666',
  },
  popularCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  popularIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  popularIconText: {
    fontSize: 20,
  },
  popularInfo: {
    flex: 1,
  },
  popularTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 4,
  },
  popularSubtitle: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 8,
  },
  popularStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  popularStatLabel: {
    fontSize: 12,
    color: '#666666',
    marginRight: 4,
  },
  popularStatValue: {
    fontSize: 12,
    color: '#000000',
    fontWeight: '500',
    marginRight: 12,
  },
});

export default HomeScreen;