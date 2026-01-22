import { imageMap, fallbackImage } from "../../assets/images/imageMap.js";

const COLOR_TOKENS = {
  "röd": ["Rod", "Roda", "rod", "roda"],
  "svart": ["Svart", "svart"],
  "vit": ["Vit", "vit"],
};

function findCurrentToken(imageKey) {
  for (const color of Object.keys(COLOR_TOKENS)) {
    for (const token of COLOR_TOKENS[color]) {
      if (imageKey.includes(token)) return token;
    }
  }
  return null;
}

function pickReplacementToken(currentToken, selectedColor) {
  const options = COLOR_TOKENS[selectedColor] || [];

  if (!currentToken) {
    return options[0] || null;
  }

  if (currentToken === "Roda" || currentToken === "roda") {
    if (selectedColor === "röd") return currentToken;
  }

  const isLower = currentToken === currentToken.toLowerCase();
  const preferred = options.find((t) => (isLower ? t === t.toLowerCase() : t[0] === t[0].toUpperCase()));

  return preferred || options[0] || null;
}

export function getImageKeyByColor(baseImageKey, selectedColor) {
  if (!baseImageKey) return null;
  if (!selectedColor) return baseImageKey;

  const currentToken = findCurrentToken(baseImageKey);
  const nextToken = pickReplacementToken(currentToken, selectedColor);

  if (!currentToken || !nextToken) return baseImageKey;

  return baseImageKey.replace(currentToken, nextToken);
}

export function getImageSourceByColor(baseImageKey, selectedColor) {
  const nextKey = getImageKeyByColor(baseImageKey, selectedColor);
  return imageMap[nextKey] || fallbackImage;
}
