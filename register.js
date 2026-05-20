import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import {
  createUserWithEmailAndPassword
} from 'firebase/auth';

import {
  doc,
  setDoc
} from 'firebase/firestore';

import { auth, db } from '../lib/firebase';

import { router } from 'expo-router';

export default function Register() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {

    if (password !== confirm) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    try {

      setLoading(true);

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      await setDoc(
        doc(db, 'users', userCredential.user.uid),
        {
          name,
          email,
        }
      );

      router.replace('/(tabs)/home');

    } catch (e) {

      Alert.alert('Error', e.message);

    } finally {

      setLoading(false);

    }

  };

  return (

    <View style={styles.container}>

      <View style={styles.top}>

        <Text style={styles.heading}>
          Create Account
        </Text>

        <Text style={styles.sub}>
          Join ToolShare today
        </Text>

      </View>

      <View style={styles.card}>

        {[
          ['Name', name, setName, 'person-outline'],
          ['Email', email, setEmail, 'mail-outline'],
          ['Password', password, setPassword, 'lock-closed-outline'],
          ['Confirm Password', confirm, setConfirm, 'lock-closed-outline'],
        ].map((item, index) => (

          <View key={index}>

            <Text style={styles.label}>
              {item[0]}
            </Text>

            <View style={styles.inputBox}>

              <Ionicons
                name={item[3]}
                size={20}
                color='#2563EB'
              />

              <TextInput
                placeholder={item[0]}
                secureTextEntry={
                  item[0].includes('Password')
                }
                style={styles.input}
                value={item[1]}
                onChangeText={item[2]}
              />

            </View>

          </View>

        ))}

        <TouchableOpacity
          style={styles.button}
          onPress={handleRegister}
        >

          {loading ? (
            <ActivityIndicator color='white' />
          ) : (
            <Text style={styles.btnText}>
              Create Account
            </Text>
          )}

        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push('/login')}
        >

          <Text style={styles.link}>
            Already have account? Sign In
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
    height: '30%',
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
    marginTop: -30,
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
    textAlign: 'center',
    color: '#2563EB',
    marginTop: 20,
  },

});