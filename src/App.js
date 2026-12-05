
import React from 'react';
import { View } from 'react-native';
import { useFonts } from 'expo-font';

import { SQLiteProvider } from 'expo-sqlite';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import { C } from './data';
import { StoreProvider } from './store';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { initializeDatabase } from './database/initDatabase';

import {
  Home,
  Explore,
  Favorites,
  Profile,
  Detail,
} from './screens';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const icons = {
  Home: ['home', 'home-outline'],
  Explore: ['compass', 'compass-outline'],
  Favorites: ['bookmark', 'bookmark-outline'],
  Profile: ['person', 'person-outline'],
};

function Tabs() {
  const { language, t } = useLanguage();

  const labels = {
    Home: t.home,
    Explore: t.explore,
    Favorites: t.favorites,
    Profile: t.profile,
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarStyle: {
          backgroundColor: C.surf,
          height: 80,
          borderTopWidth: 0,
          paddingTop: 8,
        },

        tabBarActiveTintColor: C.text,
        tabBarInactiveTintColor: C.sub,
        tabBarLabel: labels[route.name],

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          fontFamily:
            language === 'km' ? 'Battambang' : undefined,
        },

        tabBarIcon: ({ focused, color }) => (
          <View
            style={{
              width: 64,
              height: 32,
              borderRadius: 16,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: focused
                ? C.container
                : 'transparent',
            }}
          >
            <Ionicons
              name={icons[route.name][focused ? 0 : 1]}
              size={24}
              color={color}
            />
          </View>
        ),
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Explore" component={Explore} />
      <Tab.Screen name="Favorites" component={Favorites} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}

function AppNavigation() {
  const { language } = useLanguage();

  return (
    <NavigationContainer>
      <StatusBar style="dark" />

      <Stack.Navigator>
        <Stack.Screen
          name="Tabs"
          component={Tabs}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Detail"
          component={Detail}
          options={{
            headerStyle: { backgroundColor: C.bg },
            headerShadowVisible: false,
            headerTintColor: C.text,
            headerTitleStyle: {
              fontFamily:
                language === 'km' ? 'Battambang' : undefined,
            },
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    Battambang: require('../assets/fonts/Battambang-Regular.ttf'),
    BattambangBold: require('../assets/fonts/Battambang-Bold.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SQLiteProvider
      databaseName="techlex.db"
      onInit={initializeDatabase}
    >
      <SafeAreaProvider>
        <StoreProvider>
          <LanguageProvider>
            <AppNavigation />
          </LanguageProvider>
        </StoreProvider>
      </SafeAreaProvider>
    </SQLiteProvider>
  );
}
