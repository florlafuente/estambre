---
"@florlafuente/estambre": patch
---

`.e-parche`: el relleno pasa a ser fijo (`14px 40px`, se cambia con `--e-parche-relleno`). Antes iba en porcentaje y CSS lo calcula sobre el ancho del padre: en una grilla ancha, el texto quedaba en una columna finita y el parche se estiraba.
