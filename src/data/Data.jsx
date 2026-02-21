// Category Data
import vegetables from "../assets/vegetables.png";
import dairy from "../assets/dairy.png";
import essentials from "../assets/essentials.png";
import snacks from "../assets/snacks.png";
export const categories = [
  {
    id: 1,
    name: "Vegetables",
    image: vegetables,
    bgColor: "bg-green-100",
    hoverColor: "group-hover:bg-green-200",
  },
  {
    id: 2,
    name: "Atta & Dals",
    image: essentials,
    bgColor: "bg-yellow-100",
    hoverColor: "group-hover:bg-yellow-200",
  },
  {
    id: 3,
    name: "Dairy & Milk",
    image: dairy,
    bgColor: "bg-blue-100",
    hoverColor: "group-hover:bg-blue-200",
  },
  {
    id: 4,
    name: "Snacks & Tea",
    image: snacks,
    bgColor: "bg-red-100",
    hoverColor: "group-hover:bg-red-200",
  },
];

// Features Data
import { Clock, CheckCircle, Phone } from "lucide-react";
export const features = [
  {
    icon: <Clock />,
    title: "Fast Delivery",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: <CheckCircle />,
    title: "Best Quality",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: <Phone />,
    title: "Easy Ordering",
    color: "bg-blue-100 text-blue-600",
  },
];

//NavBar Data
export const navItems = ["Home", "Categories", "Quick Order", "Contact"];

//Product Data
export const products = [
  { id: 1, name: "Fresh Milk (1L)", price: "₹60" },
  { id: 2, name: "Wheat Atta (5kg)", price: "₹210" },
  { id: 3, name: "Basmati Rice (1kg)", price: "₹90" },
  { id: 4, name: "Sunflower Oil (1L)", price: "₹140" },
  { id: 5, name: "Sugar (1kg)", price: "₹45" },
  { id: 6, name: "Tata Salt (1kg)", price: "₹25" },
  { id: 7, name: "Toor Dal (500g)", price: "₹85" },
  { id: 8, name: "Potatoes (1kg)", price: "₹30" },
  { id: 9, name: "Onions (1kg)", price: "₹35" },
  { id: 10, name: "Bread Packet", price: "₹40" },
];

//Footer Data
export const footerData = {
  phone: "9667753197",
  email: "apnaStore@gmail.com",
  address: "Shop No. 12, Main Market Road, Sector 4",
  timings: "7:00 AM - 10:00 PM"
} 
