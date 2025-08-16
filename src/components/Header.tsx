import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
import type { RootStackScreenProps } from '../types/navigation';
import { headerStyles, colors } from '../styles';

type HeaderProps = {
  title: string;
  showBack?: boolean;
  showNotification?: boolean;
  showProfile?: boolean;
};

const Header: React.FC<HeaderProps> = ({ title, showBack = true, showNotification = true, showProfile = false }) => {
  const navigation = useNavigation<RootStackScreenProps<any>['navigation']>();

  return (
    <View style={headerStyles.container}>
      {/* Left */}
      <View style={headerStyles.leftSection}>
        {showBack ? (
          <TouchableOpacity onPress={() => navigation.goBack()} style={headerStyles.iconButton}>
            <Text style={headerStyles.iconText}>‹</Text>
          </TouchableOpacity>
        ) : (
          <View style={headerStyles.iconButton} />
        )}
        {showProfile && (
          <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={headerStyles.profileButton}>
            <Feather name="user" size={24} color={colors.text} />
          </TouchableOpacity>
        )}
      </View>

      {/* Center */}
      <View style={headerStyles.center}>
        <Text style={headerStyles.title}>{title}</Text>
      </View>

      {/* Right */}
      <View style={headerStyles.sideFixed}>
        {showNotification ? (
          <TouchableOpacity onPress={() => navigation.navigate('Notifications')} style={headerStyles.iconButton}>
            <Feather name="bell" size={20} color={colors.text} />
          </TouchableOpacity>
        ) : (
          <View style={headerStyles.iconButton} />
        )}
      </View>
    </View>
  );
};


export default Header;

