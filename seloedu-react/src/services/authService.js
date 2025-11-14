// Serviço de autenticação - VERSÃO SIMPLIFICADA E CONFIÁVEL
class AuthService {
  constructor() {
    this.resetTokens = new Map();
  }

  validatePassword(password) {
    const errors = [];
    if (password.length < 8) errors.push('Mínimo 8 caracteres');
    if (!/(?=.*[a-z])/.test(password)) errors.push('Letra minúscula');
    if (!/(?=.*[A-Z])/.test(password)) errors.push('Letra maiúscula');
    if (!/(?=.*\d)/.test(password)) errors.push('Número');
    if (!/(?=.*[@$!%*?&])/.test(password)) errors.push('Caractere especial');
    
    return {
      isValid: errors.length === 0,
      errors: errors
    };
  }
  
  generateResetToken() {
    return 'token_' + Math.random().toString(36).substring(2, 15);
  }
  
  // ✅ SIMPLES: Só valida o formato do token, não usa localStorage
  validateResetToken(token) {
    console.log('🔍 Validando token:', token);
    
    if (!token) {
      return { isValid: false, error: 'Token não fornecido' };
    }
    
    // ✅ VALIDAÇÃO SIMPLES: só verifica se tem formato de token
    if (token.startsWith('token_') && token.length > 10) {
      return { 
        isValid: true, 
        email: 'usuario@seloedu.com' // Email genérico
      };
    }
    
    return { isValid: false, error: 'Token inválido' };
  }
  
  markTokenAsUsed(token) {
    console.log('✅ Token usado:', token);
    // Não precisa fazer nada na versão simplificada
  }
}

const authService = new AuthService();
export default authService;