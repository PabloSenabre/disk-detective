import { ItemInfo } from "./diskUtils";

// Information and safety details for each type of cleanable item
export const itemInfoMap: Record<string, ItemInfo> = {
  node_modules: {
    description: "Dependencias de Node.js instaladas con npm, yarn o pnpm",
    safetyLevel: "safe",
    safetyMessage: "✅ SEGURO - Completamente regenerable",
    whatHappensIfDeleted: "El proyecto no funcionará hasta que ejecutes 'npm install' de nuevo",
    howToRegenerate: "Ejecuta 'npm install' (o 'yarn install' / 'pnpm install') en el directorio del proyecto",
    warning: "Solo borra node_modules de proyectos que no estés usando activamente",
  },

  cache_npm: {
    description: "Caché global de paquetes npm descargados",
    safetyLevel: "safe",
    safetyMessage: "✅ SEGURO - Solo acelera futuras instalaciones",
    whatHappensIfDeleted: "Las futuras instalaciones de npm tardarán un poco más la primera vez",
    howToRegenerate: "npm descargará y cacheará automáticamente cuando instales paquetes",
  },

  cache_yarn: {
    description: "Caché global de paquetes yarn descargados",
    safetyLevel: "safe",
    safetyMessage: "✅ SEGURO - Solo acelera futuras instalaciones",
    whatHappensIfDeleted: "Las futuras instalaciones de yarn tardarán un poco más la primera vez",
    howToRegenerate: "yarn descargará y cacheará automáticamente cuando instales paquetes",
  },

  cache_pnpm: {
    description: "Store global de paquetes pnpm (similar a caché pero compartido)",
    safetyLevel: "safe",
    safetyMessage: "✅ SEGURO - Solo acelera futuras instalaciones",
    whatHappensIfDeleted: "Las futuras instalaciones de pnpm tardarán más y ocuparán más espacio",
    howToRegenerate: "pnpm descargará y almacenará automáticamente cuando instales paquetes",
  },

  cache_vscode: {
    description: "Caché de VS Code (extensiones, builds, etc.)",
    safetyLevel: "safe",
    safetyMessage: "✅ SEGURO - VS Code lo regenera automáticamente",
    whatHappensIfDeleted: "VS Code tardará un poco más en cargar la primera vez y recompilará extensiones",
    howToRegenerate: "Se regenera automáticamente al abrir VS Code",
  },

  cache_chrome: {
    description: "Caché de Google Chrome (páginas web, imágenes, scripts)",
    safetyLevel: "safe",
    safetyMessage: "✅ SEGURO - Chrome lo regenera automáticamente",
    whatHappensIfDeleted: "Las páginas web tardarán más en cargar la primera vez",
    howToRegenerate: "Chrome descarga y cachea automáticamente al navegar",
  },

  cache_homebrew: {
    description: "Caché de Homebrew (paquetes y fórmulas descargadas)",
    safetyLevel: "safe",
    safetyMessage: "✅ SEGURO - Homebrew lo regenera al instalar paquetes",
    whatHappensIfDeleted: "Futuras instalaciones/actualizaciones de Homebrew descargarán de nuevo",
    howToRegenerate: "Homebrew descarga automáticamente cuando instalas o actualizas paquetes",
  },

  cache_general: {
    description: "Caché general del sistema (aplicaciones varias)",
    safetyLevel: "safe",
    safetyMessage: "✅ SEGURO - Las aplicaciones lo regeneran automáticamente",
    whatHappensIfDeleted: "Algunas aplicaciones pueden tardar más en cargar la primera vez",
    howToRegenerate: "Cada aplicación regenera su caché automáticamente cuando lo necesita",
  },

  docker_images: {
    description: "Imágenes Docker descargadas o construidas (ej: ubuntu, node, postgres)",
    safetyLevel: "caution",
    safetyMessage: "⚠️ PRECAUCIÓN - Regenerable pero puede tardar mucho",
    whatHappensIfDeleted:
      "Tendrás que volver a descargar o construir las imágenes la próxima vez que las necesites",
    howToRegenerate: "docker pull <imagen> o docker build para regenerarlas (puede tardar 5-30 minutos)",
    warning: "Si tienes imágenes personalizadas sin Dockerfile guardado, las perderás",
  },

  docker_containers: {
    description: "Contenedores Docker parados (instancias de imágenes que no están corriendo)",
    safetyLevel: "caution",
    safetyMessage: "⚠️ PRECAUCIÓN - Perderás la configuración del contenedor",
    whatHappensIfDeleted: "Perderás los contenedores parados y su configuración específica",
    howToRegenerate: "docker run para crear nuevos contenedores desde las imágenes",
    warning: "Si tenías configuración específica en un contenedor (env vars, puertos), tendrás que recrearla",
  },

  docker_volumes: {
    description: "Volúmenes Docker (almacenamiento persistente de datos)",
    safetyLevel: "danger",
    safetyMessage: "🚨 PELIGRO - Contiene DATOS reales (bases de datos, archivos)",
    whatHappensIfDeleted: "PERDERÁS PERMANENTEMENTE los datos almacenados (ej: bases de datos, archivos)",
    howToRegenerate: "NO SE PUEDE REGENERAR - Los datos se pierden para siempre",
    warning:
      "⚠️ ALERTA: Si tienes bases de datos en volúmenes (MySQL, PostgreSQL, MongoDB), perderás TODOS los datos. Haz backup primero!",
  },

  docker_build_cache: {
    description: "Caché de builds de Docker (capas intermedias de construcción)",
    safetyLevel: "safe",
    safetyMessage: "✅ SEGURO - Solo acelera futuros builds",
    whatHappensIfDeleted: "Los futuros builds de Docker tardarán más la primera vez (sin caché)",
    howToRegenerate: "Docker cachea automáticamente al hacer builds",
  },

  xcode_derived: {
    description: "DerivedData de Xcode (builds intermedios, índices, logs)",
    safetyLevel: "safe",
    safetyMessage: "✅ SEGURO - Xcode lo regenera automáticamente al compilar",
    whatHappensIfDeleted: "La próxima compilación tardará más (build desde cero)",
    howToRegenerate: "Xcode regenera todo automáticamente cuando compiles tu proyecto",
  },

  xcode_archives: {
    description: "Archives de Xcode (versiones compiladas y archivadas de apps)",
    safetyLevel: "caution",
    safetyMessage: "⚠️ PRECAUCIÓN - Útil para debugging de versiones antiguas",
    whatHappensIfDeleted: "Perderás las versiones archivadas de tu app (útiles para debugging)",
    howToRegenerate: "Necesitarías recompilar esas versiones específicas si las necesitas",
    warning: "Solo borra archives de versiones muy antiguas que ya no necesites debuggear",
  },

  xcode_device_support: {
    description: "Símbolos de debug de dispositivos iOS/watchOS antiguos",
    safetyLevel: "safe",
    safetyMessage: "✅ SEGURO - Xcode lo descarga de nuevo si conectas el dispositivo",
    whatHappensIfDeleted: "Si conectas un dispositivo con esa versión de iOS, Xcode lo descargará de nuevo",
    howToRegenerate: "Xcode descarga automáticamente al conectar un dispositivo",
    warning: "Solo borra versiones de iOS muy antiguas (ej: iOS 12, iOS 13)",
  },
};

