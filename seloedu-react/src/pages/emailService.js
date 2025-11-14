// Serviço de email simulado para desenvolvimento - SELOEDU
export const emailService = {
  
  // Enviar email de redefinição de senha
  async sendPasswordResetEmail(email, resetToken) {
    console.log('📧 === EMAIL DE REDEFINIÇÃO DE SENHA ===');
    console.log('📨 Para:', email);
    console.log('🔑 Token de redefinição:', resetToken);
    console.log('🔗 Link de redefinição:', `${window.location.origin}/reset-password?token=${resetToken}`);
    console.log('⏰ Enviado em:', new Date().toLocaleString());
    console.log('📧 === FIM DO LOG DO EMAIL ===');
    
    // Simulando delay do envio
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return {
      success: true,
      message: `Email de redefinição enviado para ${email}`,
      resetToken: resetToken,
      resetLink: `${window.location.origin}/reset-password?token=${resetToken}`,
      timestamp: new Date().toLocaleString()
    };
  }
};

export default emailService;
