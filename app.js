const products=[
{id:1,name:"صندوق فرحة التخرج",cat:"تخرج",price:18,emoji:"🎓",tag:"الأكثر طلباً",desc:"صندوق أنيق يحتوي على هدية تخرج وتغليف مميز مع بطاقة تهنئة."},
{id:2,name:"بوكس ورد ومحبة",cat:"صناديق",price:22,emoji:"💐",tag:"هدية مميزة",desc:"باقة هدايا مختارة بعناية لتعبري عن محبتك."},
{id:3,name:"كوب باسمك",cat:"مخصصة",price:8,emoji:"☕",tag:"تخصيص",desc:"كوب مخصص مع إمكانية إضافة اسم أو عبارة قصيرة."},
{id:4,name:"دفتر الذكريات",cat:"مخصصة",price:9,emoji:"📔",tag:"لمسة شخصية",desc:"دفتر أنيق مع اسم أو عبارة حسب الخيارات المتاحة."},
{id:5,name:"بطاقة من القلب",cat:"بطاقات",price:3,emoji:"💌",tag:"إضافة لطيفة",desc:"بطاقة تهنئة برسالة جاهزة أو رسالة من اختيارك."},
{id:6,name:"صندوق امتنان",cat:"صناديق",price:16,emoji:"🎁",tag:"جاهز للإهداء",desc:"صندوق هدية بتنسيق هادئ وتغليف جميل."},
{id:7,name:"هدية نجاح",cat:"تخرج",price:14,emoji:"🌟",tag:"مناسبة النجاح",desc:"هدية بسيطة للاحتفال بالإنجازات والنجاحات."},
{id:8,name:"ميدالية الاسم",cat:"مخصصة",price:6,emoji:"🔑",tag:"حسب الطلب",desc:"ميدالية يمكن تخصيصها بالاسم وفق الخيارات المتوفرة."}
];
let cart=JSON.parse(localStorage.getItem("hadiyati_cart")||"[]"),activeCat="الكل",search="";
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
function money(n){return n.toFixed(2)+" د.أ"}
function save(){localStorage.setItem("hadiyati_cart",JSON.stringify(cart));renderCart()}
function toast(t){$("#toast").textContent=t;$("#toast").classList.add("show");setTimeout(()=>$("#toast").classList.remove("show"),2300)}
function renderProducts(){let list=products.filter(p=>(activeCat==="الكل"||p.cat===activeCat)&&(p.name+" "+p.cat).includes(search));let sort=$("#sort").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);$("#productsGrid").innerHTML=list.length?list.map(p=>`<article class="product"><div class="productpic"><span>${p.emoji}</span><span class="tag">${p.tag}</span></div><div class="productbody"><small class="cat">${p.cat}</small><h3>${p.name}</h3><div class="price-row"><span class="price">${money(p.price)}</span><button class="add" data-detail="${p.id}">التفاصيل +</button></div></div></article>`).join(""):`<div class="empty">ما لقينا منتجات مطابقة لبحثك.</div>`}
function openProduct(id){let p=products.find(x=>x.id===+id);$("#productModalContent").innerHTML=`<div class="modalproduct"><div class="productpic"><span>${p.emoji}</span></div><div><small class="eyebrow">${p.cat}</small><h2>${p.name}</h2><p>${p.desc}</p><b class="price">${money(p.price)}</b></div></div><form id="addForm"><label>الاسم أو العبارة (اختياري)<input name="custom" maxlength="60" placeholder="اكتبي الاسم أو الرسالة"></label><label>اللون المفضل<select name="color"><option>حسب المتوفر</option><option>بيج</option><option>أخضر</option><option>وردي</option><option>أبيض</option></select></label><label>الكمية<input name="qty" type="number" min="1" max="20" value="1" required></label><button class="primary full" type="submit">أضيفي للسلة</button></form>`;$("#productModal").classList.add("show");$("#addForm").onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);let custom=f.get("custom").trim(),color=f.get("color"),qty=+f.get("qty");let key=p.id+"|"+custom+"|"+color;let item=cart.find(x=>x.key===key);if(item)item.qty+=qty;else cart.push({key,id:p.id,custom,color,qty});save();closeModal();toast("انضافت الهدية إلى سلتك 🎁")}}
function renderCart(){let count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);$("#cartCount").textContent=count;$("#cartTotal").textContent=money(total);$("#checkoutTotal").textContent=money(total);$("#cartItems").innerHTML=cart.length?cart.map(x=>{let p=products.find(p=>p.id===x.id);return `<div class="cartline"><div class="cartemoji">${p.emoji}</div><div><h4>${p.name}</h4><small>${x.custom||"بدون تخصيص"} · ${x.color}</small><div class="qty"><button data-minus="${x.key}">−</button><b>${x.qty}</b><button data-plus="${x.key}">+</button></div></div><b>${money(p.price*x.qty)}</b></div>`}).join(""):`<div class="empty"><span>🛍️</span>سلتك لسه فاضية<br>اختاري هدية بتفرّح حدا</div>`}
function openCart(){renderCart();$("#overlay").classList.add("show");$("#cartDrawer").classList.add("open")}
function closeCart(){$("#overlay").classList.remove("show");$("#cartDrawer").classList.remove("open")}
function closeModal(){$$(".modal").forEach(m=>m.classList.remove("show"))}
$("#productsGrid").addEventListener("click",e=>{let b=e.target.closest("[data-detail]");if(b)openProduct(b.dataset.detail)});
$("#filters").addEventListener("click",e=>{let b=e.target.closest("[data-cat]");if(!b)return;activeCat=b.dataset.cat;$$(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
$("#search").addEventListener("input",e=>{search=e.target.value.trim();renderProducts()});$("#sort").addEventListener("change",renderProducts);
$("#cartOpen").onclick=openCart;$("#cartClose").onclick=closeCart;$("#overlay").onclick=closeCart;
$("#cartItems").addEventListener("click",e=>{let plus=e.target.dataset.plus,minus=e.target.dataset.minus;if(!plus&&!minus)return;let key=plus||minus,item=cart.find(x=>x.key===key);if(plus)item.qty++;else item.qty--;if(item.qty<1)cart=cart.filter(x=>x.key!==key);save()});
$("#checkoutOpen").onclick=()=>{if(!cart.length){toast("السلة فاضية، اختاري هدية أولاً");return}closeCart();$("#checkoutModal").classList.add("show")};
$$("[data-close]").forEach(b=>b.onclick=closeModal);
$("#checkoutForm").onsubmit=e=>{e.preventDefault();let f=Object.fromEntries(new FormData(e.target));let order={number:"HD"+Date.now().toString().slice(-6),date:new Date().toLocaleString("ar-JO"),customer:f,items:cart,total:cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0)};let orders=JSON.parse(localStorage.getItem("hadiyati_orders")||"[]");orders.push(order);localStorage.setItem("hadiyati_orders",JSON.stringify(orders));cart=[];save();closeModal();toast("تم تسجيل الطلب التجريبي رقم "+order.number);e.target.reset()};
$("#menuBtn").onclick=()=>$("#topnav").classList.toggle("open");
renderProducts();renderCart();
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
