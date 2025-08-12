const products = [
  {
    id: 1,
    name: "Laptop Dell XPS 13",
    CPU: "Core Ultra 7-135H",
    RAM: "16GB",
    SSD: "512GB",
    price: 28000000,
    image:
      "https://hanoilab.com/wp-content/uploads/2024/05/Dell-Xps-13-9340-Core-Ultra-7-1.jpg",
    brand: "Dell",
  },
  {
    id: 2,
    name: "MacBook Pro M2",
    RAM: "16GB",
    SSD: "512GB",
    CPU: "Apple M2",
    price: 36000000,
    image:
      "https://tse3.mm.bing.net/th/id/OIP.ohmnPhkbtA_4dkwgbyhTUQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
    brand: "MacBook",
  },
  {
    id: 3,
    name: "Asus ROG Strix",
    CPU: "Core Ultra 9-155H",
    RAM: "32GB",
    SSD: "1TB",
    price: 42000000,
    image:
      "https://m.media-amazon.com/images/I/71kOH3in8TL._AC_UL800_QL65_.jpg",
    brand: "Asus",
  },
  {
    id: 4,
    name: "Dell Inspiron 15",
    CPU: "Core Ultra 5 225H",
    RAM: "16GB",
    SSD: "512GB",
    price: 22000000,
    image:
      "https://th.bing.com/th/id/R.55b24ab45d6001b498c9ca93874b242e?rik=vf6%2fZZ1KkGRyhw&pid=ImgRaw&r=0",
    brand: "Dell",
  },
  {
    id: 5,
    name: "Apple MacBook Air M1  2020",
    CPU: "Apple M1",
    RAM: "8GB",
    SSD: "256GB",
    price: 26000000,
    image:
      "https://tse3.mm.bing.net/th/id/OIP.K1YlE01OGunkhkKH7vFXGQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    brand: "MacBook",
  },
  {
    id: 6,
    name: "Lenovo ThinkPad T14 Gen 6 21QC0002VA 2024",
    CPU: "Core Ultra 5 225H",
    RAM: "32GB",
    SSD: "512GB",
    price: 30590000,
    image: "https://laptopmedia.com/wp-content/uploads/2023/10/5-17.jpg",
    brand: "Lenovo",
  },
  {
    id: 7,
    name: "ThinkPad P1 Gen 7 16 inch 2024",
    CPU: "Core Ultra 7-155H",
    RAM: "16GB",
    SSD: "512GB",
    price: 35000000,
    image:
      "https://macstores.vn/wp-content/uploads/2024/07/thinkpad-p1-gen-7-4.jpg",
    brand: "Lenovo",
  },
  {
    id: 8,
    name: "HP Spectre x360",
    CPU: "Core Ultra 7-135H",
    RAM: "16GB",
    SSD: "1TB",
    price: 33000000,
    image:
      "https://gamalaptop.vn/wp-content/uploads/2024/08/HP-Spectre-x360-14-2-in-1-Laptop-Ultra-7-155H-01.jpg",
    brand: "HP",
  },
  {
    id: 9,
    name: "Acer Swift 3",
    CPU: "Core Ultra 5-135H",
    RAM: "8GB",
    SSD: "512GB",
    price: 20000000,
    image:
      "https://hanoicomputercdn.com/media/product/67715_laptop_acer_swift_3_sf314_44_7.png",
    brand: "Acer",
  },
  {
    id: 10,
    name: "Microsoft Surface Laptop 4",
    CPU: "Core Ultra 7-135H",
    RAM: "16GB",
    SSD: "512GB",
    price: 38000000,
    image:
      "https://photo2.tinhte.vn/data/attachment-files/2021/05/5466086_cover_surface_laptop4_AMD.jpg",
    brand: "Microsoft",
  },
  {
    id: 11,
    name: "MacBook Air M3 15",
    RAM: "16GB",
    SSD: "512GB",
    CPU: "Apple M3",
    price: 39000000,
    image:
      "https://www.hoxtonmacs.co.uk/cdn/shop/files/apple-macbook-air-15-inch-macbook-air-15-inch-m3-silver-2024-fair-46831949054268.jpg?v=1717598467",
    brand: "MacBook",
  },
  {
    id: 12,
    name: "MacBook Pro M3 Pro 14",
    RAM: "32GB",
    SSD: "1TB",
    CPU: "Apple M3 Pro",
    price: 68000000,
    image: "https://laptopre.vn/upload/picture/picture-11699928537.jpg",
    brand: "MacBook",
  },
  {
    id: 13,
    name: "MacBook Pro M3 Max 16",
    RAM: "64GB",
    SSD: "2TB",
    CPU: "Apple M3 Max",
    price: 98000000,
    image:
      "https://macstores.vn/wp-content/uploads/2023/12/macbook-pro-16-inch-m3-max-2023-48gb-ram-1tb-ssd-2.jpg",
    brand: "MacBook",
  },

  {
    id: 14,
    name: "Lenovo ThinkPad E14 Gen 4",
    RAM: "16GB",
    SSD: "512GB",
    CPU: "Intel Core i7-1255U",
    price: 23500000,
    image:
      "https://ez-touch.com/cdn/shop/files/e14-2_8bd5af19-2394-47d9-955d-463ca2d5d6bc.jpg?v=1700698226",
    brand: "Lenovo",
  },
  {
    id: 15,
    name: "Lenovo Yoga Slim 7",
    RAM: "16GB",
    SSD: "1TB",
    CPU: "AMD Ryzen 7 5800U",
    price: 26500000,
    image:
      "https://tramanh.vn/wp-content/uploads/2024/06/lenovo-yoga-slim-7-carbon-13itl5-i7-82ev00awvn-2-min.jpg",
    brand: "Lenovo",
  },
  {
    id: 16,
    name: "Lenovo Legion 5 Pro",
    RAM: "32GB",
    SSD: "1TB",
    CPU: "AMD Ryzen 7 6800H",
    price: 36000000,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa1MyebNqxRqTUGGS-EqQyzeIG6mWH_eeWPw&s",
    brand: "Lenovo",
  },
  {
    id: 17,
    name: "Lenovo LOQ Gaming",
    RAM: "16GB",
    SSD: "512GB",
    CPU: "Intel Core i5-13420H",
    price: 19500000,
    image:
      "https://product.hstatic.net/200000837185/product/laptop_gaming_lenovo_loq_15ahp10_83jg0047vn__4__d012d677e8044d918cc40de8cb08c121_master.png",
    brand: "Lenovo",
  },

  // ----- HP -----
  {
    id: 18,
    name: "HP Pavilion 14",
    RAM: "8GB",
    SSD: "512GB",
    CPU: "Intel Core i5-1235U",
    price: 16900000,
    image:
      "https://cdn.tgdd.vn/Products/Images/44/302204/hp-pavilion-14-dv2074tu-i5-7c0p3pa-thumb-600x600.jpg",
    brand: "HP",
  },
  {
    id: 19,
    name: "HP Victus 15",
    RAM: "16GB",
    SSD: "512GB",
    CPU: "Intel Core i5-12450H",
    price: 20900000,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuO0_mdgBEFbpnaVTdWErk19_STFrgi3aJZw&s",
    brand: "HP",
  },
  {
    id: 20,
    name: "HP Envy 16",
    RAM: "32GB",
    SSD: "1TB",
    CPU: "Intel Core i9-13900H",
    price: 46900000,
    image:
      "https://cdn.tgdd.vn/Products/Images/44/302980/hp-envy-16-h0205tx-i9-7c0t2pa-thumb-1-600x600.jpg",
    brand: "HP",
  },
  {
    id: 21,
    name: "HP Spectre x360",
    RAM: "16GB",
    SSD: "1TB",
    CPU: "Intel Core i7-1355U",
    price: 38900000,
    image:
      "https://i5.walmartimages.com/seo/Restored-HP-Spectre-x360-16-inch-UHD-Touch-Intel-i7-1360P-16GB-2TB-SSD-2-in-1-Laptop-Certified-Refurbished_521b5e75-58cf-43b0-9c78-fd77ccc2d972.8cabd8d6a8d5091b4988268bd34ab6e5.jpeg",
    brand: "HP",
  },
  {
    id: 22,
    name: "HP ProBook 450 G9",
    RAM: "8GB",
    SSD: "256GB",
    CPU: "Intel Core i5-1235U",
    price: 14500000,
    image:
      "https://laptopgiasi.vn/wp-content/uploads/2014/07/HP-Probook-450-G9-Gia-Si-Sieu-Re-Man-hinh-15.6-inch-Core-i5-1235U-The-he-12-Intel-Iris-Xe-Graphics-4.jpg",
    brand: "HP",
  },

  // ----- Dell -----
  {
    id: 23,
    name: "Dell Inspiron 15",
    RAM: "8GB",
    SSD: "512GB",
    CPU: "Intel Core i5-1135G7",
    price: 15500000,
    image: "https://cdn.tgdd.vn/Products/Images/44/235542/5-600x600.jpg",
    brand: "Dell",
  },
  {
    id: 24,
    name: "Dell Vostro 14",
    RAM: "8GB",
    SSD: "256GB",
    CPU: "Intel Core i3-1115G4",
    price: 11800000,
    image:
      "https://nguyencongpc.vn/media/product/17473-laptop-dell-vostro-3491-70225483-3.JPG",
    brand: "Dell",
  },
  {
    id: 25,
    name: "Dell XPS 13",
    RAM: "16GB",
    SSD: "512GB",
    CPU: "Intel Core Ultra 7-155H",
    price: 42900000,
    image:
      "https://m.media-amazon.com/images/I/71vKBr0KH2L._UF894,1000_QL80_.jpg",
    brand: "Dell",
  },
  {
    id: 26,
    name: "Dell Latitude 7430",
    RAM: "16GB",
    SSD: "512GB",
    CPU: "Intel Core i7-1265U",
    price: 32500000,
    image:
      "https://techcare.net.vn/image/dell-latitude-7430-13-2qk3jvu.jpg",
    brand: "Dell",
  },
  {
    id: 27,
    name: "Dell G15 Gaming",
    RAM: "32GB",
    SSD: "1TB",
    CPU: "Intel Core i9-13900HX",
    price: 49900000,
    image:
      "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/g-series/g16-7630/pdp/laptop-g16-7630-intel-pdp-hero.psd?qlt=95&fit=constrain,1&hei=400&wid=570&fmt=png-alpha",
    brand: "Dell",
  },
  // ----- Acer -----
  {
    id: 28,
    name: "Acer Aspire 5",
    RAM: "8GB",
    SSD: "512GB",
    CPU: "Intel Core i5-1235U",
    price: 14500000,
    image:
      "https://m.media-amazon.com/images/I/51hU4br1UPL._UF1000,1000_QL80_.jpg",
    brand: "Acer",
  },
  {
    id: 29,
    name: "Acer Swift X 14",
    RAM: "16GB",
    SSD: "1TB",
    CPU: "AMD Ryzen 7 5800U",
    price: 24900000,
    image:
      "https://m.media-amazon.com/images/I/71d5rAq4YaL._AC_SL1500_.jpg",
    brand: "Acer",
  },
  {
    id: 30,
    name: "Acer Predator Helios 300",
    RAM: "32GB",
    SSD: "1TB",
    CPU: "Intel Core i7-12700H",
    price: 39900000,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7q7KyJrWI2iKiDV9_y_wPyAXjTf10udRPBw&s",
    brand: "Acer",
  },
  {
    id: 31,
    name: "Acer Chromebook Spin 713",
    RAM: "8GB",
    SSD: "256GB",
    CPU: "Intel Core i5-1135G7",
    price: 18900000,
    image:
      "https://m.media-amazon.com/images/I/71d5rAq4YaL._AC_SL1500_.jpg",
    brand: "Acer",
  },
  {
    id: 32,
    name: "Acer Chromebook Spin 713",
    RAM: "8GB",
    SSD: "256GB",
    CPU: "Intel Core i5-1135G7",
    price: 18900000,
    image:
      "https://m.media-amazon.com/images/I/71d5rAq4YaL._AC_SL1500_.jpg",
    brand: "Acer",
  },
  {
    id: 33,
    name: "Acer Aspire 7 Gaming",
    RAM: "16GB",
    SSD: "512GB",
    CPU: "AMD Ryzen 5 5600H",
    price: 19900000,
    image:
      "https://cdn.tgdd.vn/Products/Images/44/302204/hp-pavilion-14-dv2074tu-i5-7c0p3pa-thumb-600x600.jpg",
    brand: "Acer",
  },
  // ----- Microsoft -----
  {
    id: 34,
    name: "Microsoft Surface Laptop 4",
    RAM: "16GB",
    SSD: "512GB",
    CPU: "Intel Core i7-1185G7",
    price: 32900000,
    image:
      "https://m.media-amazon.com/images/I/71d5rAq4YaL._AC_SL1500_.jpg",
    brand: "Microsoft",
  },
  
];

