// NOVA TECH demo store — edit the products and WhatsApp number below.
const WHATSAPP_NUMBER = "2348000000000"; // Replace with your store WhatsApp number, including country code.
const products = [
 {id:1,name:"MacBook Pro 14",type:"Creator",badge:"CREATOR PICK",price:2850000,cpu:"Apple M3 Pro",ram:"18GB unified memory",storage:"512GB SSD",image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85"},
 {id:2,name:"ASUS ROG Zephyrus G16",type:"Gaming",badge:"GAMING",price:3450000,cpu:"Intel Core Ultra 9",ram:"32GB RAM",storage:"1TB SSD",image:"https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=85"},
 {id:3,name:"Dell XPS 15",type:"Business",badge:"BESTSELLER",price:2250000,cpu:"Intel Core i7",ram:"16GB RAM",storage:"1TB SSD",image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85"},
 {id:4,name:"HP Spectre x360",type:"Business",badge:"2-IN-1",price:1980000,cpu:"Intel Core Ultra 7",ram:"16GB RAM",storage:"512GB SSD",image:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=85"},
 {id:5,name:"Lenovo Legion Pro 5",type:"Gaming",badge:"HIGH PERFORMANCE",price:2750000,cpu:"AMD Ryzen 9",ram:"32GB RAM",storage:"1TB SSD",image:"https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=85"},
 {id:6,name:"Microsoft Surface Laptop",type:"Creator",badge:"ULTRA PORTABLE",price:1750000,cpu:"Snapdragon X Plus",ram:"16GB RAM",storage:"512GB SSD",image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85"}
];
let cart = [];
let activeFilter = "All";
const money = n => "₦" + n.toLocaleString("en-NG");
const grid = document.getElementById("productGrid");
const toast = message => {const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)};

function renderProducts(){
 let list = products.filter(p=>activeFilter==="All"||p.type===activeFilter);
 const sort=document.getElementById("sortSelect").value;
 if(sort==="low")list.sort((a,b)=>a.price-b.price);
 if(sort==="high")list.sort((a,b)=>b.price-a.price);
 grid.innerHTML=list.length?list.map(p=>`<article class="product-card">
   <div class="product-image"><span class="product-badge">${p.badge}</span><img src="${p.image}" alt="${p.name}" loading="lazy"><button class="quick-add" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div>
   <div class="product-info"><span class="product-type">${p.type.toUpperCase()} / NOVA SELECT</span><h3>${p.name}</h3>
   <div class="spec-line">${p.cpu} · ${p.ram}<br>${p.storage}</div>
   <div class="product-bottom"><div><div class="price">${money(p.price)}</div><div class="price-note">Indicative demo price</div></div><a class="view-link" href="#" data-details="${p.id}">QUICK VIEW ↗</a></div></div></article>`).join(""):`<div class="empty-results">No laptops in this collection yet.</div>`;
}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});renderCart();toast("Added to your bag");}
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0), total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
 document.getElementById("cartCount").textContent=count;document.getElementById("drawerCount").textContent=`(${count})`;document.getElementById("cartTotal").textContent=money(total);
 const holder=document.getElementById("cartItems");
 holder.innerHTML=cart.length?cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><p>${money(p.price)} × ${x.qty}</p></div><button class="remove-item" data-remove="${p.id}" aria-label="Remove ${p.name}">×</button></div>`}).join(""):`<div class="empty-cart"><span>✳</span><h3>Your bag is waiting.</h3><p>Add a machine that matches your ambition.</p></div>`;
}
function openCart(open){document.getElementById("cartDrawer").classList.toggle("open",open);document.getElementById("cartBackdrop").classList.toggle("open",open);}
grid.addEventListener("click",e=>{const add=e.target.closest("[data-add]");if(add)addToCart(Number(add.dataset.add));const detail=e.target.closest("[data-details]");if(detail){e.preventDefault();const p=products.find(x=>x.id===Number(detail.dataset.details));toast(`${p.name} · ${p.cpu} · ${p.ram} · ${p.storage}`)}});
document.getElementById("filterTabs").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter-tab").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;cart=cart.filter(x=>x.id!==Number(b.dataset.remove));renderCart()});
document.getElementById("cartOpen").addEventListener("click",()=>openCart(true));document.getElementById("cartClose").addEventListener("click",()=>openCart(false));document.getElementById("cartBackdrop").addEventListener("click",()=>openCart(false));
function checkout(){
 if(!cart.length){toast("Your bag is empty");return}
 const lines=cart.map(x=>{const p=products.find(p=>p.id===x.id);return `• ${p.name} x${x.qty} — ${money(p.price*x.qty)}`});
 const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
 const message=encodeURIComponent(`Hello NOVA TECH, I would like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\n\nPlease confirm availability, delivery fee and payment details.`);
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,"_blank");
}
document.getElementById("checkoutBtn").addEventListener("click",checkout);
document.getElementById("footerWhatsApp").addEventListener("click",e=>{e.preventDefault();window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello NOVA TECH, I have an enquiry.")}`,"_blank")});
document.querySelectorAll("[data-filter-link]").forEach(a=>a.addEventListener("click",()=>{activeFilter=a.dataset.filterLink;document.querySelectorAll(".filter-tab").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));renderProducts()}));
document.getElementById("menuToggle").addEventListener("click",()=>document.querySelector(".desktop-nav").classList.toggle("open"));
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();toast("Thanks for your interest!");e.target.reset()});
document.getElementById("enterStore").addEventListener("click",enterStore);
function enterStore(){document.getElementById("intro").classList.add("done");document.getElementById("siteShell").classList.add("visible")}
setTimeout(enterStore,5200);
renderProducts();renderCart();
