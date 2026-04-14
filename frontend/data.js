import headphone from "./src/assets/headphone.jpg";
import earbuds from "./src/assets/earbuds.jpg";
import keyboard from "./src/assets/keyboard.jpg";
import laptopstand from "./src/assets/laptopstand.jpg";
import externalharddrive from "./src/assets/externalharddrive.jpg";
import mouse from "./src/assets/mouse.jpg";
import phonestand from "./src/assets/phonestand.jpg";
import portablecharger from "./src/assets/portablecharger.jpg";
import speaker from "./src/assets/speaker.jpg";
import tabletstand from "./src/assets/tabletstand.jpg";
import wristwatch from "./src/assets/wristwatch.jpg";



export const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 120,
    category: "Electronics",
    description: "High quality wireless headphones with noise cancellation.",
    image: headphone,
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 180,
    category: "Electronics",
    description: "Track your fitness and notifications with this smart watch.",
    image: wristwatch,
  },
  {
    id: 3,
    name: "Gaming Mouse",
    price: 45,
    category: "Accessories",
    description: "High precision gaming mouse with customizable buttons.",
    image: mouse,
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 95,
    category: "Accessories",
    description: "RGB mechanical keyboard with fast response switches.",
    image: keyboard,
  },
  {
    id: 5,
    name: "Laptop Stand",
    price: 35,
    category: "Office",
    description: "Adjustable aluminum laptop stand for better ergonomics.",
    image: laptopstand,
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    price: 75,
    category: "Electronics",
    description: "Portable speaker with deep bass and long battery life.",
    image: speaker,
  },

  {
    id: 7,
    name: "External SSD",
    price: 150,
    category: "Storage",
    description: "Fast portable SSD with 1TB storage capacity.",
    image: externalharddrive,
  },

  // {
  //   id: 8,
  //   name: "Desk Lamp",
  //   price: 25,
  //   category: "Office",
  //   description: "LED desk lamp with adjustable brightness levels.",
  //   image: ,
  // },
  {
    id: 9,
    name: "Phone Tripod",
    price: 30,
    category: "Accessories",
    description: "Flexible tripod stand for smartphones and small cameras.",
    image: phonestand,
  },
  {
    id: 10,
    name: "Portable Charger",
    price: 50,
    category: "Electronics",
    description: "10000mAh power bank for charging devices on the go.",
    image: portablecharger,
  },
  {
    id: 11,
    name: "Noise Cancelling Earbuds",
    price: 110,
    category: "Electronics",
    description: "Compact earbuds with active noise cancellation.",
    image: earbuds,
  },
  {
    id: 12,
    name: "Tablet Stand",
    price: 20,
    category: "Office",
    description: "Foldable stand for tablets and smartphones.",
    image: tabletstand,
  },
];
