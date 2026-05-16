const valuesCatalog = [
  {
    id: 1,
    brand: "Apple",
    model: "MacBook Air 13 (M5)",
    price: 1099,
    image:
      "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQHDCSV5pvCNClQI3psglrR0mpVqAQdGg0tWlkaDmmLfVKte-37oAM7-12164k9MkyakjmaXjztwO1lXSmJpe4lvksJCnI1z9TZ0P-NqHCrTjCEuBjnOcen-LNXsTZP0xkQsDs6cg&usqp=CAc",
    details: {
      processor: "Apple M5 (10-core)",
      ram: "16GB",
      storage: "512GB SSD",
      display: "13.6-inch Liquid Retina",
    },
  },
  {
    id: 2,
    brand: "Dell",
    model: "XPS 14 (2026 Edition)",
    price: 1699,
    image:
      "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQlPaq5cpDvrgl3fUGhLKSD0kbPUu8eZnb9IdeNGkuUFJ4zwYcJ0MMzmrr7CHEKYipFdymccfaXj9g4M3WAANtPLSJSY535Rbf-kSjFzLXMJBBrmKeDBOOv&usqp=CAc",
    details: {
      processor: "Intel Core Ultra 7 355",
      ram: "32GB",
      storage: "1TB SSD",
      display: "14.5-inch 3.2K OLED Touch",
    },
  },
  {
    id: 3,
    brand: "Asus",
    model: "ROG Zephyrus G16",
    price: 2299,
    image:
      "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSIuxsGwEzxLSu9pEq3s8JV_soIH4gVuXy6ya1ZRCYhh9EhKcL7r5pBZ8jeWL54xvKllqCbO6gBu1I5spifkRdisahCT_Rp-dKNApDAnMG1pd2XgRJL&usqp=CAc",
    details: {
      processor: "Intel Core Ultra 9 386H",
      ram: "32GB",
      storage: "2TB SSD",
      gpu: "RTX 5080",
      display: "16-inch 240Hz OLED",
    },
  },
  {
    id: 4,
    brand: "Lenovo",
    model: "ThinkPad X1 Carbon Gen 14",
    price: 1850,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjmDS2eFOCTtCnW3zfr3CIH-EXWR9fC6lnpQ&s",
    details: {
      processor: "Intel Core Ultra 7 (vPro)",
      ram: "32GB",
      storage: "1TB SSD",
      display: "14-inch 2.8K PrivacyGuard",
    },
  },
  {
    id: 5,
    brand: "HP",
    model: "OmniBook Ultra 14",
    price: 1449,
    image:
      "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTUmGvagLIEq6d8SVLCawYJTDrcVv_0ZW_7euVeWYv7fIVAMMw1Xh7_AjZuxkxCsGSMLLMihPpS0r70iWUABqsyZYxjYdzQXhfQzZ2VXEp10-jXwc5deiW7QkYcIStyECk1OW3vvWmxAaY&usqp=CAc",
    details: {
      processor: "AMD Ryzen AI 9 HX 375",
      ram: "16GB",
      storage: "1TB SSD",
      display: "14-inch 2.2K IPS",
    },
  },
  {
    id: 6,
    brand: "Microsoft",
    model: "Surface Laptop 7",
    price: 999,
    image:
      "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRTXDLgEUEevkz6TWxQBqJPhr4eh1glz5cbbqXG_lqA-eiyrr9bk83WNQPEsvEN-7kW9cSzju80BbjEgKTdn32hs_zR-ntK_ilnJI0LjKsGfd2ZCm23AYBMZBFKnUl6&usqp=CAc",
    details: {
      processor: "Snapdragon X Elite 2",
      ram: "16GB",
      storage: "256GB SSD",
      display: "13.8-inch PixelSense",
    },
  },
  {
    id: 7,
    brand: "Apple",
    model: "MacBook Pro 14 (M5 Pro)",
    price: 1999,
    image:
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&h=400&fit=crop",
    details: {
      processor: "Apple M5 Pro",
      ram: "24GB",
      storage: "512GB SSD",
      display: "14.2-inch Liquid Retina XDR",
    },
  },
  {
    id: 8,
    brand: "Razer",
    model: "Blade 16 (2026)",
    price: 2999,
    image:
      "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=600&h=400&fit=crop",
    details: {
      processor: "Intel Core i9-15900HX",
      ram: "32GB",
      storage: "2TB SSD",
      gpu: "RTX 5090",
      display: "16-inch Dual-Mode Mini-LED",
    },
  },
  {
    id: 9,
    brand: "Samsung",
    model: "Galaxy Book6 Ultra",
    price: 2450,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
    details: {
      processor: "Intel Core Ultra 7 356H",
      ram: "32GB",
      storage: "1TB SSD",
      gpu: "RTX 5060",
      display: "16-inch Dynamic AMOLED 2X",
    },
  },
  {
    id: 10,
    brand: "Framework",
    model: "Framework 13 (DIY Edition)",
    price: 849,
    image:
      "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcT1vvU8nvb7Oa4-rdZ8aGm00P7MDChqpADYUp1n7KYpEUzniOWlcp0JeNx5f8S35p6GS76WfbR9utOknuTbazyBWz62L_tRG9lYNJE9HjD-NT20KOfCBcYsCHLiBnKsmOZesuSZXAi6Ug&usqp=CAc",
    details: {
      processor: "Intel Core Ultra 5",
      ram: "Modular",
      storage: "Modular",
      display: "13.5-inch 2.2K",
    },
  },
  {
    id: 11,
    brand: "Acer",
    model: "Swift Edge 16 AI",
    price: 1299,
    image:
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&h=400&fit=crop",
    details: {
      processor: "AMD Ryzen AI 7",
      ram: "16GB",
      storage: "1TB SSD",
      display: "16-inch 3.2K OLED",
    },
  },
  {
    id: 12,
    brand: "Apple",
    model: "MacBook Neo",
    price: 599,
    image:
      "https://images.unsplash.com/photo-1511385348-a52b4a160dc2?w=600&h=400&fit=crop",
    details: {
      processor: "Apple A18 Pro",
      ram: "8GB",
      storage: "256GB SSD",
      display: "13-inch Retina LED",
    },
  },
  {
    id: 13,
    brand: "MSI",
    model: "Prestige 14 Flip AI+",
    price: 1399,
    image:
      "https://images.unsplash.com/photo-1504707748692-419802cf939d?w=600&h=400&fit=crop",
    details: {
      processor: "Intel Core Ultra 7",
      ram: "16GB",
      storage: "1TB SSD",
      display: "14-inch FHD+ Touch",
    },
  },
  {
    id: 14,
    brand: "Lenovo",
    model: "Yoga Slim 7i Aura",
    price: 1250,
    image:
      "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?w=600&h=400&fit=crop",
    details: {
      processor: "Intel Core Ultra 7 355",
      ram: "16GB",
      storage: "512GB SSD",
      display: "14-inch 2.8K OLED",
    },
  },
  {
    id: 15,
    brand: "Asus",
    model: "Zenbook S 14",
    price: 1499,
    image:
      "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=600&h=400&fit=crop",
    details: {
      processor: "Intel Core Ultra 7 258V",
      ram: "32GB",
      storage: "1TB SSD",
      display: "14-inch 3K OLED",
    },
  },
  {
    id: 16,
    brand: "HP",
    model: "EliteBook 1040 G12",
    price: 1780,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop",
    details: {
      processor: "Intel Core Ultra 7 vPro",
      ram: "32GB",
      storage: "512GB SSD",
      display: "14-inch WUXGA",
    },
  },
  {
    id: 17,
    brand: "Gigabyte",
    model: "Aorus 17X (2026)",
    price: 3200,
    image:
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&h=400&fit=crop",
    details: {
      processor: "Intel Core i9-15900HX",
      ram: "64GB",
      storage: "4TB SSD",
      gpu: "RTX 5090",
      display: "17.3-inch QHD 240Hz",
    },
  },
  {
    id: 18,
    brand: "LG",
    model: "Gram Pro 16",
    price: 1599,
    image:
      "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?w=600&h=400&fit=crop",
    details: {
      processor: "Intel Core Ultra 7",
      ram: "16GB",
      storage: "1TB SSD",
      display: "16-inch WQXGA IPS",
    },
  },
  {
    id: 19,
    brand: "Microsoft",
    model: "Surface Pro 11",
    price: 1099,
    image:
      "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSkcScGNErgQWhhIRsQRFYL7qYjolJVDGNGIlJV4Zw4qfecxPeCrW6ORRdIX-hVbMv4V7_2aTm6YdB7cPR-DFZWIOvZSaR1-PnEUHTFLRB5GDHoQFFu-J210jxap9YvVg&usqp=CAc",
    details: {
      processor: "Snapdragon X Plus",
      ram: "16GB",
      storage: "512GB SSD",
      display: "13-inch OLED 120Hz",
    },
  },
  {
    id: 20,
    brand: "Alienware",
    model: "m18 R3",
    price: 2599,
    image:
      "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTBJp7QbFYxUQLKJMFo4pK-l2KFyJJzt1vJuN9jyiiXcUIwKWCxACYjrJ8JF6d5tqWF336Yal6Ac6CybVQhdnh38siQ8wGr2VBRkWGHZ1RLwojWG7GScxg3-2dBqGl9_RwTQqAaJrvvyA&usqp=CAc",
    details: {
      processor: "AMD Ryzen 9 9950HX",
      ram: "32GB",
      storage: "2TB SSD",
      gpu: "RTX 5080",
      display: "18-inch QHD+",
    },
  },
  {
    id: 21,
    brand: "Acer",
    model: "Aspire Go 15",
    price: 499,
    image:
      "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRQ8aKuZmJndDxalBdrf2DE0nRH-gWhB6osNTTkxQwlcWORWQ4HURlCWEYrcX2VtjM_R0Cz-g9BQiJ1c3YowbOB4qoh6A8kvKK_eQOtRwcb_m4TReB12P6Lq-X8Ao4F&usqp=CAc",
    details: {
      processor: "Intel Core 3 100U",
      ram: "8GB",
      storage: "256GB SSD",
      display: "15.6-inch FHD",
    },
  },
  {
    id: 22,
    brand: "Apple",
    model: "MacBook Pro 16 (M5 Max)",
    price: 3499,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop",
    details: {
      processor: "Apple M5 Max",
      ram: "48GB",
      storage: "1TB SSD",
      display: "16.2-inch Liquid Retina XDR",
    },
  },
  {
    id: 23,
    brand: "Dell",
    model: "Inspiron 16 Plus",
    price: 1149,
    image:
      "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=600&h=400&fit=crop",
    details: {
      processor: "Intel Core Ultra 7 256V",
      ram: "16GB",
      storage: "512GB SSD",
      display: "16-inch 2.5K IPS",
    },
  },
  {
    id: 24,
    brand: "Lenovo",
    model: "Legion 9i Gen 11",
    price: 3800,
    image:
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&h=400&fit=crop",
    details: {
      processor: "Intel Core i9-15900HX",
      ram: "64GB",
      storage: "2TB SSD",
      gpu: "RTX 5090",
      display: "16-inch Mini-LED 3.2K",
    },
  },
  {
    id: 25,
    brand: "HP",
    model: "Pavilion Aero 13",
    price: 799,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
    details: {
      processor: "AMD Ryzen 7 9800U",
      ram: "16GB",
      storage: "512GB SSD",
      display: "13.3-inch 2.5K",
    },
  },
  {
    id: 26,
    brand: "Asus",
    model: "ProArt PZ13",
    price: 1099,
    image:
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/84/8905914/1.jpg?4014",
    details: {
      processor: "Snapdragon X Plus",
      ram: "16GB",
      storage: "1TB SSD",
      display: "13.3-inch 3K OLED Detachable",
    },
  },
  {
    id: 27,
    brand: "MSI",
    model: "Titan GT77 AI+",
    price: 4999,
    image:
      "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=600&h=400&fit=crop",
    details: {
      processor: "Intel Core Ultra 9 386H",
      ram: "128GB",
      storage: "4TB SSD",
      gpu: "RTX 5090",
      display: "17.3-inch 4K Mini-LED",
    },
  },
  {
    id: 28,
    brand: "Panasonic",
    model: "Toughbook 55 MK4",
    price: 2600,
    image: "https://m.media-amazon.com/images/I/41w0JvyO4sL._SS1000_.jpg",
    details: {
      processor: "Intel Core i5-14th Gen",
      ram: "16GB",
      storage: "512GB SSD",
      display: "14-inch Rugged Touch",
    },
  },
  {
    id: 29,
    brand: "Honor",
    model: "MagicBook Pro 16 AI",
    price: 1200,
    image:
      "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSzRNo4yjoWTXtqz5Dq30z3BCYsHXAeyCEeBBU2AiVyHKaA2QQy8zoy7hsTbHnQgUsrLSDqFQGWyzgUWB9K55Tpy4LgVE86SAZv1CCC-3ig41O6QgnlhE-EwN49FOAoH9obhXTxTXPOVA&usqp=CAc",
    details: {
      processor: "Intel Core Ultra 7",
      ram: "24GB",
      storage: "1TB SSD",
      display: "16-inch 3K 165Hz",
    },
  },
  {
    id: 30,
    brand: "Huawei",
    model: "MateBook X Pro (2026)",
    price: 1900,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop",
    details: {
      processor: "Intel Core Ultra 9",
      ram: "32GB",
      storage: "2TB SSD",
      display: "14.2-inch OLED 120Hz",
    },
  },
];

