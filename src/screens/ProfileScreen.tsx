import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  Alert 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Header from '../components/Header';
import { 
  commonStyles, 
  cardStyles, 
  colors, 
  spacing, 
  typography,
  borderRadius 
} from '../styles';

const ProfileScreen = () => {
  const navigation = useNavigation();

  const handleSave = () => {
    Alert.alert('Success', 'Profile updated successfully!');
    // Navigate back to settings or previous screen
    navigation.goBack();
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      <Header title="PROFILE" showNotification={false} />
      <ScrollView contentContainerStyle={commonStyles.content}>

        {/* Profile Avatar Section */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Feather name="user" size={32} color={colors.textSecondary} />
          </View>
          <Text style={styles.userName}>Arun Silva</Text>
          <Text style={styles.userEmail}>arun.silva@email.com</Text>
        </View>

        {/* Profile Information */}
        <View style={styles.infoSection}>
          <View style={styles.infoItem}>
            <View style={styles.iconContainer}>
              <Feather name="credit-card" size={20} color={colors.textSecondary} />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>NIC Number</Text>
              <Text style={styles.infoValue}>198501010000</Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <View style={styles.iconContainer}>
              <Feather name="phone" size={20} color={colors.textSecondary} />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Contact Number</Text>
              <Text style={styles.infoValue}>+94 77 123 4567</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionSection}>
          <TouchableOpacity 
            style={styles.editButton}
            onPress={() => navigation.navigate('UpdateProfile' as never)}
          >
            <View style={styles.iconContainer}>
              <Feather name="edit" size={20} color={colors.textSecondary} />
            </View>
            <Text style={styles.actionText}>Edit Profile</Text>
            <Feather name="chevron-right" size={20} color={colors.gray} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.editButton}
            onPress={() => navigation.navigate('ChangePassword' as never)}
          >
            <View style={styles.iconContainer}>
              <Feather name="lock" size={20} color={colors.textSecondary} />
            </View>
            <Text style={styles.actionText}>Change Password</Text>
            <Feather name="chevron-right" size={20} color={colors.gray} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  avatarSection: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    margin: spacing.lg,
    alignItems: 'center',
    ...commonStyles.shadow,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  userName: {
    ...typography.h4,
    marginBottom: spacing.xs,
  },
  userEmail: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  infoSection: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  infoItem: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    ...commonStyles.shadowLight,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  infoValue: {
    ...typography.label,
    color: colors.text,
  },
  actionSection: {
    marginHorizontal: spacing.lg,
  },
  editButton: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    ...commonStyles.shadowLight,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  actionText: {
    ...typography.label,
    color: colors.text,
    flex: 1,
    marginLeft: spacing.md,
  },
});

export default ProfileScreen;