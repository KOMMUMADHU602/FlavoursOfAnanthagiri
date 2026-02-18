import React from "react";
import { motion } from "framer-motion";
import heroImage from "./assets/menu1.png";
import biryani from "./assets/biryani.png";
import room from "./assets/room.png";
import { useState } from "react";


export default function App() {

 const menuItems = [
  { name: "Chicken Dum Biryani", price: 240 },
  { name: "Mutton Biryani", price: 350 },
  { name: "Veg Biryani", price: 200 },
  { name: "Butter Chicken", price: 250 },
  { name: "Chicken Kolhapuri", price: 260 },
  { name: "Chilli Chicken", price: 220 },
  { name: "Paneer Butter Masala", price: 220 },
  { name: "Veg Manchurian", price: 160 },
  { name: "Veg Manchow Soup", price: 120 },
  { name: "Sweet Corn Soup", price: 110 },
  { name: "Lemon Coriander Soup", price: 110 },
  { name: "Garlic Naan", price: 60 },
];

  const phoneNumber = "919391330847";

  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (item) => {
    const exists = cart.find(i => i.name === item.name);
    if (exists) {
      setCart(cart.map(i =>
        i.name === item.name
          ? { ...i, qty: i.qty + 1 }
          : i
      ));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const removeFromCart = (name) => {
    setCart(cart.filter(item => item.name !== name));
  };

  const getTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.qty, 0);
  };

  const sendWhatsAppOrder = () => {
    let message = `Hello Flavours of Ananthagiri 👑\n\nI would like to order:\n\n`;

    cart.forEach(item => {
      message += `🍽 ${item.name} x ${item.qty} - ₹${item.price * item.qty}\n`;
    });

    message += `\n💰 Total: ₹${getTotal()}\n\nPlease confirm availability.\nThank you!`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  };

  const handleOrder = (item) => {
  const message = `
Hello Flavours of Ananthagiri 👑

I would like to order:

🍽 Item: ${item.name}
💰 Price: ₹${item.price}

Please confirm availability.

Thank you!
  `;

  const encodedMessage = encodeURIComponent(message);
  window.open(
    `https://wa.me/${phoneNumber}?text=${encodedMessage}`,
    "_blank"
  );
};


  return (
    <div className="bg-[#0c1f18] text-white overflow-x-hidden">

      {/* NAVBAR */}
      <nav className="fixed w-full backdrop-blur-lg bg-black/30 border-b border-white/10 px-10 py-5 flex justify-between z-50">
        <h1 className="luxury-title text-2xl tracking-wide">
          Flavours of Ananthagiri
        </h1>
        <div className="space-x-6 hidden md:block">
          <a href="#menu" className="hover:text-[#d4af37]">Menu</a>
          <a href="#chef" className="hover:text-[#d4af37]">Chef</a>
          <a href="#gallery" className="hover:text-[#d4af37]">Gallery</a>
          <a href="#contact" className="hover:text-[#d4af37]">Contact</a>
        </div>
        <button
  onClick={() => setCartOpen(true)}
  className="ml-6 bg-[#d4af37] text-black px-4 py-2 rounded-full font-semibold"
>
  Cart ({cart.length})
</button>

      </nav>


      {/* HERO */}
      <section className="h-screen relative flex items-center justify-center text-center">

        <img
          src={heroImage}
          className="absolute w-full h-full object-cover opacity-30 scale-110"
          alt="Luxury Dining"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative z-10 px-6"
        >
          <h2 className="luxury-title text-6xl md:text-7xl mb-6">
            Where Flavor Meets Elevation
          </h2>

          <p className="text-white/70 max-w-xl mx-auto mb-8">
            A serene luxury dining experience nestled in Ananthagiri Hills.
          </p>

          <a
            href="https://wa.me/919391330847"
            className="bg-[#d4af37] text-black px-8 py-4 rounded-full font-semibold gold-glow hover:scale-105 transition"
          >
            Reserve Now
          </a>
        </motion.div>
      </section>

      <div className="section-divider"></div>
{/* MENU */}
<section id="menu" className="py-28 px-10 bg-[#0f2b22]">
  <h3 className="luxury-title text-4xl text-center mb-20">
    Our Signature Menu
  </h3>

  <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">

    {menuItems.map((item, index) => (
      <motion.div
        key={index}
        whileHover={{ y: -8 }}
        className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 flex flex-col justify-between shadow-xl"
      >
        <div>
          <h4 className="text-2xl mb-4">{item.name}</h4>
          <p className="text-[#d4af37] text-xl mb-6">
            ₹{item.price}
          </p>
        </div>

        <div className="flex gap-3 mt-auto">
  <button
    onClick={() => handleOrder(item)}
    className="flex-1 bg-[#d4af37] text-black py-2 rounded-full font-semibold hover:scale-105 transition"
  >
    Order Now
  </button>

  <button
    onClick={() => addToCart(item)}
    className="flex-1 border border-[#d4af37] text-[#d4af37] py-2 rounded-full font-semibold hover:bg-[#d4af37] hover:text-black transition"
  >
    Add
  </button>
</div>

      </motion.div>
    ))}

  </div>
</section>


      <div className="section-divider"></div>

      {/* CHEF SPOTLIGHT */}
      <section id="chef" className="py-24 px-10 text-center">
        <h3 className="luxury-title text-4xl mb-12">
          Chef’s Philosophy
        </h3>

        <p className="max-w-3xl mx-auto text-white/70 text-lg">
          Our culinary philosophy blends authentic Telangana spices with refined
          presentation. Every dish is crafted with precision, passion, and a
          deep respect for tradition.
        </p>
      </section>

      <div className="section-divider"></div>

      {/* GALLERY */}
<section id="gallery" className="py-28 px-10 bg-black/20">
  <h3 className="luxury-title text-4xl text-center mb-20">
    Ambience & Experience
  </h3>

  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">

    {[heroImage, biryani, room].map((image, index) => (
      <motion.div
        key={index}
        whileHover={{ scale: 1.03 }}
        className="relative group"
      >
        {/* Golden Frame */}
        <div className="absolute inset-0 rounded-3xl border border-[#d4af37]/40 group-hover:border-[#d4af37] transition duration-500"></div>

        <div className="overflow-hidden rounded-3xl h-[450px]">
          <img
            src={image}
            alt="Gallery"
            className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
          />
        </div>

        {/* Overlay Title */}
        <div className="absolute bottom-6 left-6 text-white opacity-0 group-hover:opacity-100 transition duration-500">
          <p className="luxury-title text-xl tracking-wide">
            Luxury Experience
          </p>
        </div>
      </motion.div>
    ))}

  </div>
</section>

      <div className="section-divider"></div>
      {cartOpen && (
  <div className="fixed right-0 top-0 h-full w-96 bg-black/95 backdrop-blur-xl p-6 z-50 overflow-y-auto shadow-2xl transition-transform duration-300"
>
    
    <button
      onClick={() => setCartOpen(false)}
      className="text-white mb-6"
    >
      Close ✕
    </button>

    <h3 className="luxury-title text-2xl mb-6">
      Your Cart
    </h3>

    {cart.length === 0 && <p>No items added.</p>}

    {cart.map(item => (
      <div key={item.name} className="mb-4 border-b border-white/20 pb-3">
        <p>{item.name}</p>
        <div className="flex items-center gap-3">
  <button
    onClick={() =>
      setCart(cart.map(i =>
        i.name === item.name && i.qty > 1
          ? { ...i, qty: i.qty - 1 }
          : i
      ))
    }
    className="px-2 bg-white/10 rounded"
  >
    −
  </button>

  <span>{item.qty}</span>

  <button
    onClick={() =>
      setCart(cart.map(i =>
        i.name === item.name
          ? { ...i, qty: i.qty + 1 }
          : i
      ))
    }
    className="px-2 bg-white/10 rounded"
  >
    +
  </button>
</div>

        <p>₹{item.price * item.qty}</p>
        <button
          onClick={() => removeFromCart(item.name)}
          className="text-red-400 text-sm"
        >
          Remove
        </button>
      </div>
    ))}

    {cart.length > 0 && (
      <>
        <div className="mt-6 font-semibold">
          Total: ₹{getTotal()}
        </div>

        <button
          onClick={sendWhatsAppOrder}
          className="mt-6 w-full bg-[#d4af37] text-black py-3 rounded-full font-semibold hover:scale-105 transition"
        >
          Confirm Order
        </button>
      </>
    )}
  </div>
)}


      {/* FOOTER */}
      <footer id="contact" className="py-16 text-center">
        <h4 className="luxury-title text-3xl mb-6">
          Flavours of Ananthagiri
        </h4>

        <p className="text-white/60">
          Ananthagiri Hills, Telangana
        </p>

        <p className="text-white/60">
          Call: 063000 83321
        </p>

        <p className="text-white/40 mt-6">
          © 2026 All Rights Reserved
        </p>
      </footer>

    </div>
  );


};


