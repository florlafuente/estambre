# changesets

cada cambio en `src/` o `index.css` lleva un changeset: un archivo que dice qué cambió y de qué tamaño es el salto de versión.

```sh
npx changeset
```

elegís `patch` (arreglos), `minor` (algo nuevo que no rompe nada) o `major` (algo que rompe: un rol o una clase que cambia de nombre o desaparece) y escribís una línea para el CHANGELOG. el archivo va en el mismo PR.

al mergear a `main`, la action junta los changesets en un PR "version packages", que sube la versión y actualiza el CHANGELOG. cuando mergeás ese PR, se publica en npm.
