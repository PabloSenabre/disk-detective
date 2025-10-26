# 🚀 Cómo Probar Disk Detective en Raycast

## 📋 Prerrequisitos

1. **Raycast instalado** - Descarga desde [raycast.com](https://raycast.com)
2. **Node.js 20+** - Verifica con `node --version`
3. **npm 7+** - Verifica con `npm --version`

## 🛠️ Instalación y Setup

### Paso 1: Instalar Dependencias

Abre tu terminal en la carpeta del proyecto y ejecuta:

```bash
npm install
```

Esto instalará todas las dependencias necesarias de Raycast.

### Paso 2: Modo Desarrollo

Inicia el modo de desarrollo con:

```bash
npm run dev
```

Esto hará dos cosas:
- Compilará la extensión en tiempo real
- La registrará en Raycast automáticamente

**Importante**: Deja esta terminal abierta mientras pruebas la extensión.

### Paso 3: Abrir Raycast y Probar

1. Abre Raycast (⌘ + Espacio por defecto)
2. Escribe "Disk Detective" o alguno de sus comandos:
   - **"Disk Overview"** - Ver estado general de los discos
   - **"Analyze Disk"** - Encontrar archivos/carpetas grandes
   - **"Quick Clean"** - Limpiar node_modules y cachés

## 🎯 Comandos Disponibles

### 1. Disk Overview 💾
Vista general del estado de tus discos con:
- Espacio total, usado y disponible
- Porcentaje de uso con colores
- Mensajes divertidos según el estado
- Barras de progreso visuales

### 2. Analyze Disk Usage 🔍
Encuentra los "Space Hogs" (glotones de espacio):
- Escanea directorios comunes (Downloads, Desktop, etc.)
- Muestra el Top 50 de carpetas más grandes
- Permite mover a la papelera directamente
- Ordena por tamaño

### 3. Quick Clean 🧹
Limpieza rápida de elementos comunes:
- 📦 Encuentra todos los `node_modules` en tu sistema
- 🗑️ Detecta carpetas de caché (npm, VS Code, Chrome, Homebrew, etc.)
- 🐳 **Detecta Docker** (images, containers, volumes, build cache)
- 🔨 **Detecta Xcode** (DerivedData, Archives, DeviceSupport)
- Permite eliminar individualmente o en grupo por categoría
- Calcula el espacio que liberarás
- Limpieza inteligente de Docker con comandos específicos

## ⌨️ Atajos de Teclado

- `⌘ + I` - **Ver información detallada** del item (NUEVO! 🆕)
- `⌘ + K` - Abrir panel de acciones
- `Ctrl + X` - Eliminar item individual
- `Ctrl + Shift + X` - Eliminar todos de una categoría
- `⌘ + R` - Refrescar/Rescanear
- `⌘ + O` - Abrir en Finder

## 🎨 Características Especiales

### 🛡️ Sistema de Seguridad (NUEVO! 🆕)
Cada item ahora muestra un **badge de seguridad**:
- ✅ **Safe** (Verde) - Borra sin miedo, fácil de regenerar
- ⚠️ **Caution** (Naranja) - Piénsalo dos veces, puede tardar en regenerarse
- 🚨 **Danger** (Rojo) - ¡CUIDADO! Puede contener datos irreemplazables

**Presiona ⌘ + I** en cualquier item para ver:
- Descripción completa
- Qué pasa si lo borras
- Cómo regenerarlo
- Advertencias específicas

### Mensajes Divertidos
Dependiendo del uso del disco, verás mensajes como:
- 🎉 "Your disk is happy and spacious!"
- 😰 "Whoa there! Time to declutter..."
- 💀 "CRITICAL! Your disk is basically a hoarder now."

### Barras de Progreso Visuales
```
🟢 ████████████░░░░░░░░ 60%
🟠 ███████████████░░░░░ 75%
🔴 ████████████████████ 95%
```

### Emojis por Tipo
- 📦 node_modules
- 🐳 Docker (images, containers, volumes)
- 🔨 Xcode (DerivedData, Archives)
- 🗑️ Cachés (npm, Chrome, VS Code, etc.)
- 🍺 Homebrew cache
- ⬇️ Downloads
- 🖥️ Desktop
- 📄 Documents
- 🎬 Movies
- 🎵 Music

## 🐛 Troubleshooting

### La extensión no aparece en Raycast
1. Verifica que `npm run dev` esté corriendo
2. Reinicia Raycast (⌘ + Q y vuelve a abrir)
3. Revisa que no haya errores en la terminal

### Errores de permisos
Algunos directorios requieren permisos especiales. Si ves errores:
- Ve a Preferencias del Sistema → Privacidad y Seguridad
- Otorga permisos de "Acceso Total al Disco" a Raycast

### La extensión va lenta
- El escaneo de discos puede tomar tiempo en la primera ejecución
- Los directorios muy grandes pueden tardar más
- Los timeouts están configurados a 15 segundos máximo

## 📝 Desarrollo Adicional

### Ver Logs
Los logs de la extensión aparecen en la terminal donde ejecutas `npm run dev`.

### Modificar el Código
Cualquier cambio que hagas en los archivos `.tsx` se reflejará automáticamente gracias al hot-reload.

### Build para Producción
```bash
npm run build
```

### Publicar en Raycast Store
```bash
npm run publish
```

## 🎁 Sorprende al Equipo de Raycast

Para hacer la demo más impactante:

1. **Ejecuta primero Quick Clean** - Muestra cuánto espacio hay en node_modules
2. **Luego Analyze Disk** - Muestra las carpetas más grandes
3. **Finalmente Disk Overview** - Muestra el estado general con los mensajes divertidos

## 💡 Tips

- La extensión es **segura** - Todas las eliminaciones requieren confirmación con información detallada
- **Usa ⌘ + I** antes de borrar algo si tienes dudas sobre qué es
- **Badges de seguridad**: Verde = seguro, Naranja = precaución, Rojo = peligro
- Los items eliminados van a la **papelera** cuando es posible (excepto Docker que usa comandos específicos)
- El escaneo **no es recursivo profundo** para mantener la velocidad
- Puedes **cancelar** operaciones con `Esc`
- **Docker Volumes** 🚨: ¡MUCHO CUIDADO! Pueden contener bases de datos
- **Docker Images/Containers** ⚠️: Regenerables pero pueden tardar
- **Xcode**: DerivedData es ✅ seguro de borrar, se regenera automáticamente
- **node_modules**: ✅ Seguro, regenera con `npm install`
- Lee **SISTEMA_DE_SEGURIDAD.md** para entender cada tipo de dato

## 🤝 Soporte

Si tienes problemas:
1. Revisa los logs en la terminal
2. Verifica que Raycast tenga permisos
3. Intenta con `npm run lint` para ver errores de código

---

**¡Disfruta de Disk Detective!** 🔍✨

