const products = [
  [
    "Lenovo IdeaPad 5 Laptop",
    799.99,
    'Ultrabook with AMD Ryzen 5 and 15.6" display',
    2023,
  ],
  [
    "Samsung Galaxy S24 Smartphone",
    999.99,
    "Flagship phone with AMOLED display and triple camera",
    2024,
  ],
  [
    "Sony WH-1000XM5 Headphones",
    349.99,
    "Wireless noise-canceling headphones",
    2023,
  ],
  ["LG OLED C3 TV", 1299.0, "55-inch 4K OLED smart TV", 2024],
  [
    "PlayStation 5 Console",
    499.99,
    "Next-generation gaming console from Sony",
    2020,
  ],
  [
    "Apple iPad Air Tablet",
    599.0,
    "Slim tablet with M1 chip and Retina display",
    2022,
  ],
  [
    "Garmin Venu 3 Smartwatch",
    399.99,
    "Fitness smartwatch with GPS and heart rate monitor",
    2023,
  ],
  [
    "Xiaomi Band 8 Fitness Tracker",
    49.99,
    "Affordable activity tracker with AMOLED screen",
    2023,
  ],
  ["Canon EOS R6 Camera", 2299.0, "Mirrorless camera with 20-MP sensor", 2021],
  [
    "Logitech G502 HERO Gaming Mouse",
    89.99,
    "Wired mouse with adjustable DPI and RGB lighting",
    2022,
  ],
];

// ===================== Əsas Funksiyalar =====================

// [1] Yeni mal elave et
function addProduct(name, price, desc, year) {
  products.push([name, price, desc, year]);
  alert(`"${name}" məhsulu elave olundu.`);
}

// [2] Ada görə sil
function removeProductByName(name) {
  const index = products.findIndex(
    (p) => p[0].toLowerCase() === name.toLowerCase()
  );
  if (index !== -1) {
    const removed = products.splice(index, 1);
    alert(`"${removed[0][0]}" məhsulu silindi.`);
  } else {
    alert("Belə adda məhsul tapılmadı.");
  }
}

// [3] qiymet görə sırala
function sortByPrice() {
  products.sort((a, b) => a[1] - b[1]);
  alert("mehsullar qiymet görə sıralandı (artan sira).");
}

// [4] İl üzrə sırala
function sortByYear() {
  products.sort((a, b) => a[3] - b[3]);
  alert("mehsullar istehsal ilinə görə sıralandı (artan sira).");
}

// [5] Qiyməti dəyiş
function updatePrice(name, newPrice) {
  const product = products.find(
    (p) => p[0].toLowerCase() === name.toLowerCase()
  );
  if (product) {
    product[1] = newPrice;
    alert(`"${product[0]}" mehsulunun giymeti: ${newPrice} AZN olarag deyisdi`);
  } else {
    alert("ada uygun mehsul yoxdur.");
  }
}

// [6] Bütün malları göstər
function showProducts() {
  if (products.length === 0) {
    alert("Mehsul elave et, mensul yoxdur!");
    return;
  }

  let message = "Mehsullar: (F12 ile consoldan tam sekilde baxa bilersiz.)\n\n";
  products.forEach((p, i) => {
    message += `${i + 1}. ${p[0]}\n`;
    message += `  =>Qiymət: ${p[1]} AZN\n`;
    message += `  =>Təsvir: ${p[2]}\n`;
    message += `  =>İl: ${p[3]}\n\n`;
  });

  alert(message);
  console.log(message)
}

// ===================== İdarə Menyusu =====================
function menu() {
  while (true) {
    const choice = prompt(
      "Məhsul idarə sistemi:\n" +
        "1 - Yeni məhsul əlavə et\n" +
        "2 - Məhsulu ada görə sil\n" +
        "3 - qiymet görə sırala\n" +
        "4 - İl üzrə sırala\n" +
        "5 - Məhsulun qiymətini dəyiş\n" +
        "6 - Bütün mehsulları göstər\n" +
        "0 - Çıxış"
    );

    if (choice === null || choice === "0") {
      alert("Proqram dayandırıldı.");
      break;
    }

    switch (choice) {
      case "1":
        const n = prompt("Məhsulun adını daxil et:");
        const p = parseFloat(prompt("Qiymət:"));
        const d = prompt("Təsvir:");
        const y = parseInt(prompt("İl:"));
        addProduct(n, p, d, y);
        break;

      case "2":
        removeProductByName(prompt("Silinəcək məhsulun adını daxil et:"));
        break;

      case "3":
        sortByPrice();
        break;

      case "4":
        sortByYear();
        break;

      case "5":
        const name = prompt("Qiyməti dəyişiləcək məhsulun adı:");
        const newP = parseFloat(prompt("Yeni qiymət:"));
        updatePrice(name, newP);
        break;

      case "6":
        showProducts();
        break;

      default:
        alert("Yanlış seçim etdiniz.");
    }git 
  }
}

