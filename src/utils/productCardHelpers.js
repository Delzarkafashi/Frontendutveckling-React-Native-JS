import { imageMap, fallbackImage } from "../../assets/images/imageMap.js";

export function getProductImageSource(imageKey) {
  return imageMap[imageKey] || fallbackImage;
}

export function getShortDescription(description, maxWords = 10) {
  const full = (description || "").trim();
  if (!full) return "";

  const words = full.split(" ");
  if (words.length <= maxWords) return full;

  return words.slice(0, maxWords).join(" ") + " ...";
}
