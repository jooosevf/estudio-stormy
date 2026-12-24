# Estúdio Stormy

Site estático da proposta do estúdio. Não tem etapa de build: são páginas HTML com CSS e JavaScript.

- `index.html`: capa
- `3d.html`: maquete 3D do terreno, feita com [three.js](https://threejs.org) (cópia em `lib/`). O código está em `lib/maquete.js` e as texturas, geradas para este projeto, em `tex/`
- `plantas.html`: nove variações de planta, desenhadas em SVG por JavaScript

Para ver no computador, rode `python3 -m http.server` nesta pasta e abra `http://localhost:8000`. A maquete não carrega as texturas se o arquivo for aberto direto.
