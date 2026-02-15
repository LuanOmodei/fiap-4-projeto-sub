import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import vehicleService from '../services/vehicleService';
import { validateVehicleForm } from '../utils/validation';

const VehicleFormScreen = ({ route, navigation }) => {
  const { vehicle } = route.params || {};
  const isEditing = !!vehicle;

  const [formData, setFormData] = useState({
    placa: '',
    marca: '',
    modelo: '',
    ano: '',
    cor: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (vehicle) {
      setFormData({
        placa: vehicle.placa || '',
        marca: vehicle.marca || '',
        modelo: vehicle.modelo || '',
        ano: vehicle.ano?.toString() || '',
        cor: vehicle.cor || '',
      });
    }
  }, [vehicle]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: null,
      }));
    }
  };

  const handleSubmit = async () => {
    const validation = validateVehicleForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      Alert.alert('Erro de Validação', 'Por favor, corrija os erros no formulário');
      return;
    }

    try {
      setLoading(true);

      const vehicleData = {
        ...formData,
        ano: parseInt(formData.ano, 10),
        placa: formData.placa.toUpperCase(),
      };

      if (isEditing) {
        await vehicleService.updateVehicle(vehicle.id, vehicleData);
        Alert.alert('Sucesso', 'Veículo atualizado com sucesso!');
      } else {
        await vehicleService.createVehicle(vehicleData);
        Alert.alert('Sucesso', 'Veículo cadastrado com sucesso!');
      }

      navigation.goBack();
    } catch (error) {
      console.error('Erro ao salvar veículo:', error);
      Alert.alert('Erro', 'Não foi possível salvar o veículo. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  const renderInput = (label, value, onChangeText, options = {}) => (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ fontSize: 14, color: '#333', marginBottom: 4 }}>
        {label}
      </Text>
      <TextInput
        style={{
          backgroundColor: 'white',
          borderWidth: 1,
          borderColor: errors[options.field] ? '#ef4444' : '#e0e0e0',
          padding: 12,
          fontSize: 16,
          color: '#333',
        }}
        value={value}
        onChangeText={onChangeText}
        placeholder={options.placeholder}
        placeholderTextColor="#999"
        autoCapitalize={options.autoCapitalize || 'sentences'}
        maxLength={options.maxLength}
        keyboardType={options.keyboardType || 'default'}
      />
      {errors[options.field] && (
        <Text style={{ color: '#ef4444', fontSize: 12, marginTop: 4 }}>
          {errors[options.field]}
        </Text>
      )}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#f5f5f5' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={100}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 20 }}
        keyboardShouldPersistTaps="handled"
      >
        {renderInput(
          'Placa *',
          formData.placa,
          (value) => handleInputChange('placa', value),
          {
            field: 'placa',
            placeholder: 'ABC1234 ou ABC1D23',
            autoCapitalize: 'characters',
            maxLength: 7,
          }
        )}

        {renderInput(
          'Marca *',
          formData.marca,
          (value) => handleInputChange('marca', value),
          {
            field: 'marca',
            placeholder: 'Ex: Toyota, Honda, Ford',
            autoCapitalize: 'words',
          }
        )}

        {renderInput(
          'Modelo *',
          formData.modelo,
          (value) => handleInputChange('modelo', value),
          {
            field: 'modelo',
            placeholder: 'Ex: Corolla, Civic, Fusion',
            autoCapitalize: 'words',
          }
        )}

        {renderInput(
          'Ano *',
          formData.ano,
          (value) => handleInputChange('ano', value),
          {
            field: 'ano',
            placeholder: 'Ex: 2020',
            keyboardType: 'numeric',
            maxLength: 4,
          }
        )}

        {renderInput(
          'Cor *',
          formData.cor,
          (value) => handleInputChange('cor', value),
          {
            field: 'cor',
            placeholder: 'Ex: Preto, Branco, Prata',
            autoCapitalize: 'words',
          }
        )}

        <View style={{ marginTop: 20 }}>
          <TouchableOpacity
            style={{
              backgroundColor: loading ? '#ccc' : '#2563eb',
              padding: 14,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 12,
            }}
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={{ color: 'white', fontSize: 16 }}>
                {isEditing ? 'Atualizar' : 'Cadastrar'}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              backgroundColor: 'white',
              borderWidth: 1,
              borderColor: '#2563eb',
              padding: 14,
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onPress={handleCancel}
            disabled={loading}
          >
            <Text style={{ color: '#2563eb', fontSize: 16 }}>
              Cancelar
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default VehicleFormScreen;
