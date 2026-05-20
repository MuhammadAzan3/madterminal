import React, {
  useEffect,
  useState
} from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert
} from 'react-native';

import {
  collection,
  getDocs
} from 'firebase/firestore';

import { db } from '../../lib/firebase';

import { seedTools } from '../../lib/seedData';

export default function Home() {

  const [tools, setTools] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    loadTools();

  }, []);

  const loadTools = async () => {

    await seedTools();

    const snapshot = await getDocs(
      collection(db, 'tools')
    );

    const data = [];

    snapshot.forEach((doc) => {

      data.push({
        id: doc.id,
        ...doc.data(),
      });

    });

    setTools(data);

    setLoading(false);

  };

  if (loading) {

    return (

      <View style={styles.loader}>

        <ActivityIndicator
          size='large'
          color='#2563EB'
        />

      </View>

    );

  }

  return (

    <View style={styles.container}>

      <Text style={styles.greet}>
        Good Morning! 👋
      </Text>

      <Text style={styles.name}>
        Hamad Khan
      </Text>

      <Text style={styles.heading}>
        Available Tools
      </Text>

      <FlatList
        data={tools}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (

          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              Alert.alert(
                'Success',
                `Booking request sent for ${item.name}!`
              )
            }
          >

            <View style={styles.emojiBox}>

              <Text style={styles.emoji}>
                {item.emoji}
              </Text>

            </View>

            <View style={{ flex: 1 }}>

              <Text style={styles.tool}>
                {item.name}
              </Text>

              <Text style={styles.category}>
                {item.category}
              </Text>

              <Text style={styles.rating}>
                ⭐ {item.rating}
              </Text>

              <Text style={styles.price}>
                ${item.price}/day
              </Text>

            </View>

          </TouchableOpacity>

        )}
      />

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
  },

  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  greet: {
    color: '#64748B',
    marginTop: 50,
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 5,
  },

  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 20,
  },

  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    elevation: 3,
  },

  emojiBox: {
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  emoji: {
    fontSize: 36,
  },

  tool: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  category: {
    color: '#64748B',
    marginTop: 5,
  },

  rating: {
    marginTop: 5,
  },

  price: {
    color: '#2563EB',
    fontWeight: 'bold',
    marginTop: 8,
  },

});