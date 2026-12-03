# TechEnergy — Leitura (instalação)

Página de instalação do app de leitura de energia da Techmetria.

**Link para a equipe:** https://miguelacjr87.github.io/app-leitura-techmetria/

O app de verdade roda no Google Apps Script. Esta pasta é a "casca" instalável: dá o ícone na tela inicial, abre em tela cheia, mostra uma tela clara quando não há internet e recebe os avisos de atualização.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Página de instalação e ponto de partida do app instalado |
| `config.js` | **Único arquivo que você edita**: endereço do app e chaves públicas dos avisos |
| `manifest.json` | Nome, ícones e telas mostradas na instalação |
| `sw.js` | Guarda a casca para abrir sem sinal e recebe os avisos |
| `icon-*.png`, `apple-touch-icon.png`, `badge-96.png` | Ícones (o `badge-96` aparece na barra de notificações do Android) |
| `screenshot-*.png` | Telas exibidas no pedido de instalação (dados fictícios) |

Todos ficam na raiz do repositório. Os caminhos são relativos: em subpasta, a instalação para de funcionar.

## Como cada pessoa instala

- **Android (Chrome):** abrir o link e tocar em **Instalar app**.
- **iPhone (Safari):** Compartilhar → **Adicionar à Tela de Início**. Os avisos exigem iOS 16.4 ou mais novo e o app aberto pelo ícone.
- Na primeira abertura pelo ícone, o app pergunta se quer **ativar avisos**.

## Ligar os avisos (uma vez, ~15 min)

Sem estes passos tudo funciona, só não há avisos.

1. **Criar o projeto no Firebase** — https://console.firebase.google.com → *Adicionar projeto* (pode desligar o Analytics).
2. **Registrar o app da Web** — no projeto, ícone `</>` → apelido "TechEnergy Leitura" → copie os valores de `firebaseConfig` (`apiKey`, `authDomain`, `projectId`, `messagingSenderId`, `appId`) para o bloco `firebase` do `config.js`.
3. **Chave pública dos avisos** — *Configurações do projeto › Cloud Messaging › Certificados push da Web › Gerar par de chaves*. Copie a chave para `vapidKey` no `config.js`.
4. **Chave secreta (só no Apps Script)** — *Configurações do projeto › Contas de serviço › Gerar nova chave privada*. Baixa um arquivo `.json`. No editor do Apps Script do App de Leitura: *Configurações do projeto › Propriedades do script › Adicionar* → nome `FCM_CONTA_SERVICO`, valor = o conteúdo inteiro do `.json`.
   **Esse arquivo é secreto: não coloque no GitHub.**
5. **Restringir a chave pública (recomendado)** — Google Cloud Console › *APIs e serviços › Credenciais* → chave do navegador → restrição por site `https://miguelacjr87.github.io/*`.
6. Publique o `config.js` aqui e uma nova versão do Apps Script.

### Testar

1. Instale o app no seu celular, abra pelo ícone e toque em **Ativar avisos**.
2. No app: **Admin › Avisos › Enviar teste para o meu celular**.

### No dia a dia

Depois de publicar uma versão nova do Apps Script: **Admin › Avisos › Avisar a equipe sobre a atualização**. Quem tocar no aviso abre o app já atualizado.

## Limites conhecidos (da plataforma, não do código)

- **Barra do Google no topo (Android):** o app roda em `script.google.com`, outro domínio. O Android mostra uma barra fina com o endereço e um "X". Para tirá-la seria preciso trocar o login do Google por um login próprio do app.
- **Abrir sem internet:** a casca abre e explica; o app em si precisa de sinal para carregar. Depois de aberto, a leitura funciona sem sinal.
- **iPhone:** o pedido de instalação não aparece sozinho (a Apple não permite); a página mostra os passos.