const noResults = document.getElementById("no-results");

let gadgets = valuesCatalog.map(function (values) {
  return `
      <div class="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-slate-100 overflow-hidden transition-all duration-300 flex flex-col">
            <div class="relative h-48 overflow-hidden bg-slate-100">
                <img 
                    src="${values.image}" 
                    alt="${values.model}" 
                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    
                />
                <div class="absolute top-3 right-3">
                    <span class="bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-slate-700 shadow-sm">
                        ${values.brand}
                    </span>
                </div>
            </div>
            
            <div class="p-5 flex-1 flex flex-col">
                <div class="mb-2">
                    <h3 class="font-bold text-slate-900 text-lg leading-tight group-hover:text-blue-600 transition-colors">
                        ${values.model}
                    </h3>
                </div>

                <div class="space-y-2 mb-4 flex-1">
                    <div class="flex items-center gap-2 text-slate-500 text-sm">
                        <i class="fas fa-microchip w-4"></i>
                        <span>${values.details.processor}</span>
                    </div>
                    <div class="flex items-center gap-2 text-slate-500 text-sm">
                        <i class="fas fa-memory w-4"></i>
                        <span>${values.details.ram} RAM</span>
                    </div>
                    <div class="flex items-center gap-2 text-slate-500 text-sm">
                        <i class="fas fa-hdd w-4"></i>
                        <span>${values.details.storage}</span>
                    </div>
                    <div class="flex items-center gap-2 text-slate-500 text-sm">
                        <i class="fas fa-desktop w-4"></i>
                        <span>${values.details.display}</span>
                    </div>
                </div>

                <div class="flex items-center justify-between pt-4 border-t border-slate-50">
                    <div class="text-2xl font-black text-slate-900">
                        $${values.price.toLocaleString()}
                    </div>
                    
                </div>
            </div>
        </div>
    `;
});

