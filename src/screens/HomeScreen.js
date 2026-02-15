import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Text,
  TextInput,
  Alert,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import vehicleService from '../services/vehicleService';

const HomeScreen = ({ navigation }) => {
  const [vehicles, setVehicles] = useState([]);
  const [filteredVehicles, setFilteredVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filterMarca, setFilterMarca] = useState('');
  const [filterAno, setFilterAno] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    loadVehicles();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadVehicles();
    }, [])
  );

  useEffect(() => {
    applyFilters();
  }, [vehicles, searchText, filterMarca, filterAno]);

  const loadVehicles = async () => {
    try {
      setLoading(true);
      const data = await vehicleService.getAllVehicles();
      setVehicles(data);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os veículos. Verifique se o JSON Server está rodando.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadVehicles();
  };

  const applyFilters = () => {
    let filtered = [...vehicles];

    if (searchText) {
      const search = searchText.toLowerCase();
      filtered = filtered.filter(
        (vehicle) =>
          vehicle.placa?.toLowerCase().includes(search) ||
          vehicle.marca?.toLowerCase().includes(search) ||
          vehicle.modelo?.toLowerCase().includes(search)
      );
    }

    if (filterMarca) {
      filtered = filtered.filter(
        (vehicle) => vehicle.marca?.toLowerCase() === filterMarca.toLowerCase()
      );
    }

    if (filterAno) {
      filtered = filtered.filter((vehicle) => vehicle.ano?.toString() === filterAno);
    }

    setFilteredVehicles(filtered);
  };

  const clearFilters = () => {
    setSearchText('');
    setFilterMarca('');
    setFilterAno('');
  };

  const handleVehiclePress = (vehicle) => {
    navigation.navigate('VehicleDetails', { vehicle });
  };

  const handleAddVehicle = () => {
    navigation.navigate('VehicleForm');
  };

  const renderVehicleItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => handleVehiclePress(item)}
      style={{
        backgroundColor: 'white',
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#e0e0e0',
      }}
    >
      <Text style={{ fontSize: 18, color: '#2563eb' }}>{item.placa}</Text>
      <Text style={{ fontSize: 16, color: '#333' }}>
        {item.marca} {item.modelo}
      </Text>
      <Text style={{ fontSize: 14, color: '#666' }}>{item.ano} - {item.cor}</Text>
    </TouchableOpacity>
  );

  if (loading && vehicles.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Carregando...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <FlatList
        data={filteredVehicles}
        renderItem={renderVehicleItem}
        keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
        contentContainerStyle={{ padding: 16 }}
        ListHeaderComponent={
          <View style={{ marginBottom: 16 }}>
            <TextInput
              style={{
                backgroundColor: 'white',
                padding: 12,
                marginBottom: 8,
                borderWidth: 1,
                borderColor: '#e0e0e0',
              }}
              placeholder="Buscar..."
              value={searchText}
              onChangeText={setSearchText}
            />

            <TouchableOpacity
              style={{
                backgroundColor: 'white',
                padding: 12,
                marginBottom: 8,
                borderWidth: 1,
                borderColor: '#e0e0e0',
              }}
              onPress={() => setShowFilters(!showFilters)}
            >
              <Text>{showFilters ? 'Ocultar Filtros' : 'Mostrar Filtros'}</Text>
            </TouchableOpacity>

            {showFilters && (
              <View style={{ backgroundColor: 'white', padding: 16, marginBottom: 8 }}>
                <TextInput
                  style={{
                    backgroundColor: '#f9f9f9',
                    padding: 12,
                    marginBottom: 8,
                    borderWidth: 1,
                    borderColor: '#e0e0e0',
                  }}
                  placeholder="Marca"
                  value={filterMarca}
                  onChangeText={setFilterMarca}
                />

                <TextInput
                  style={{
                    backgroundColor: '#f9f9f9',
                    padding: 12,
                    marginBottom: 12,
                    borderWidth: 1,
                    borderColor: '#e0e0e0',
                  }}
                  placeholder="Ano"
                  value={filterAno}
                  onChangeText={setFilterAno}
                  keyboardType="numeric"
                />

                <TouchableOpacity
                  style={{
                    backgroundColor: 'white',
                    padding: 12,
                    borderWidth: 1,
                    borderColor: '#2563eb',
                  }}
                  onPress={clearFilters}
                >
                  <Text style={{ color: '#2563eb', textAlign: 'center' }}>Limpar Filtros</Text>
                </TouchableOpacity>
              </View>
            )}

            <Text style={{ textAlign: 'center', marginBottom: 8 }}>
              {filteredVehicles.length} veículo(s)
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 }}>
            <Text style={{ fontSize: 48, marginBottom: 16 }}>🚗</Text>
            <Text style={{ fontSize: 18, marginBottom: 8, textAlign: 'center' }}>
              Nenhum veículo encontrado
            </Text>
            <TouchableOpacity
              style={{
                backgroundColor: '#2563eb',
                padding: 12,
                marginTop: 16,
              }}
              onPress={searchText || filterMarca || filterAno ? clearFilters : handleAddVehicle}
            >
              <Text style={{ color: 'white', textAlign: 'center' }}>
                {searchText || filterMarca || filterAno ? 'Limpar Filtros' : 'Adicionar Veículo'}
              </Text>
            </TouchableOpacity>
          </View>
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />

      <TouchableOpacity
        style={{
          position: 'absolute',
          right: 20,
          bottom: 20,
          width: 56,
          height: 56,
          backgroundColor: '#2563eb',
          justifyContent: 'center',
          alignItems: 'center',
        }}
        onPress={handleAddVehicle}
      >
        <Text style={{ fontSize: 28, color: 'white' }}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;
