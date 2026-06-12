# Nossa História ❤️

Versão 2 do site romântico interativo.

## Novidade desta versão

A linha do tempo agora possui:

- visual horizontal no estilo referência;
- datas alternadas em cima e embaixo;
- card de detalhes ao passar o mouse;
- página completa ao clicar em uma data.

## Como rodar

```bash
npm install
npm run dev
```

Depois acesse:

```bash
http://localhost:5173
```

## Onde editar os momentos da timeline

Abra:

```bash
src/data.ts
```

Cada item possui:

```ts
{
  id: 'primeiro-encontro',
  date: '28/06/2024',
  title: 'Nosso primeiro encontro',
  icon: '☕',
  side: 'top',
  shortText: 'Texto curto',
  description: 'Texto do card no hover',
  fullText: 'Texto da página de detalhes',
  image: 'link da imagem principal',
  photos: ['links das fotos']
}
```

Use `side: 'top'` ou `side: 'bottom'` para alternar a posição na timeline.
