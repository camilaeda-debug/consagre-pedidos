# Página de pedidos da Consagre

As amigas escolhem estampa, cor, tamanho e quantidade e finalizam com nome e WhatsApp. O pedido:

1. entra na sua planilha do Google, uma linha por peça;
2. abre o WhatsApp delas com o resumo pronto para mandar para você.

São 3 passos, feitos uma vez só.

## 1. Seu WhatsApp

Abra `config.js` e preencha `whatsapp` com DDI e DDD, só números. Exemplo: `"5511999998888"`.

## 2. A planilha

1. Crie uma planilha nova no Google Sheets, por exemplo "Consagre · Pedidos".
2. Menu **Extensões → Apps Script**.
3. Apague o que aparecer no editor, cole todo o conteúdo de `planilha.gs` e salve (ícone de disquete).
4. No topo, escolha a função **preparar** e clique em **Executar**. O Google pede autorização: escolha sua conta e permita. Se aparecer "o Google não verificou este app", clique em **Avançado → Acessar (não seguro)**, porque o app é seu. Ao final, a aba **Pedidos** aparece na planilha com os títulos.
5. Clique em **Implantar → Nova implantação**. Na engrenagem, escolha **App da Web**:
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
6. Clique em **Implantar** e copie o **URL do app da Web**, que termina em `/exec`.
7. Cole esse endereço em `config.js`, no campo `planilha`.

Se um dia mudar `planilha.gs`, use **Implantar → Gerenciar implantações → editar → Nova versão**. Assim o endereço continua o mesmo.

## 3. Pôr a página no ar

O jeito mais simples é o Netlify Drop:

1. Entre em https://app.netlify.com/drop e crie uma conta grátis.
2. Arraste esta pasta `pedidos` inteira para a página.
3. O Netlify dá um endereço do tipo `algo.netlify.app`. Em **Site configuration → Change site name** dá para trocar por `consagre-pedidos.netlify.app`.

Para atualizar depois (preço, estampas, WhatsApp), arraste a pasta de novo na aba **Deploys** do site.

## Se mudar preço ou estampas

Os dados saem de `scripts/cadastrar_produtos.py`. Depois de mudar lá, rode:

    python3 -I scripts/gerar_pedidos.py

e suba a pasta de novo.

## O que fica na planilha

| Coluna | Para quê |
|---|---|
| Data, Pedido | quando e qual pedido (o código também vai na mensagem do WhatsApp) |
| Nome, WhatsApp, Entrega, Observações | para falar com a cliente |
| Estampa, Cor, Tamanho, Qtd, SKU | para separar e produzir (dá para filtrar) |
| Preço un., Total do pedido | valores |
| Status | começa como "Novo"; você pode trocar para Pago, Entregue etc. |
