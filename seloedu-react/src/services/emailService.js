// Serviço de email simulado - SELOEDU
const emailService = {
  async sendPasswordResetEmail(email, resetToken) {
    console.log('📧 Simulando envio de email para:', email);
    console.log('Token:', resetToken);
    
    // Simula delay de envio
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      success: true,
      message: `Email de redefinição enviado para ${email}`,
      resetToken: resetToken,
      resetLink: `http://localhost:3000/reset-password?token=${resetToken}`
    };
  }
};

export default emailService;