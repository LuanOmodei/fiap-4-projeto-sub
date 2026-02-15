import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from '../screens/HomeScreen';
import VehicleFormScreen from '../screens/VehicleFormScreen';
import VehicleDetailsScreen from '../screens/VehicleDetailsScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Meus Veículos' }}
        />
        <Stack.Screen
          name="VehicleForm"
          component={VehicleFormScreen}
          options={({ route }) => ({
            title: route.params?.vehicle ? 'Editar Veículo' : 'Novo Veículo',
          })}
        />
        <Stack.Screen
          name="VehicleDetails"
          component={VehicleDetailsScreen}
          options={{ title: 'Detalhes do Veículo' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
