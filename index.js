import React, {
  useEffect,
  useState
} from 'react';

import {
  View,
  Text,
  StyleSheet
} from 'react-native';

import { router } from 'expo-router';

import {
  onAuthStateChanged
} from 'firebase/auth';

import { auth } from '../lib/firebase';

export default function Splash() {

  const [dot, setDot] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setDot((prev) => (prev + 1) % 3);

    }, 400);

    setTimeout(() => {

      onAuthStateChanged(auth, (user) => {

        if (user) {

          router.replace('/(tabs)/home');

        } else {

          router.replace('/login');

        }

      });

    }, 2000);

    return () => clearInterval(interval);

  }, []);

  return (

    <View style={styles.container}>

      <View style={styles.circle}>
        <Text style={styles.icon}>🔧</Text>
      </View>

      <Text style={styles.title}>
        ToolShare
      </Text>

      <Text style={styles.subtitle}>
        Share Tools, Save Money
      </Text>

      <View style={styles.dots}>

        {[0,1,2].map((i) => (

          <View
            key={i}
            style={[
              styles.dot,
              {
                opacity: dot === i ? 1 : 0.3
              }
            ]}
          />

        ))}

      </View>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#1E3A5F',
    justifyContent: 'center',
    alignItems: 'center',
  },

  circle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 36,
  },

  title: {
    color: 'white',
    fontSize: 36,
    fontWeight: 'bold',
    marginTop: 20,
    letterSpacing: 1,
  },

  subtitle: {
    color: '#93C5FD',
    marginTop: 10,
    fontSize: 14,
  },

  dots: {
    flexDirection: 'row',
    marginTop: 30,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'white',
    marginHorizontal: 5,
  },

});