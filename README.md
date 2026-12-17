# FRANCAR — três aplicativos Android

Este projeto gera três APKs Android independentes:

- Passageiro: `https://francartransporteparticular.netlify.app/`
- Motorista: `https://francartransporteparticular.netlify.app/motorista.html`
- Administrador: `https://francartransporteparticular.netlify.app/admin.html`

O app Android usa WebView e inclui JavaScript, armazenamento local, GPS mediante autorização, navegação de retorno e seleção de arquivos.

## Gerar os APKs no GitHub

1. Envie o conteúdo deste ZIP para a raiz do repositório `Francar-apks`, substituindo o workflow antigo `.github/workflows/build-francar-apks.yml`.
2. Abra **Actions**.
3. Selecione **Build FRANCAR APKs** e aguarde os três trabalhos terminarem.
4. Baixe os artefatos **FRANCAR-passageiro**, **FRANCAR-motorista** e **FRANCAR-admin**.

A compilação gera APKs de depuração. É necessária conexão com a internet para abrir o sistema online.
