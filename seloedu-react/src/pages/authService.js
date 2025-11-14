// Serviço de autenticação e validação de senha - SELOEDU
export const authService = {
  
  // Validar força da senha
  validatePassword(password) {
    const errors = [];
    
    if (password.length < 8) {
      errors.push('A senha deve ter pelo menos 8 caracteres');
    }
    
    if (!/(?=.*[a-z])/.test(password)) {
      errors.push('A senha deve conter pelo menos uma letra minúscula');
    }
    
    if (!/(?=.*[A-Z])/.test(password)) {
      errors.push('A senha deve conter pelo menos uma letra maiúscula');
    }
    
    if (!/(?=.*\d)/.test(password)) {
      errors.push('A senha deve conter pelo menos um número');
    }
    
    if (!/(?=.*[@$!%*?&])/.test(password)) {
      errors.push('A senha deve conter pelo menos um caractere especial (@$!%*?&)');
    }
    
    return {
      isValid: errors.length === 0,
      errors: errors,
      strength: this.calculatePasswordStrength(password)
    };
  },
  
  // Calcular força da senha
  calculatePasswordStrength(password) {
    let strength = 0;
    
    if (password.length >= 8) strength++;
    if (/(?=.*[a-z])/.test(password)) strength++;
    if (/(?=.*[A-Z])/.test(password)) strength++;
    if (/(?=.*\d)/.test(password)) strength++;
    if (/(?=.*[@$!%*?&])/.test(password)) strength++;
    
    return strength;
  },
  
  // Gerar token de redefinição
  generateResetToken() {
    return Math.random().toString(36).substring(2, 15) + 
           Math.random().toString(36).substring(2, 15);
  },
  
  // Simular banco de dados de tokens (em produção seria um banco real)
  resetTokens: new Map(),
  
  // Salvar token
  saveResetToken(email, token) {
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 1); // Expira em 1 hora
    
    this.resetTokens.set(token, {
      email: email,
      expiresAt: expiresAt,
      used: false,
      createdAt: new Date()
    });
    
    // Limpar token após expiração
    setTimeout(() => {
      this.resetTokens.delete(token);
      console.log('🗑️ Token expirado removido:', token);
    }, 60 * 60 * 1000); // 1 hora
    
    console.log('💾 Token salvo para:', email);
    return true;
  },
  
  // Validar token
  validateResetToken(token) {
    const tokenData = this.resetTokens.get(token);
    
    if (!tokenData) {
      return { isValid: false, error: 'Token inválido ou expirado' };
    }
    
    if (tokenData.used) {
      return { isValid: false, error: 'Token já utilizado' };
    }
    
    if (new Date() > tokenData.expiresAt) {
      return { isValid: false, error: 'Token expirado' };
    }
    
    return { 
      isValid: true, 
      email: tokenData.email,
      tokenData: tokenData
    };
  },
  
  // Marcar token como usado
  markTokenAsUsed(token) {
    const tokenData = this.resetTokens.get(token);
    if (tokenData) {
      tokenData.used = true;
      tokenData.usedAt = new Date();
      console.log('✅ Token marcado como usado:', token);
    }
  },

  // Validar email
  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
};

export default authService;
