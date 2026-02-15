import React from 'react';
import { View, Text, ScrollView, Alert, TouchableOpacity } from 'react-native';
import vehicleService from '../services/vehicleService';

const VehicleDetailsScreen = ({ route, navigation }) => {
  const { vehicle } = route.params;

  const handleEdit = () => {
    navigation.navigate('VehicleForm', { vehicle });
  };

  const handleDelete = () => {
    Alert.alert(
      'Confirmar exclusão',
      `Deseja realmente excluir o veículo ${vehicle.placa}?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await vehicleService.deleteVehicle(vehicle.id);
              Alert.alert('Sucesso', 'Veículo excluído com sucesso!');
              navigation.goBack();
            } catch (error) {
              console.error('Erro ao excluir veículo:', error);
              Alert.alert('Erro', 'Não foi possível excluir o veículo');
            }
          },
        },
      ]
    );
  };

  const InfoRow = ({ label, value }) => (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
      }}
    >
      <Text style={{ fontSize: 14, color: '#666' }}>{label}</Text>
      <Text style={{ fontSize: 16, color: '#333' }}>{value}</Text>
    </View>
  );

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#f5f5f5' }}
      contentContainerStyle={{ padding: 20 }}
    >
      <View
        style={{
          backgroundColor: 'white',
          padding: 20,
          borderWidth: 1,
          borderColor: '#e0e0e0',
        }}
      >
        <View style={{ alignItems: 'center', marginBottom: 16 }}>
          <Text style={{ fontSize: 28, color: '#2563eb' }}>
            {vehicle.placa}
          </Text>
        </View>

        <View style={{ height: 1, backgroundColor: '#e0e0e0', marginVertical: 16 }} />

        <InfoRow label="Marca" value={vehicle.marca} />
        <InfoRow label="Modelo" value={vehicle.modelo} />
        <InfoRow label="Ano" value={vehicle.ano?.toString()} />
        <InfoRow label="Cor" value={vehicle.cor} />
      </View>

      {vehicle.id && (
        <View
          style={{
            backgroundColor: '#f9f9f9',
            padding: 12,
            marginTop: 16,
            alignItems: 'center',
            borderWidth: 1,
            borderColor: '#e0e0e0',
          }}
        >
          <Text style={{ fontSize: 12, color: '#666' }}>ID: {vehicle.id}</Text>
        </View>
      )}

      <View style={{ marginTop: 24 }}>
        <TouchableOpacity
          style={{
            backgroundColor: '#2563eb',
            padding: 14,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 12,
          }}
          onPress={handleEdit}
        >
          <Text style={{ color: 'white', fontSize: 16 }}>
            Editar Veículo
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            backgroundColor: '#ef4444',
            padding: 14,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 12,
          }}
          onPress={handleDelete}
        >
          <Text style={{ color: 'white', fontSize: 16 }}>
            Excluir Veículo
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default VehicleDetailsScreen;
