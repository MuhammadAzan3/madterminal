import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import {
  signInWithEmailAndPassword
} from 'firebase/auth';

import { auth } from '../lib/firebase';

import { router } from 'expo-router';

export default function Login() {

  const [email, setEmail] = useState('');

  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {

    try {

      setLoading(true);

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      router.replace('/(tabs)/home');

    } catch (e) {

      Alert.alert('Login Error', e.message);

    } finally {

      setLoading(false);

    }

  };

  return (

    <View style={styles.container}>

      <View style={styles.top}>

        <Text style={styles.heading}>
          Welcome Back
        </Text>

        <Text style={styles.sub}>
          Sign in to continue
        </Text>

      </View>

      <View style={styles.card}>

        <Text style={styles.label}>
          Email
        </Text>

        <View style={styles.inputBox}>

          <Ionicons
            name='person-outline'
            size={20}
            color='#2563EB'
          />

          <TextInput
            placeholder='Enter email'
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />

        </View>

        <Text style={styles.label}>
          Password
        </Text>

        <View style={styles.inputBox}>

          <Ionicons
            name='lock-closed-outline'
            size={20}
            color='#2563EB'
          />

          <TextInput
            placeholder='Enter password'
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />

        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
        >

          {loading ? (
            <ActivityIndicator color='white' />
          ) : (
            <Text style={styles.btnText}>
              Sign In
            </Text>
          )}

        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push('/register')}
        >

          <Text style={styles.link}>
            Create new account
          </Text>

        </TouchableOpacity>

      </View>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  top: {
    height: '35%',
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },

  heading: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },

  sub: {
    color: 'white',
    marginTop: 10,
  },

  card: {
    flex: 1,
    backgroundColor: 'white',
    marginTop: -40,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
  },

  label: {
    color: '#64748B',
    marginBottom: 8,
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 20,
  },

  input: {
    flex: 1,
    padding: 14,
  },

  button: {
    backgroundColor: '#2563EB',
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  btnText: {
    color: 'white',
    fontWeight: 'bold',
  },

  link: {
    color: '#2563EB',
    textAlign: 'center',
    marginTop: 20,
  },

});