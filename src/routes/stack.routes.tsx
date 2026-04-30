

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { GalleryScreen } from '../screens/GalleryScreens';

const { Navigator, Screen } = createNativeStackNavigator();
export function StackRoutes() {
  return (
    <Navigator>
        <Screen name="Home" component={HomeScreen} />
        <Screen name="Gallery" component={GalleryScreen} />
    </Navigator>
  );
}