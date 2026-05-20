import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import {
  signOut
} from 'firebase/auth';

import { auth } from '../../lib/firebase';

import { router } from 'expo-router';

export default function Profile() {

  const handleLogout = async () => {

    await signOut(auth);

    router.replace('/login');

  };

  return (

    <View style={styles.container}>

      <View style={styles.top}>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>H</Text>
        </View>

        <Text style={styles.name}>
          Hamad Khan
        </Text>

        <Text style={styles.email}>
          toolshare@gmail.com
        </Text>

      </View>

      <TouchableOpacity
        style={styles.logout}
        onPress={handleLogout}
      >

        <Text style={styles.logoutText}>
          Logout
        </Text>

      </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  top: {
    backgroundColor: '#2563EB',
    height: 260,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#2563EB',
    fontSize: 36,
    fontWeight: 'bold',
  },

  name: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 20,
  },

  email: {
    color: 'white',
    opacity: 0.8,
    marginTop: 8,
  },

  logout: {
    borderWidth: 1,
    borderColor: '#EF4444',
    margin: 20,
    borderRadius: 12,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },

  logoutText: {
    color: '#EF4444',
    fontWeight: 'bold',
  },

});