// Get info for a specific item type
export function getItemInfo(itemName: string, category?: string): ItemInfo {
  // Try exact match first
  if (itemInfoMap[itemName]) {
    return itemInfoMap[itemName];
  }

  // Try category-based matching
  if (category === "node_modules") {
    return itemInfoMap.node_modules;
  }

  if (category === "cache") {
    if (itemName.includes("npm") || itemName.includes(".npm")) {
      return itemInfoMap.cache_npm;
    }
    if (itemName.includes("yarn")) {
      return itemInfoMap.cache_yarn;
    }
    if (itemName.includes("pnpm")) {
      return itemInfoMap.cache_pnpm;
    }
    if (itemName.includes("Code")) {
      return itemInfoMap.cache_vscode;
    }
    if (itemName.includes("Chrome")) {
      return itemInfoMap.cache_chrome;
    }
    if (itemName.includes("Homebrew")) {
      return itemInfoMap.cache_homebrew;
    }
    return itemInfoMap.cache_general;
  }

  if (category === "docker") {
    if (itemName.includes("Images")) {
      return itemInfoMap.docker_images;
    }
    if (itemName.includes("Containers")) {
      return itemInfoMap.docker_containers;
    }
    if (itemName.includes("Volumes")) {
      return itemInfoMap.docker_volumes;
    }
    if (itemName.includes("Build Cache") || itemName.includes("cache")) {
      return itemInfoMap.docker_build_cache;
    }
    return itemInfoMap.docker_images;
  }

  if (category === "xcode") {
    if (itemName.includes("DerivedData")) {
      return itemInfoMap.xcode_derived;
    }
    if (itemName.includes("Archives")) {
      return itemInfoMap.xcode_archives;
    }
    if (itemName.includes("DeviceSupport")) {
      return itemInfoMap.xcode_device_support;
    }
    return itemInfoMap.xcode_derived;
  }

  // Default fallback
  return {
    description: "Archivo o carpeta del sistema",
    safetyLevel: "caution",
    safetyMessage: "⚠️ PRECAUCIÓN - Verifica antes de borrar",
    whatHappensIfDeleted: "Depende del tipo de archivo",
    howToRegenerate: "Puede variar según el tipo",
    warning: "Asegúrate de saber qué es este archivo antes de borrarlo",
  };
}

// Get safety color for badges
export function getSafetyColor(level: "safe" | "caution" | "danger"): string {
  switch (level) {
    case "safe":
      return "#10b981"; // Green
    case "caution":
      return "#f59e0b"; // Orange
    case "danger":
      return "#ef4444"; // Red
  }
}

// Get safety badge text
export function getSafetyBadge(level: "safe" | "caution" | "danger"): string {
  switch (level) {
    case "safe":
      return "✅ Safe";
    case "caution":
      return "⚠️ Caution";
    case "danger":
      return "🚨 Danger";
  }
}

