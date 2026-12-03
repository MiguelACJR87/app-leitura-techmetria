/* ═══════════════════════════════════════════════════════════════
   CONFIGURAÇÃO DA CASCA — TechEnergy Leitura
   Único arquivo que você edita. O resto da casca não precisa mudar.
   ═══════════════════════════════════════════════════════════════ */
window.TECH_CONFIG = {
  /* Endereço /exec da implantação do App de Leitura (Apps Script). */
  appUrl: 'https://script.google.com/macros/s/AKfycbw-Dkp6-D6LRRikPuRc0dy3Um5tjH05-X8jcsfQDUFHMtDPDQPLkhCsSUxd5goKTeIz/exec',

  /* Avisos no celular (Firebase Cloud Messaging).
     Enquanto "firebase" estiver vazio, a casca funciona normalmente e
     simplesmente não oferece os avisos. Os valores abaixo são públicos
     por natureza (vão para o navegador de qualquer forma); a chave
     secreta fica só no Apps Script (propriedade FCM_CONTA_SERVICO).
     Passo a passo no README.md. */
  firebase: {
    // apiKey: '...',
    // authDomain: '...firebaseapp.com',
    // projectId: '...',
    // messagingSenderId: '...',
    // appId: '...'
  },
  /* Firebase › Configurações do projeto › Cloud Messaging ›
     Certificados push da Web › Par de chaves (a chave pública). */
  vapidKey: ''
};
