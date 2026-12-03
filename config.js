/* ═══════════════════════════════════════════════════════════════
   CONFIGURAÇÃO DA CASCA — TechEnergy Leitura
   Único arquivo que você edita. O resto da casca não precisa mudar.
   ═══════════════════════════════════════════════════════════════ */
window.TECH_CONFIG = {
  /* Endereço /exec da implantação do App de Leitura (Apps Script). */
  appUrl: 'https://script.google.com/macros/s/AKfycbw-Dkp6-D6LRRikPuRc0dy3Um5tjH05-X8jcsfQDUFHMtDPDQPLkhCsSUxd5goKTeIz/exec',

  /* Avisos no celular (Firebase Cloud Messaging) — projeto techenergy-leitura.
     Estes valores são públicos por natureza (vão para o navegador de
     qualquer forma). A chave secreta fica só no Apps Script
     (propriedade FCM_CONTA_SERVICO) — nunca neste arquivo. */
  firebase: {
    apiKey: 'AIzaSyDTo7yKeCSLxeoGOIVfOMdZ2i2Jg_bbT2k',
    authDomain: 'techenergy-leitura.firebaseapp.com',
    projectId: 'techenergy-leitura',
    messagingSenderId: '870085472512',
    appId: '1:870085472512:web:4012d83f16e04ce7c303e5'
  },
  /* Firebase › Configurações do projeto › Cloud Messaging ›
     Certificados push da Web › Par de chaves (a chave pública). */
  vapidKey: 'BJJgxtjCQh7rFLC86k6KkkbnfV2vzajHfieOeY7Y-umEH3xAJBT8N4z6kKon9LGOSiihVGs1y_05dSCpIpunWeE'
};
