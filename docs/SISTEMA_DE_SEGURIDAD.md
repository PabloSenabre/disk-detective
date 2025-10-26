# 🛡️ Sistema de Seguridad e Información

## ✨ Nueva Funcionalidad: Información Detallada y Advertencias

La extensión ahora incluye un **sistema completo de información y advertencias** para que sepas exactamente qué estás borrando y qué consecuencias tiene.

---

## 🎯 Características Principales

### 1. **Badges de Seguridad**

Cada item muestra un **badge de seguridad** con colores:

| Badge | Color | Significado |
|-------|-------|-------------|
| ✅ Safe | 🟢 Verde | Totalmente seguro de borrar, fácil de regenerar |
| ⚠️ Caution | 🟠 Naranja | Borrar con precaución, puede tomar tiempo regenerar |
| 🚨 Danger | 🔴 Rojo | PELIGROSO - Puede contener datos irreemplazables |

### 2. **Descripción en Cada Item**

Ahora cada item muestra:
- **Título**: Nombre del item
- **Subtítulo**: Descripción de qué es (ej: "Dependencias de Node.js instaladas con npm")
- **Badge de seguridad**: Nivel de riesgo
- **Tamaño**: Espacio que ocupa

### 3. **Botón de Información Detallada**

Presiona **⌘ + I** en cualquier item para ver:
- 📋 Descripción completa
- 🛡️ Nivel de seguridad
- ❓ Qué pasa si lo borras
- 🔄 Cómo regenerarlo
- ⚠️ Advertencias específicas (si aplica)
- 💡 Recomendación personalizada

### 4. **Mensajes de Confirmación Mejorados**

Antes de borrar, verás un mensaje con:
- Path y tamaño
- Nivel de seguridad
- Qué pasará si lo borras
- Advertencias específicas (si las hay)

---

## 📊 Niveles de Seguridad por Categoría

### ✅ SAFE (Verde) - Borra sin miedo

#### node_modules
- **Qué es**: Dependencias de Node.js
- **Seguro**: ✅ Sí
- **Regenerar**: `npm install` en el proyecto
- **Nota**: Solo afecta ese proyecto específico

#### Cachés (npm, yarn, pnpm, VS Code, Chrome, Homebrew)
- **Qué son**: Archivos temporales para acelerar operaciones
- **Seguro**: ✅ Sí
- **Regenerar**: Se regeneran automáticamente
- **Nota**: Solo harán que las cosas sean más lentas la primera vez

#### Xcode DerivedData
- **Qué es**: Builds intermedios y datos temporales
- **Seguro**: ✅ Sí
- **Regenerar**: Xcode lo regenera al compilar
- **Nota**: La próxima compilación tardará más

#### Docker Build Cache
- **Qué es**: Capas de caché de builds de Docker
- **Seguro**: ✅ Sí
- **Regenerar**: Docker cachea automáticamente en futuros builds
- **Nota**: Futuros builds serán más lentos sin caché

---

### ⚠️ CAUTION (Naranja) - Piénsalo dos veces

#### Docker Images
- **Qué son**: Imágenes Docker descargadas o construidas
- **Seguro**: ⚠️ Con precaución
- **Regenerar**: `docker pull` o rebuild (puede tardar 5-30 min)
- **Advertencia**: Si tienes imágenes custom sin Dockerfile, las perderás

#### Docker Containers
- **Qué son**: Contenedores parados (instancias de imágenes)
- **Seguro**: ⚠️ Con precaución
- **Regenerar**: `docker run` para crear nuevos
- **Advertencia**: Perderás configuración específica (env vars, puertos)

#### Xcode Archives
- **Qué son**: Versiones compiladas y archivadas de apps
- **Seguro**: ⚠️ Con precaución
- **Regenerar**: Recompilar esas versiones específicas
- **Advertencia**: Útiles para debugging de versiones antiguas

---

### 🚨 DANGER (Rojo) - ¡MUCHO CUIDADO!

#### Docker Volumes
- **Qué son**: Almacenamiento persistente de datos
- **Seguro**: 🚨 PELIGROSO
- **Regenerar**: ❌ NO SE PUEDE - Datos perdidos para siempre
- **ADVERTENCIA CRÍTICA**: 
  ```
  ⚠️ Si tienes bases de datos en volúmenes Docker 
  (MySQL, PostgreSQL, MongoDB), perderás TODOS los datos.
  ¡HAZ BACKUP PRIMERO!
  ```

---

## 🎮 Cómo Usar el Sistema de Información

### Vista de Lista

```
📦 node_modules                                    ✅ Safe    2.5 GB    #1
   Dependencias de Node.js instaladas con npm

🐳 Docker Images                                   ⚠️ Caution  12 GB    #2
   Imágenes Docker descargadas o construidas

🐳 Docker Volumes                                  🚨 Danger   5 GB     #3
   Volúmenes Docker (almacenamiento persistente)
```

### Atajos de Teclado

- **⌘ + I** - Ver información detallada del item
- **⌘ + K** - Abrir panel de acciones
- **Ctrl + X** - Eliminar item (con confirmación informativa)
- **Ctrl + Shift + X** - Eliminar todos de la categoría

### Ventana de Información Detallada

Al presionar **⌘ + I** verás:

