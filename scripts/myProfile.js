
let city = "";

// Inputs
const iNameSurname = document.getElementById('name-surname-i');
const iUsername = document.getElementById('username-i');
const iEmail = document.getElementById('email-i');
const iCity = document.getElementById('city-i');
const iStreet = document.getElementById('street-i');
const iPhone = document.getElementById('phone-i');

iNameSurname.value = `${user.nameSurname}`;
iUsername.value = `${user.username}`;
iEmail.value = `${user.email}`;

if(user.address.city){
  iCity.value = user.address.city;
}

if(user.address.street){
  iStreet.value = user.address.street;
}

if(user.address.phone){
  iPhone.value = user.address.phone;
}

const changeCityBtn = document.getElementById('change-city-btn');
changeCityBtn.addEventListener("click", ()=>{
  document.getElementById('city-modal').style.display = "flex";
});

const saveCityBtn = document.getElementById('save-city-btn');
saveCityBtn.addEventListener("click", ()=>{
  const cityDdl = document.getElementById('city-ddl');
  if(cityDdl.value === ""){
    console.log('izaberi grad!');
  }
  else{
    city = cityDdl.value;
    document.getElementById('city-modal').style.display = "none";
    changeCityBtn.previousElementSibling.value = `${city}`;
    user.address.city = city;
    iCity.value = user.address.city;
    saveUser(user);
  }
});

const changeBtns = document.getElementsByClassName('change-btn');
for(const btn of changeBtns){
  btn.addEventListener("click", (e)=>{
    const inputClickedBtn = e.target.parentElement.previousElementSibling;
    const saveBtn = e.target.nextElementSibling;
    inputClickedBtn.disabled = false;
    saveBtn.addEventListener("click", ()=>{
      if(e.target.id==="change-street"){
        user.address.street = inputClickedBtn.value;
        saveUser(user);
      }
      if(e.target.id==="change-phone"){
        user.address.phone = inputClickedBtn.value;
        saveUser(user);
      }
      inputClickedBtn.disabled = true;
    });
  });
}

const orderQuantitySpan = document.getElementById('order-quantity');
orderQuantitySpan.textContent = user.orders.length;
const ordersTable = document.getElementById('order-table-body');
ordersTable.innerHTML = ``;
let orderNumber = 0;
const imgWrapper = document.createElement('div');
imgWrapper.innerHTML = "";
for(const o of user.orders){
  orderNumber++;
  let imgHTML = "";
  if(o.products.length === 1){
    imgHTML = `
      <div class="products-img-wrapper">
        <img src="${o.products[0].coverImage}" alt="${o.products[0].title} Img">
      </div>
    `;
  }
  else{
    imgHTML = `
      <div class="products-img-wrapper">
        <img src="${o.products[0].coverImage}" alt="${o.products[0].title} Img">
      </div>
      <div id="rest-nr-of-books">+${o.products.length - 1}</div>
    `;
  }
  const orderRow = document.createElement('tr');
  orderRow.classList.add('order-row');
  orderRow.setAttribute('data-order-id', o.orderId);
  orderRow.innerHTML = `
    <td>${orderNumber}.</td>
    <td class="products-row">${imgHTML}</td>
    <td>${o.address.city}</td>
    <td>${o.orderDate}</td>
    <td>${o.deliveryDate}</td>
  `;
  console.log(o.status);
  if(o.orderDate <= o.deliveryDate){
    orderRow.classList.add('delivered-order');
  }
  else if(o.orderDate > o.deliveryDate){
    orderRow.classList.add('confirmed-order');
  }
  ordersTable.appendChild(orderRow);
}

const orderDetailsModal = document.getElementById('order-details-modal');
const orderRows = document.getElementsByClassName('order-row');
const addressSpan = document.getElementById('address-span');
const deliveryDateSpan = document.getElementById('delivery-date-span');
const orderDateSpan = document.getElementById('order-date-span');
const orderedProductsWrapper = document.getElementById('ordered-products-wrapper');
const statusSpan = document.getElementById('status-span');
const totalSpan = document.getElementById('total-span');
for(const r of orderRows){
  r.addEventListener("click", (e)=>{
    const orderId = e.currentTarget.getAttribute('data-order-id');
    console.log(orderId);
    for(const o of user.orders){
      if(o.orderId === Number(orderId)){
        orderDetailsModal.style.display = "flex";
        addressSpan.textContent = `${o.address.street}, ${o.address.city}`;
        deliveryDateSpan.textContent = o.deliveryDate;
        orderDateSpan.textContent = o.orderDate;
        orderedProductsWrapper.innerHTML = "";
        for(const p of o.products){
          let price = p.price.regular;
          if(p.price.discount){
            price = p.price.discount;
          }
          const productBox = document.createElement('div');
          productBox.classList.add('product-box');
          productBox.innerHTML = `
            <img src="${p.coverImage}" alt="${p.title} image">
            <div class="product-details">
              <b>${p.title}</b>
              <p>Cena: ${price} din | Kolicina: ${p.quantity}</p> 
              <b>Vrednost: ${price * p.quantity} din.</b>
            </div>
          `;
          orderedProductsWrapper.appendChild(productBox);
        }
        statusSpan.textContent = o.status;
        totalSpan.textContent = `${o.total} din.`;
      }
    }
  });
}

orderDetailsModal.addEventListener("click", (e)=>{
  if(e.target.classList.contains('inner-wrapper') || e.target === e.currentTarget){
    orderDetailsModal.style.display = "none";
  }
});
