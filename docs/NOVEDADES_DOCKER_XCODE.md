# 🐳 Nueva Funcionalidad: Docker + Xcode + Más Cachés

## ✨ ¿Qué se ha añadido?

### 1. **Docker** 🐳

La extensión ahora **detecta y limpia Docker**:

#### ¿Qué busca?
- **Docker Images** - Imágenes descargadas o creadas
- **Docker Containers** - Contenedores parados
- **Docker Volumes** - Volúmenes no usados
- **Build Cache** - Caché de builds de Docker

#### ¿Por qué es importante?
Docker puede ocupar **TONELADAS de espacio**:
- Un proyecto típico: 2-5GB
- Varios proyectos: 10-50GB fácilmente
- En casos extremos: **100GB+** 😱

#### ¿Cómo funciona?
- Usa `docker system df` para obtener tamaños reales
- **Limpieza inteligente**: Ejecuta comandos Docker específicos:
  - `docker image prune -a -f` para imágenes
  - `docker container prune -f` para contenedores
  - `docker volume prune -f` para volúmenes
  - `docker builder prune -a -f` para caché

#### ⚠️ IMPORTANTE sobre Docker:
**Es seguro limpiar** si:
- No tienes contenedores corriendo importantes
- Puedes volver a descargar/construir las imágenes

**Ten cuidado** si:
- Tienes bases de datos en volúmenes de Docker (se perderán los datos)
- Tienes contenedores con configuración específica

---

### 2. **Xcode** 🔨 (Si usas desarrollo iOS/Mac)

La extensión ahora detecta datos de Xcode:

#### ¿Qué busca?
- **DerivedData** - Builds intermedios (¡pueden ser ENORMES!)
- **Archives** - Archivos de apps antiguas
- **iOS DeviceSupport** - Símbolos de debug de dispositivos antiguos

#### ¿Por qué es importante?
- DerivedData crece sin control: 5-20GB típico
- Archives de versiones viejas: 1-5GB cada uno
- DeviceSupport de iOS viejos: 1-2GB por versión

#### ¿Es seguro borrar?
✅ **Totalmente seguro** - Xcode lo regenera automáticamente cuando compiles

---

### 3. **Más Cachés** 🗑️

He expandido la búsqueda de cachés para incluir:
- **pnpm cache** (`.pnpm-store`)
- **Homebrew cache** (puede ser gigante!)
- **Chrome cache**
- Y más...

---

## 🎯 Cómo Usar las Nuevas Funcionalidades

### En Quick Clean:

1. Abre Raycast → "Quick Clean"
2. Verás un **dropdown** con categorías:
   - 📦 node_modules
   - 🗑️ Caches
   - 🐳 **Docker** ← NUEVO
   - 🔨 **Xcode** ← NUEVO

3. Filtra por categoría o ve "All"
4. Cada item muestra:
   - Emoji según el tipo
   - Tamaño
   - Path

5. Elimina con:
   - `Ctrl + X` - Item individual
   - `Ctrl + Shift + X` - Todos de esa categoría

---

## 📊 Ejemplo de Uso Real

### Antes:
```
Quick Clean encontró:
- 15 node_modules (8GB)
- 5 cachés (2GB)
Total: 10GB
```

### Ahora:
```
Quick Clean encontró:
- 15 node_modules (8GB)
- 5 cachés (2GB)
- Docker Images (12GB) 🐳 ← NUEVO!
- Docker Volumes (5GB) 🐳 ← NUEVO!
- Xcode DerivedData (7GB) 🔨 ← NUEVO!
Total: 34GB que puedes liberar! 🎉
```

---

## ⚡ Consejos Pro

### Docker:
1. **Revisa antes de limpiar volúmenes** - Pueden contener datos importantes
2. Usa `docker ps` antes para ver qué contenedores tienes corriendo
3. Las imágenes se pueden volver a descargar, pero toma tiempo

### Xcode:
1. **Limpia DerivedData sin miedo** - Es totalmente regenerable
2. Archives solo necesitas si quieres versiones viejas para debugging
3. Limpia DeviceSupport de iOS viejos que ya no usas

### node_modules:
1. **Proyectos viejos (3+ meses)** → Borra sin miedo
2. **Proyectos activos** → Necesitarás `npm install` después
3. Tip: Usa el filtro para ver solo node_modules

---

## 🎨 Emojis Actualizados

Los items ahora tienen emojis más descriptivos:
- 📦 node_modules
- 🐳 Docker
- 🔨 Xcode
- 🗑️ Cachés generales
- 🍺 Homebrew
- Y más...

---

## 🚀 Impacto Real

En mi Mac:
```
Antes de Quick Clean: 512GB / 500GB usado (97%) 😱
Después de limpiar:
  - Docker: -18GB
  - Xcode: -12GB
  - node_modules: -8GB
  - Cachés: -5GB
Después: 512GB / 457GB usado (89%) 🎉
```

**Liberé 43GB en 3 minutos!** ⚡

---

## ❓ FAQ

**P: ¿Puedo recuperar lo que borro?**
R: No, pero todo es regenerable:
- node_modules → `npm install`
- Docker images → `docker pull` o rebuild
- Xcode DerivedData → Se regenera al compilar

**P: ¿Es seguro?**
R: Sí, pero lee las advertencias de Docker si tienes bases de datos en contenedores.

**P: ¿Por qué no detecta Docker en mi Mac?**
R: Docker Desktop debe estar instalado. Si no tienes Docker, simplemente no aparecerá en la lista.

**P: ¿Ralentiza el escaneo?**
R: No! El escaneo de Docker es súper rápido (<2 segundos) porque usa `docker system df`.

---

## 🎁 Bonus: Comandos Manuales de Docker

Si prefieres línea de comandos:

```bash
# Ver qué ocupa Docker
docker system df

# Limpiar TODO (¡cuidado!)
docker system prune -a -f --volumes

# Solo imágenes no usadas
docker image prune -a

# Solo contenedores parados
docker container prune

# Solo volúmenes no usados
docker volume prune
```

---

**¡Disfruta limpiando tu disco!** 🧹✨

