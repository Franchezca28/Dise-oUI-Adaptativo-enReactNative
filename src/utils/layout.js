export function getLayoutMode(width) {
  if (width >= 768) {
    return "tablet";
  } else {
    return "mobile";
  }
}