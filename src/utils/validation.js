/**
 * Utilitários de validação para formulários
 */

/**
 * Valida placa de veículo (formato Mercosul e antigo)
 * Mercosul: ABC1D23
 * Antigo: ABC-1234
 */
export const validatePlaca = (placa) => {
  if (!placa || placa.trim() === '') {
    return { valid: false, message: 'Placa é obrigatória' };
  }

  // Remove espaços e hífens
  const placaLimpa = placa.replace(/[\s-]/g, '').toUpperCase();

  // Formato antigo: 3 letras + 4 números
  const formatoAntigo = /^[A-Z]{3}\d{4}$/;

  // Formato Mercosul: 3 letras + 1 número + 1 letra + 2 números
  const formatoMercosul = /^[A-Z]{3}\d[A-Z]\d{2}$/;

  if (!formatoAntigo.test(placaLimpa) && !formatoMercosul.test(placaLimpa)) {
    return {
      valid: false,
      message: 'Placa inválida. Use ABC1234 ou ABC1D23',
    };
  }

  return { valid: true, value: placaLimpa };
};

/**
 * Valida marca do veículo
 */
export const validateMarca = (marca) => {
  if (!marca || marca.trim() === '') {
    return { valid: false, message: 'Marca é obrigatória' };
  }

  if (marca.trim().length < 2) {
    return { valid: false, message: 'Marca deve ter pelo menos 2 caracteres' };
  }

  return { valid: true, value: marca.trim() };
};

/**
 * Valida modelo do veículo
 */
export const validateModelo = (modelo) => {
  if (!modelo || modelo.trim() === '') {
    return { valid: false, message: 'Modelo é obrigatório' };
  }

  if (modelo.trim().length < 2) {
    return {
      valid: false,
      message: 'Modelo deve ter pelo menos 2 caracteres',
    };
  }

  return { valid: true, value: modelo.trim() };
};

/**
 * Valida ano do veículo
 */
export const validateAno = (ano) => {
  if (!ano || ano.toString().trim() === '') {
    return { valid: false, message: 'Ano é obrigatório' };
  }

  const anoNumero = parseInt(ano, 10);
  const anoAtual = new Date().getFullYear();
  const anoMinimo = 1900;

  if (isNaN(anoNumero)) {
    return { valid: false, message: 'Ano deve ser um número válido' };
  }

  if (anoNumero < anoMinimo) {
    return { valid: false, message: `Ano deve ser maior que ${anoMinimo}` };
  }

  if (anoNumero > anoAtual + 1) {
    return {
      valid: false,
      message: `Ano não pode ser maior que ${anoAtual + 1}`,
    };
  }

  return { valid: true, value: anoNumero };
};

/**
 * Valida cor do veículo
 */
export const validateCor = (cor) => {
  if (!cor || cor.trim() === '') {
    return { valid: false, message: 'Cor é obrigatória' };
  }

  if (cor.trim().length < 3) {
    return { valid: false, message: 'Cor deve ter pelo menos 3 caracteres' };
  }

  return { valid: true, value: cor.trim() };
};

/**
 * Valida todos os campos do formulário de veículo
 */
export const validateVehicleForm = (formData) => {
  const errors = {};

  const placaValidation = validatePlaca(formData.placa);
  if (!placaValidation.valid) {
    errors.placa = placaValidation.message;
  }

  const marcaValidation = validateMarca(formData.marca);
  if (!marcaValidation.valid) {
    errors.marca = marcaValidation.message;
  }

  const modeloValidation = validateModelo(formData.modelo);
  if (!modeloValidation.valid) {
    errors.modelo = modeloValidation.message;
  }

  const anoValidation = validateAno(formData.ano);
  if (!anoValidation.valid) {
    errors.ano = anoValidation.message;
  }

  const corValidation = validateCor(formData.cor);
  if (!corValidation.valid) {
    errors.cor = corValidation.message;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
