// products.js
export const PRODUCTS = [
  {
    id: "p1",
    name: "Cucina French Fries",
    pack: "1 Pack",
    priceInr: 950,
    unitOptions: ["Per Carton", "Per Piece"],
    images: [
      require("../../assets/products/frenchfries.png"), // local image
      
    ],
    discountPercent: 30,
    isInStock: true,
    details: "Crispy golden French fries made from premium potatoes.",
    specs: { "Net weight": "1 kg", "Pack type": "Bag" },
  },
  {
    id: "p2",
    name: "Cucina Chicken Burger 100 gm",
    pack: "1 Pack",
    priceInr: 800,
    unitOptions: ["Per Carton", "Per Piece"],
    images: [
      require("../../assets/products/chicken-burger.jpg"), // local image
     
    ],
    discountPercent: 20,
    isInStock: true,
    details: "Juicy and flavorful chicken burgers, perfect for a quick snack or meal.",
    specs: { "Net weight": "100 g", "Pieces per pack": "6" },
  },
//   {
//     id: "p3",
//     name: "Cucina Veggie Sandwich",
//     pack: "1 Pack",
//     priceInr: 650,
//     unitOptions: ["Per Sandwich", "Per Box"],
//     images: [require("../../assets/products/veggie-sandwich.webp")],
//     discountPercent: 15,
//     isInStock: true,
//     details: "Fresh vegetable sandwich with whole wheat bread and sauces.",
//     specs: { "Net weight": "120 g", "Servings": "1" },
//   },

  {
    id: "p4",
    name: "Cucina Chocolate Muffin",
    pack: "1 Pack",
    priceInr: 350,
    unitOptions: ["Per Muffin", "Per Box"],
    images: [require("../../assets/products/chocolate-muffin.jpg")],
    discountPercent: 10,
    isInStock: true,
    details: "Soft and moist chocolate muffins with chocolate chips.",
    specs: { "Net weight": "80 g", "Pieces per pack": "1" },
  },



  
];

// helper functions
export const getProductById = (id) => PRODUCTS.find((p) => p.id === id);

export const getRelatedProducts = (product, max = 6) => {
  if (!product) return [];
  return PRODUCTS.filter((p) => p.id !== product.id).slice(0, max);
};
