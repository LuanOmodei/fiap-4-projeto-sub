import {
  validatePlaca,
  validateMarca,
  validateModelo,
  validateAno,
  validateCor,
  validateVehicleForm,
} from '../src/utils/validation';

describe('Validation Utils', () => {
  describe('validatePlaca', () => {
    it('should accept valid plate in old format', () => {
      const result = validatePlaca('ABC1234');
      expect(result.valid).toBe(true);
      expect(result.value).toBe('ABC1234');
    });

    it('should accept valid plate in Mercosul format', () => {
      const result = validatePlaca('ABC1D23');
      expect(result.valid).toBe(true);
      expect(result.value).toBe('ABC1D23');
    });

    it('should normalize plate to uppercase', () => {
      const result = validatePlaca('abc1234');
      expect(result.valid).toBe(true);
      expect(result.value).toBe('ABC1234');
    });

    it('should reject empty plate', () => {
      const result = validatePlaca('');
      expect(result.valid).toBe(false);
      expect(result.message).toContain('obrigatória');
    });

    it('should reject invalid format', () => {
      const result = validatePlaca('INVALID');
      expect(result.valid).toBe(false);
      expect(result.message).toContain('inválida');
    });
  });

  describe('validateMarca', () => {
    it('should accept valid brand', () => {
      const result = validateMarca('Toyota');
      expect(result.valid).toBe(true);
      expect(result.value).toBe('Toyota');
    });

    it('should reject empty brand', () => {
      const result = validateMarca('');
      expect(result.valid).toBe(false);
      expect(result.message).toContain('obrigatória');
    });

    it('should reject too short brand', () => {
      const result = validateMarca('A');
      expect(result.valid).toBe(false);
      expect(result.message).toContain('2 caracteres');
    });

    it('should trim whitespace', () => {
      const result = validateMarca('  Honda  ');
      expect(result.valid).toBe(true);
      expect(result.value).toBe('Honda');
    });
  });

  describe('validateModelo', () => {
    it('should accept valid model', () => {
      const result = validateModelo('Civic');
      expect(result.valid).toBe(true);
      expect(result.value).toBe('Civic');
    });

    it('should reject empty model', () => {
      const result = validateModelo('');
      expect(result.valid).toBe(false);
      expect(result.message).toContain('obrigatório');
    });

    it('should reject too short model', () => {
      const result = validateModelo('A');
      expect(result.valid).toBe(false);
      expect(result.message).toContain('2 caracteres');
    });
  });

  describe('validateAno', () => {
    it('should accept valid year', () => {
      const result = validateAno('2020');
      expect(result.valid).toBe(true);
      expect(result.value).toBe(2020);
    });

    it('should accept current year', () => {
      const currentYear = new Date().getFullYear();
      const result = validateAno(currentYear.toString());
      expect(result.valid).toBe(true);
      expect(result.value).toBe(currentYear);
    });

    it('should accept next year', () => {
      const nextYear = new Date().getFullYear() + 1;
      const result = validateAno(nextYear.toString());
      expect(result.valid).toBe(true);
      expect(result.value).toBe(nextYear);
    });

    it('should reject year too far in the future', () => {
      const futureYear = new Date().getFullYear() + 2;
      const result = validateAno(futureYear.toString());
      expect(result.valid).toBe(false);
      expect(result.message).toContain('não pode ser maior');
    });

    it('should reject year before 1900', () => {
      const result = validateAno('1899');
      expect(result.valid).toBe(false);
      expect(result.message).toContain('maior que 1900');
    });

    it('should reject empty year', () => {
      const result = validateAno('');
      expect(result.valid).toBe(false);
      expect(result.message).toContain('obrigatório');
    });

    it('should reject non-numeric year', () => {
      const result = validateAno('abc');
      expect(result.valid).toBe(false);
      expect(result.message).toContain('número válido');
    });
  });

  describe('validateCor', () => {
    it('should accept valid color', () => {
      const result = validateCor('Preto');
      expect(result.valid).toBe(true);
      expect(result.value).toBe('Preto');
    });

    it('should reject empty color', () => {
      const result = validateCor('');
      expect(result.valid).toBe(false);
      expect(result.message).toContain('obrigatória');
    });

    it('should reject too short color', () => {
      const result = validateCor('AB');
      expect(result.valid).toBe(false);
      expect(result.message).toContain('3 caracteres');
    });
  });

  describe('validateVehicleForm', () => {
    it('should validate complete valid form', () => {
      const formData = {
        placa: 'ABC1234',
        marca: 'Toyota',
        modelo: 'Corolla',
        ano: '2020',
        cor: 'Preto',
      };

      const result = validateVehicleForm(formData);
      expect(result.isValid).toBe(true);
      expect(result.errors).toEqual({});
    });

    it('should return all errors for invalid form', () => {
      const formData = {
        placa: '',
        marca: '',
        modelo: '',
        ano: '',
        cor: '',
      };

      const result = validateVehicleForm(formData);
      expect(result.isValid).toBe(false);
      expect(result.errors.placa).toBeDefined();
      expect(result.errors.marca).toBeDefined();
      expect(result.errors.modelo).toBeDefined();
      expect(result.errors.ano).toBeDefined();
      expect(result.errors.cor).toBeDefined();
    });

    it('should return specific field errors', () => {
      const formData = {
        placa: 'INVALID',
        marca: 'Toyota',
        modelo: 'Corolla',
        ano: '2020',
        cor: 'Preto',
      };

      const result = validateVehicleForm(formData);
      expect(result.isValid).toBe(false);
      expect(result.errors.placa).toContain('inválida');
      expect(result.errors.marca).toBeUndefined();
      expect(result.errors.modelo).toBeUndefined();
      expect(result.errors.ano).toBeUndefined();
      expect(result.errors.cor).toBeUndefined();
    });
  });
});
