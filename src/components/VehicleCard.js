import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  colors,
  spacing,
  borderRadius,
  fontSize,
  shadows,
} from '../utils/colors';

/**
 * Componente de card para exibir veículo na lista
 */
const VehicleCard = ({ vehicle, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <Text style={styles.placa}>{vehicle.placa}</Text>
        <View style={[styles.badge, { backgroundColor: getCorBadge(vehicle.cor) }]}>
          <Text style={styles.badgeText}>{vehicle.cor}</Text>
        </View>
      </View>

      <Text style={styles.title}>
        {vehicle.marca} {vehicle.modelo}
      </Text>

      <View style={styles.footer}>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Ano</Text>
          <Text style={styles.infoValue}>{String(vehicle.ano)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

/**
 * Retorna cor do badge baseada na cor do veículo
 */
const getCorBadge = (cor) => {
  const corLower = cor?.toLowerCase() || '';

  const colorMap = {
    preto: '#1f2937',
    branco: '#e5e7eb',
    prata: '#9ca3af',
    cinza: '#6b7280',
    vermelho: '#ef4444',
    azul: '#3b82f6',
    verde: '#10b981',
    amarelo: '#f59e0b',
    laranja: '#f97316',
    marrom: '#92400e',
  };

  for (const [key, value] of Object.entries(colorMap)) {
    if (corLower.includes(key)) {
      return value;
    }
  }

  return '#2563eb';
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  placa: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
    letterSpacing: 1,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  infoItem: {
    marginRight: 24,
  },
  infoLabel: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
  },
});

export default VehicleCard;
