// helpers/imageHelper.js
export const getImageSource = (image, index = 0) => {
  if (!image) return null;

  // If array, pick the correct index
  if (Array.isArray(image)) {
    const img = image[index] || image[0];
    return typeof img === "number" ? img : { uri: img };
  }

  // Single image
  return typeof image === "number" ? image : { uri: image };
};