document.getElementById("displayer").innerHTML = gadgets.join("");

function searchGadget() {
  let input = document.querySelector("#search").value;

  let valuesSearch = valuesCatalog.filter(function (values) {
    return values.brand.toLowerCase().includes(input.toLowerCase());
  });

  if (valuesSearch.length === 0) {
    noResults.classList.remove("hidden");
    document.getElementById("displayer").innerHTML = "";

  } else {
    noResults.classList.add("hidden");

    let filterMap = valuesSearch.map(function (value) {
      return `
        <div class="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-slate-100 overflow-hidden transition-all duration-300 flex flex-col">
            <div class="relative h-48 overflow-hidden bg-slate-100">
                <img 
                    src="${value.image}" 
                    alt="${value.model}" 
                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    
                />
                <div class="absolute top-3 right-3">
                    <span class="bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-slate-700 shadow-sm">
                        ${value.brand}
                    </span>
                </div>
            </div>
            
            <div class="p-5 flex-1 flex flex-col">
                <div class="mb-2">
                    <h3 class="font-bold text-slate-900 text-lg leading-tight group-hover:text-blue-600 transition-colors">
                        ${value.model}
                    </h3>
                </div>

                <div class="space-y-2 mb-4 flex-1">
                    <div class="flex items-center gap-2 text-slate-500 text-sm">
                        <i class="fas fa-microchip w-4"></i>
                        <span>${value.details.processor}</span>
                    </div>
                    <div class="flex items-center gap-2 text-slate-500 text-sm">
                        <i class="fas fa-memory w-4"></i>
                        <span>${value.details.ram} RAM</span>
                    </div>
                    <div class="flex items-center gap-2 text-slate-500 text-sm">
                        <i class="fas fa-hdd w-4"></i>
                        <span>${value.details.storage}</span>
                    </div>
                    <div class="flex items-center gap-2 text-slate-500 text-sm">
                        <i class="fas fa-desktop w-4"></i>
                        <span>${value.details.display}</span>
                    </div>
                </div>

                <div class=" pt-4 border-t border-slate-50">
                    <div class="text-2xl font-black text-slate-900">
                        $${value.price.toLocaleString()}
                    </div>

                </div>
            </div>
        </div>
    `;
    });

    document.getElementById("displayer").innerHTML = filterMap.join("");
  }
}
