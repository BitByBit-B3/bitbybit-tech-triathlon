import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';

type HeaderProps = {
  title: string;
  showBack?: boolean;
  showNotification?: boolean;
};

const Header: React.FC<HeaderProps> = ({ title, showBack = true, showNotification = true }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Left */}
      <View style={styles.sideFixed}>
        {showBack ? (
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
            <Text style={styles.iconText}>‹</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.iconButton} />
        )}
      </View>

      {/* Center */}
      <View style={styles.center}>
        <Text style={styles.title}>{title}</Text>
      </View>

      {/* Right */}
      <View style={styles.sideFixed}>
        {showNotification ? (
          <TouchableOpacity onPress={() => navigation.navigate('Notifications' as never)} style={styles.iconButton}>
            <Feather name="bell" size={20} color="#000000" />
          </TouchableOpacity>
        ) : (
          <View style={styles.iconButton} />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: 12,
    paddingBottom: 12,
    backgroundColor: 'transparent',
  },
  sideFixed: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 28,
    color: '#000000',
    fontWeight: 'bold',
  },
  
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
  },
});

export default Header;