function renderProducts(filtered = products) {
  const list = document.getElementById("product-list");
  list.innerHTML = "";
  filtered.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <a href="product.html?id=${p.id}">
        <img src="${p.image}" alt="${p.name}">
      </a>
  
      <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
          <p><strong>CPU:</strong> ${p.CPU}</p>
      <p><strong>RAM:</strong> ${p.RAM}</p>
      <p><strong>SSD:</strong> ${p.SSD}</p>
      <p>${p.price.toLocaleString()} VND</p>
      <button onclick="addToCart(${p.id})">Thêm vào giỏ</button>
    `;
    list.appendChild(card);
  });
}

function filterProducts() {
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const brand = document.getElementById("brandFilter").value;
  const filtered = products.filter((p) => {
    return (
      (brand === "" || p.brand === brand) &&
      p.name.toLowerCase().includes(keyword)
    );
  });
  renderProducts(filtered);
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  // Tìm sản phẩm theo id
  let product = products.find((p) => p.id === id);
  // Kiểm tra sản phẩm đã có trong giỏ hay chưa
  let existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Đã thêm vào giỏ hàng!");
}

window.onload = () => renderProducts();

function renderCart() {
  // Lấy dữ liệu giỏ hàng từ localStorage, nếu chưa có thì trả về mảng rỗng
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Lấy phần tử HTML nơi sẽ hiển thị danh sách sản phẩm
  const cartDiv = document.getElementById("cart-items");
  cartDiv.innerHTML = ""; // Xóa nội dung cũ để cập nhật mới

  let total = 0; // Biến lưu tổng tiền

  // Lặp qua từng sản phẩm trong giỏ
  cart.forEach((item) => {
    total += item.price * item.qty; // Cộng dồn tổng tiền

    const div = document.createElement("div"); // Tạo thẻ div cho mỗi sản phẩm

    // Gán HTML hiển thị thông tin sản phẩm và nút xóa
    div.innerHTML = `
      <p>
        <strong>${item.name}</strong><br>
        Số lượng: ${item.qty} <br>
        Giá: ${item.price.toLocaleString()} VND<br>
        <button onclick="removeFromCart(${item.id})">Xóa</button>
      </p>
      <hr>
    `;
    cartDiv.appendChild(div); // Thêm sản phẩm vào giao diện
  });

  // Cập nhật tổng tiền
  document.getElementById(
    "total"
  ).innerText = `Tổng: ${total.toLocaleString()} VND`;
}

// xóa sản phẩm khỏi giỏ hàng
function removeFromCart(id) {
  // Lấy giỏ hàng từ localStorage
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Lọc ra các sản phẩm khác với ID cần xóa
  cart = cart.filter((item) => item.id !== id);

  // Lưu lại giỏ hàng mới sau khi đã xóa
  localStorage.setItem("cart", JSON.stringify(cart));

  // Cập nhật lại giao diện giỏ hàng
  renderCart();
}
function loadOrders() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const orderList = document.getElementById("order-list");

  if (orders.length === 0) {
    orderList.innerHTML = "<p>Không có đơn hàng nào.</p>";
    return;
  }
}
 

//////
