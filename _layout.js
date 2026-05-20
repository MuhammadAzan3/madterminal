import { Tabs } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {

  return (

    <Tabs

      screenOptions={({ route }) => ({

        headerShown: false,

        tabBarActiveTintColor: '#2563EB',

        tabBarInactiveTintColor: '#94A3B8',

        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          elevation: 20,
          height: 65,
          paddingBottom: 10,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },

        tabBarIcon: ({ color, focused }) => {

          let iconName;

          if (route.name === 'home') {
            iconName = focused ? 'home' : 'home-outline';
          }

          if (route.name === 'explore') {
            iconName = focused ? 'search' : 'search-outline';
          }

          if (route.name === 'messages') {
            iconName = focused ? 'chatbubble' : 'chatbubble-outline';
          }

          if (route.name === 'profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return (
            <Ionicons
              name={iconName}
              size={22}
              color={color}
            />
          );

        },

      })}

    />

  );

}