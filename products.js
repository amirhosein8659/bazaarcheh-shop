// ---- shared product catalog for بازارچه ----
const products = [
  {id:1, brand:"تک‌لاین", title:"هدفون بی‌سیم بلوتوث مدل Air Pro با کیفیت صدای استودیویی", img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=80", img2:"https://images.unsplash.com/photo-1484704849700-f032a568e944?w=700&q=80", img3:"https://images.unsplash.com/photo-1583394838336-acd977736f90?w=700&q=80", price:1850000, old:2400000, rating:4.6, reviews:312, badge:"23٪", isNew:false, category:"موبایل و دیجیتال", desc:"هدفون بی‌سیم Air Pro با تراشه پردازش صدای پیشرفته، حذف نویز فعال و باتری ۳۰ ساعته، تجربه‌ای استودیویی از موسیقی را در هر لحظه برایتان فراهم می‌کند. اتصال بلوتوث ۵.۳ پایداری بی‌نظیری در پخش بدون قطعی ارائه می‌دهد.", colors:["مشکی","سفید","نقره‌ای"], sizes:null},
  {id:2, brand:"خانه و آشپز", title:"قهوه‌ساز اتوماتیک رومیزی ظرفیت ۱.۲ لیتر", img:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&q=80", img2:"https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=700&q=80", img3:"https://images.unsplash.com/photo-1521302200778-33500795e128?w=700&q=80", price:3200000, old:null, rating:4.8, reviews:97, badge:null, isNew:true, category:"لوازم خانگی", desc:"قهوه‌ساز اتوماتیک با ظرفیت ۱.۲ لیتر، قابلیت تنظیم غلظت، صفحه نمایش دیجیتال و سیستم گرم‌نگه‌دارنده هوشمند، صبح‌های شما را با یک فنجان قهوه تازه شروع می‌کند.", colors:["مشکی","استیل"], sizes:null},
  {id:3, brand:"اسپرت‌مکس", title:"کفش رانینگ مردانه طرح اسپرت رویه مش", img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80", img2:"https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700&q=80", img3:"https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=700&q=80", price:980000, old:1450000, rating:4.4, reviews:540, badge:"32٪", isNew:false, category:"ورزش و سفر", desc:"کفش رانینگ با رویه مش تنفس‌پذیر، کفی طبی ضربه‌گیر و زیره ضدلغزش، انتخابی ایده‌آل برای دویدن روزانه و فعالیت‌های ورزشی است.", colors:["مشکی","طوسی","آبی"], sizes:["۴۰","۴۱","۴۲","۴۳","۴۴"]},
  {id:4, brand:"اسمارت‌تک", title:"ساعت هوشمند مدل Fit X2 ضدآب با سنجش ضربان قلب", img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=80", img2:"https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=700&q=80", img3:"https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700&q=80", price:4250000, old:5100000, rating:4.5, reviews:218, badge:"17٪", isNew:false, category:"موبایل و دیجیتال", desc:"ساعت هوشمند Fit X2 با صفحه AMOLED، ضدآب تا ۵۰ متر، سنجش ضربان قلب و اکسیژن خون، و بیش از ۲۰ حالت ورزشی، همراه هوشمند روزهای فعال شماست.", colors:["مشکی","نقره‌ای","طلایی"], sizes:null},
  {id:5, brand:"کاسپین", title:"کوله پشتی لپ‌تاپ ضدآب مدل سفری ۱۵.۶ اینچی", img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80", img2:"https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=700&q=80", img3:"https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=700&q=80", price:1120000, old:null, rating:4.7, reviews:156, badge:null, isNew:false, category:"ورزش و سفر", desc:"کوله پشتی سفری با پارچه ضدآب، جای مخصوص لپ‌تاپ ۱۵.۶ اینچی، پورت شارژ USB و طراحی ارگونومیک برای راحتی در سفرهای طولانی.", colors:["مشکی","خاکستری"], sizes:null},
  {id:6, brand:"لومینا", title:"لامپ رومیزی هوشمند با کنترل اپلیکیشن و تغییر رنگ", img:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700&q=80", img2:"https://images.unsplash.com/photo-1543198126-cb1953cf72db?w=700&q=80", img3:"https://images.unsplash.com/photo-1565636192335-e7717fd3d99c?w=700&q=80", price:670000, old:890000, rating:4.3, reviews:88, badge:"25٪", isNew:true, category:"لوازم خانگی", desc:"لامپ رومیزی هوشمند با قابلیت کنترل از طریق اپلیکیشن موبایل، بیش از ۱۶ میلیون رنگ، و سازگاری با دستیارهای صوتی محبوب.", colors:["سفید"], sizes:null},
  {id:7, brand:"پوشاک آرین", title:"پیراهن مردانه نخی آستین بلند طرح ساده", img:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=700&q=80", img2:"https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=700&q=80", img3:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&q=80", price:540000, old:720000, rating:4.2, reviews:430, badge:"25٪", isNew:false, category:"پوشاک", desc:"پیراهن مردانه از جنس نخ خالص با دوخت درجه یک و برش راحت، مناسب برای استفاده روزمره و موقعیت‌های نیمه‌رسمی.", colors:["سفید","آبی روشن","طوسی"], sizes:["M","L","XL","XXL"]},
  {id:8, brand:"دیجی‌فون", title:"گوشی موبایل هوشمند ۱۲۸ گیگابایت دوربین چهارگانه", img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&q=80", img2:"https://images.unsplash.com/photo-1592286927505-1def25115481?w=700&q=80", img3:"https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=700&q=80", price:14900000, old:16500000, rating:4.6, reviews:902, badge:"10٪", isNew:false, category:"موبایل و دیجیتال", desc:"گوشی هوشمند با حافظه داخلی ۱۲۸ گیگابایت، دوربین چهارگانه با وضوح بالا، صفحه نمایش AMOLED و باتری پرقدرت برای یک روز کامل استفاده.", colors:["مشکی","آبی","بنفش"], sizes:null},
  {id:9, brand:"کوک‌لند", title:"سرویس قابلمه ۸ پارچه استیل ضدخش", img:"https://images.unsplash.com/photo-1584990347449-a40e1e22ddb6?w=700&q=80", img2:"https://images.unsplash.com/photo-1584947444772-d1dbb4a78ba7?w=700&q=80", img3:"https://images.unsplash.com/photo-1604908554007-6c1d684b1862?w=700&q=80", price:5400000, old:null, rating:4.9, reviews:64, badge:null, isNew:true, category:"لوازم خانگی", desc:"سرویس قابلمه ۸ پارچه از جنس استیل ضدزنگ با کف چندلایه، مناسب تمامی اجاق‌ها از جمله القایی، با گارانتی ۱۰ ساله.", colors:["استیل"], sizes:null},
  {id:10, brand:"بیوتی‌لاین", title:"ست مراقبت پوست صورت طبیعی شامل ۴ محصول", img:"https://images.unsplash.com/photo-1556228720-195a672e8a03?w=700&q=80", img2:"https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&q=80", img3:"https://images.unsplash.com/photo-1592136957897-b2b6ca21e10d?w=700&q=80", price:890000, old:1100000, rating:4.5, reviews:271, badge:"19٪", isNew:false, category:"زیبایی و سلامت", desc:"ست کامل مراقبت از پوست شامل شوینده، تونر، سرم و مرطوب‌کننده، فرموله‌شده با عصاره‌های گیاهی طبیعی برای انواع پوست.", colors:null, sizes:null},
];

function toman(n){ return n.toLocaleString('fa-IR'); }
function starRow(r){
  const full = Math.round(r);
  let s = "";
  for(let i=0;i<5;i++){ s += i < full ? "★" : "☆"; }
  return s;
}
function getProductById(id){
  return products.find(p => p.id === Number(id));
}

// ---- shared cart (localStorage) ----
const CART_KEY = 'bazaarcheh_cart';

function getCart(){
  try{
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  }catch(e){ return []; }
}
function saveCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}
function addItemToCart(productId, qty=1, color=null, size=null){
  const cart = getCart();
  const existing = cart.find(i => i.id === productId && i.color === color && i.size === size);
  if(existing){
    existing.qty += qty;
  }else{
    cart.push({id:productId, qty, color, size});
  }
  saveCart(cart);
}
function removeItemFromCart(productId, color=null, size=null){
  let cart = getCart();
  cart = cart.filter(i => !(i.id === productId && i.color === color && i.size === size));
  saveCart(cart);
}
function updateItemQty(productId, color, size, qty){
  const cart = getCart();
  const item = cart.find(i => i.id === productId && i.color === color && i.size === size);
  if(item){
    item.qty = qty;
    if(item.qty <= 0){
      removeItemFromCart(productId, color, size);
      return;
    }
  }
  saveCart(cart);
}
function cartTotalCount(){
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}
function updateCartBadge(){
  const el = document.getElementById('cart-count');
  if(el){ el.textContent = cartTotalCount().toLocaleString('fa-IR'); }
}

// seed cart with demo items on first visit
if(getCart().length === 0 && !localStorage.getItem('bazaarcheh_seeded')){
  saveCart([{id:1, qty:1, color:"مشکی", size:null}, {id:4, qty:1, color:"نقره‌ای", size:null}, {id:7, qty:1, color:"آبی روشن", size:"L"}]);
  localStorage.setItem('bazaarcheh_seeded', '1');
}

document.addEventListener('DOMContentLoaded', updateCartBadge);
