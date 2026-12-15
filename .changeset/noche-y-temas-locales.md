---
"@florlafuente/estambre": patch
---

`.e-noche` vuelve a verse oscura: los roles se declaran también donde cambia el tema, porque `light-dark()` se resolvía en `:root`. de paso, `data-tema` ahora funciona en cualquier elemento, no solo en `<html>`.
