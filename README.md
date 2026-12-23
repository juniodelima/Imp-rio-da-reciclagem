# Império da Reciclagem, site oficial

Landing page do Império da Reciclagem (Ceilândia Norte, DF): compra de cobre, metal, alumínio, PET, PP, PEAD e papelão com pagamento à vista, e venda de material para indústrias.

## Tecnologia
- Vite 8 + React 19 + TypeScript
- Tailwind CSS 4
- Three.js + React Three Fiber (objetos recicláveis em 3D, gerados por código, sem arquivos externos)

## Comandos
```bash
npm install        # instalar dependências
npm run dev        # rodar localmente
npm run build      # gerar a versão final (pasta dist/)
npm run preview    # ver o build localmente
npm run typecheck  # conferir tipos
```

## Onde editar
- Dados da empresa (WhatsApp, endereço, materiais): `src/config/site.ts`
- Cores e estilos: `src/index.css`
- Objetos 3D: `src/components/three/`
- Fotos: `public/images/` (WebP)
- SEO: `index.html`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`

## Publicação
Envie o conteúdo da pasta `dist/` para a hospedagem (o `.htaccess` já vai junto).
Domínio configurado: `imperioreciclagem.com.br`. Se o domínio for outro, trocar em `src/config/site.ts`, `index.html` e nos arquivos de `public/`.
