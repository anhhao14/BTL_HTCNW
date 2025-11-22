// data.js - sample data arrays for products and news
const sampleProducts = [
  { 
    id:'p1', 
    title:'Túi Tote Hồng Pastel', 
    desc:'Một chiếc túi tote đa năng với màu hồng pastel ngọt ngào, hoàn hảo cho những ngày dạo phố hoặc đi làm. Không gian rộng rãi giúp bạn mang theo mọi vật dụng cần thiết một cách gọn gàng.', 
    price:350000, 
    category:'Tote', 
    image:'../img/product1.jpg',
    details: ['Chất liệu: Vải canvas cao cấp', 'Kích thước: 40cm x 30cm x 10cm', 'Số ngăn: 1 ngăn chính, 2 ngăn phụ', 'Màu sắc: Hồng Pastel']
  },
  { 
    id:'p2', 
    title:'Clutch Đen Sang Trọng', 
    desc:'Mẫu clutch cầm tay màu đen huyền bí, được đính đá tinh xảo, là điểm nhấn hoàn hảo cho bộ trang phục dự tiệc của bạn. Dây đeo kim loại có thể tháo rời.', 
    price:480000, 
    category:'Clutch', 
    image:'../img/product2.jpg',
    details: ['Chất liệu: Da PU phủ bóng', 'Kích thước: 22cm x 12cm x 5cm', 'Phụ kiện: Dây đeo kim loại', 'Màu sắc: Đen']
  },
  { 
    id:'p3', 
    title:'Túi Đeo Chéo Xám Tối Giản', 
    desc:'Thiết kế tối giản nhưng không kém phần thanh lịch, mẫu túi đeo chéo này phù hợp với mọi phong cách. Dây đeo có thể điều chỉnh độ dài, mang lại sự thoải mái tối đa.', 
    price:290000, 
    category:'Crossbody', 
    image:'../img/product3.jpg',
    details: ['Chất liệu: Da tổng hợp', 'Kích thước: 25cm x 18cm x 8cm', 'Dây đeo: Có thể điều chỉnh', 'Màu sắc: Xám']
  },
  { 
    id:'p4', 
    title:'Túi Tote Da Nâu Cổ Điển', 
    desc:'Sự kết hợp giữa vẻ đẹp cổ điển và tính ứng dụng cao. Chiếc túi tote da màu nâu này đủ lớn để chứa laptop và tài liệu, là người bạn đồng hành lý tưởng cho quý cô công sở.', 
    price:410000, 
    category:'Tote', 
    image:'../img/product4.jpg',
    details: ['Chất liệu: Da bò thật', 'Kích thước: 38cm x 28cm x 12cm', 'Số ngăn: 1 ngăn laptop, 2 ngăn nhỏ', 'Màu sắc: Nâu Bò']
  },
  { id:'p5', title:'Mini Bag Đỏ', desc:'Nhỏ gọn, thời trang', price:220000, category:'Mini', image:'../img/product5.jpg', details: ['Chất liệu: Da PU', 'Kích thước: 18cm x 15cm x 7cm', 'Màu sắc: Đỏ'] },
  { id:'p6', title:'Túi Dự Tiệc Vàng', desc:'Phong cách sang trọng', price:760000, category:'Clutch', image:'../img/product6.jpg', details: ['Chất liệu: Vải satin đính kim sa', 'Kích thước: 20cm x 10cm x 6cm', 'Màu sắc: Vàng Gold'] }
];
localStorage.setItem('products', JSON.stringify(sampleProducts));

const sampleNews = [
  { id:'n1', title:'Xu hướng túi 2025', date:'2025-01-10', content:'Năm 2025 mẫu túi hướng đến sự tối giản và thân thiện môi trường.', image:'../img/news1.jpg' },
  { id:'n2', title:'Cách bảo quản túi da', date:'2025-02-15', content:'Hướng dẫn chăm sóc túi da đúng cách để bền lâu.', image:'../img/news2.jpg' }
];
localStorage.setItem('news', JSON.stringify(sampleNews));

if(!localStorage.getItem('users')) localStorage.setItem('users', JSON.stringify([]));
if(!localStorage.getItem('cart')) localStorage.setItem('cart', JSON.stringify([]));
if(!localStorage.getItem('orders')) localStorage.setItem('orders', JSON.stringify([]));

function getProducts(){ return JSON.parse(localStorage.getItem('products')||'[]'); }
function getNews(){ return JSON.parse(localStorage.getItem('news')||'[]'); }
function getUsers(){ return JSON.parse(localStorage.getItem('users')||'[]'); }
function saveUsers(u){ localStorage.setItem('users', JSON.stringify(u)); }
function getCart(){ return JSON.parse(localStorage.getItem('cart')||'[]'); }
function saveCart(c){ localStorage.setItem('cart', JSON.stringify(c)); }
function addToCart(id, qty){ const cart = getCart(); const item = cart.find(x=>x.id===id); if(item) item.qty+=qty; else cart.push({id, qty}); saveCart(cart); }
function clearCart(){ localStorage.setItem('cart', JSON.stringify([])); }
