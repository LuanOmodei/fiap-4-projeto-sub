import api from './api';

/**
 * Serviço para gerenciar operações CRUD de veículos
 */
const vehicleService = {
  /**
   * Busca todos os veículos
   * @returns {Promise<Array>} Lista de veículos
   */
  getAllVehicles: async () => {
    try {
      const response = await api.get('/vehicles');
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar veículos:', error);
      throw error;
    }
  },

  /**
   * Busca um veículo por ID
   * @param {string|number} id - ID do veículo
   * @returns {Promise<Object>} Dados do veículo
   */
  getVehicleById: async (id) => {
    try {
      const response = await api.get(`/vehicles/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Erro ao buscar veículo ${id}:`, error);
      throw error;
    }
  },

  /**
   * Cria um novo veículo
   * @param {Object} vehicleData - Dados do veículo
   * @returns {Promise<Object>} Veículo criado
   */
  createVehicle: async (vehicleData) => {
    try {
      const response = await api.post('/vehicles', vehicleData);
      return response.data;
    } catch (error) {
      console.error('Erro ao criar veículo:', error);
      throw error;
    }
  },

  /**
   * Atualiza um veículo existente
   * @param {string|number} id - ID do veículo
   * @param {Object} vehicleData - Novos dados do veículo
   * @returns {Promise<Object>} Veículo atualizado
   */
  updateVehicle: async (id, vehicleData) => {
    try {
      const response = await api.put(`/vehicles/${id}`, vehicleData);
      return response.data;
    } catch (error) {
      console.error(`Erro ao atualizar veículo ${id}:`, error);
      throw error;
    }
  },

  /**
   * Deleta um veículo
   * @param {string|number} id - ID do veículo
   * @returns {Promise<void>}
   */
  deleteVehicle: async (id) => {
    try {
      await api.delete(`/vehicles/${id}`);
    } catch (error) {
      console.error(`Erro ao deletar veículo ${id}:`, error);
      throw error;
    }
  },

  /**
   * Busca veículos com filtros
   * @param {Object} filters - Filtros a serem aplicados
   * @returns {Promise<Array>} Lista de veículos filtrados
   */
  filterVehicles: async (filters) => {
    try {
      const params = new URLSearchParams();

      if (filters.marca) {
        params.append('marca', filters.marca);
      }
      if (filters.ano) {
        params.append('ano', filters.ano);
      }
      if (filters.cor) {
        params.append('cor', filters.cor);
      }

      const response = await api.get(`/vehicles?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao filtrar veículos:', error);
      throw error;
    }
  },
};

export default vehicleService;