```markdown
# 📦 node_modules

## 📋 Description
Dependencias de Node.js instaladas con npm, yarn o pnpm

## ✅ SEGURO - Completamente regenerable

---

## 💾 Size
**2.5 GB**

## 📍 Location
`/Users/pablo/projects/old-project/node_modules`

---

## ❓ What Happens if I Delete This?
El proyecto no funcionará hasta que ejecutes 'npm install' de nuevo

## 🔄 How to Regenerate
Ejecuta 'npm install' en el directorio del proyecto

---

## 💡 Recommendation
✅ **Safe to delete** - You can delete this without worrying. 
It can be easily regenerated when needed.
```

---

## 💡 Recomendaciones Específicas

### Para node_modules:
```
✅ Borra si:
   - El proyecto tiene +3 meses sin usar
   - Tienes muchos y necesitas espacio YA
   - Es un proyecto de prueba/aprendizaje

⚠️ Ten cuidado si:
   - Es un proyecto activo
   - Estás a mitad de desarrollo
```

### Para Docker Images:
```
✅ Borra si:
   - Son imágenes que no usas
   - Puedes descargarlas de nuevo
   - Tienes los Dockerfiles para rebuild

⚠️ Ten cuidado si:
   - Son imágenes custom sin Dockerfile
   - La descarga/build tarda mucho
   - No tienes buena conexión a internet
```

### Para Docker Volumes:
```
🚨 NO BORRES si:
   - Tienes bases de datos con datos importantes
   - No has hecho backup
   - No estás 100% seguro de qué contiene

✅ Borra solo si:
   - Son volúmenes de testing/desarrollo
   - Ya hiciste backup de los datos
   - Estás ABSOLUTAMENTE seguro
```

### Para Xcode DerivedData:
```
✅ Borra sin miedo:
   - Es totalmente seguro
   - Xcode lo regenera automáticamente
   - Puede liberar 5-20GB fácilmente
   
💡 Tip: Bórralo periódicamente para mantener Xcode rápido
```

---

## 🔄 Flujo de Trabajo Recomendado

### 1. Escanea
```bash
Raycast → Quick Clean → Espera el escaneo
```

### 2. Revisa los Badges
```
- Verde (Safe): Borra con confianza
- Naranja (Caution): Lee la info primero
- Rojo (Danger): ¡Mucho cuidado!
```

### 3. Lee la Información
```
⌘ + I en cualquier item dudoso
```

### 4. Toma una Decisión Informada
```
- ¿Es seguro? → Ctrl + X
- ¿Tengo dudas? → ⌘ + I para más info
- ¿Es peligroso? → Mejor no borrarlo
```

---

## 📝 Ejemplos Reales

### Ejemplo 1: Limpieza Segura Rápida
```
Situación: Necesito 10GB de espacio YA

1. Abro Quick Clean
2. Filtro por "✅ Safe" items (todos verdes)
3. Borro todos los node_modules (8GB)
4. Borro cachés (2GB)
5. ¡Listo! 10GB liberados en 2 minutos
```

### Ejemplo 2: Limpieza de Docker con Precaución
```
Situación: Docker ocupa 30GB

1. Veo Docker Volumes (5GB) 🚨 Danger
2. ⌘ + I para ver qué contiene
3. Leo: "Puede contener bases de datos"
4. Hago backup de mi DB con docker-compose
5. Ahora SÍ borro el volumen
6. Borro Images (12GB) ⚠️ Caution
7. Borro Build Cache (8GB) ✅ Safe
8. Total: 25GB liberados (dejé los volúmenes críticos)
```

### Ejemplo 3: Decisión Informada
```
Situación: Veo "Docker Volumes" de 5GB

Sin info: "Hmm, no sé qué es esto, lo borro"
❌ RESULTADO: Perdí mi base de datos de desarrollo

Con info: 
1. ⌘ + I para ver info
2. Leo: "🚨 DANGER - Contiene datos reales"
3. Leo: "Advertencia: Bases de datos se perderán"
4. Decido: NO lo borro, primero hago backup
✅ RESULTADO: Datos salvos, decisión informada
```

---

## 🎓 Glosario de Términos

| Término | Significado |
|---------|-------------|
| **Regenerable** | Se puede volver a crear fácilmente |
| **Caché** | Copia temporal para acelerar operaciones |
| **Build** | Proceso de compilar/construir un proyecto |
| **Volumen** | Almacenamiento persistente en Docker |
| **DerivedData** | Datos generados por Xcode durante compilación |
| **Archive** | Versión empaquetada de una app |

---

## 🚀 Impacto del Sistema de Seguridad

**Antes:**
```
Usuario: "No sé qué es esto, lo borro"
Resultado: Posibles pérdidas de datos
```

**Ahora:**
```
Usuario: "Veo que es 🚨 Danger, ⌘+I para saber más"
Ve: "Contiene datos de bases de datos, NO regenerable"
Resultado: Decisión informada, datos protegidos
```

---

## 📊 Estadísticas

Tipos de items por nivel de seguridad:

- ✅ **Safe**: ~70% de items detectados
- ⚠️ **Caution**: ~25% de items detectados  
- 🚨 **Danger**: ~5% de items detectados

**Recomendación**: Empieza limpiando los "Safe", luego evalúa los "Caution", y solo borra "Danger" si estás 100% seguro.

---

**¡Con este sistema, nunca más borrarás algo por error!** 🛡️✨

