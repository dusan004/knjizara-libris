
const cartValue = document.getElementById('cart-value');
const quantitySpans = document.getElementsByClassName('quantity-in-cart');
const deliveryValueSpan = document.getElementById('delivery-value');
const totalCartValue = document.getElementById('total-cart-value');
const productBoxesWrapper = document.getElementById('product-boxes-wrapper');

document.addEventListener("DOMContentLoaded", ()=>{
  refreshCart(user);
});

function refreshCart(user){
  let totalQuantity = 0;
  let totalValue = 0;
  let delivery = 0;

  for(const b of user.cart){
    totalQuantity += b.quantity;
  }

  for(const span of quantitySpans){
    span.textContent = `${totalQuantity}`;
  }
  productBoxesWrapper.innerHTML = "";
  for(const b of user.cart){
    const cartItemBox = document.createElement('div');
    let price = b.price.regular;
    if(b.price.discount){
      price = b.price.discount;
    }
    totalValue += (price * b.quantity);
    cartItemBox.innerHTML = `
      <img src="${b.coverImage}" alt="${b.title} Image">
      <div class="title-value-quantity-wrapper">
        <h2>${b.title}</h2>
        <hr>
        <div class="author-genre-wrapper">
          <p>Autor: ${b.author}</p>
          <p>Zanr: ${b.genre[0]}</p>
        </div>
        <div class="price-quantity-wrapper">
          <p>Cena: ${price.toFixed(2)} din.</p>
          <p>Kolicina: ${b.quantity}</p>
        </div>
        <hr>
        <p class="cart-value">Vrednost: ${(b.quantity * price).toFixed(2)}</p>
      </div>  
      <div class="cart-item-btns-wrapper" data-isbn="${b.isbn}">
        <button class="cart-item-btn add">+</button>
        <button class="cart-item-btn remove">−</button>
        <button class="cart-item-btn remove-all">✖</button>
      </div>
    `;
    cartItemBox.classList.add('cart-item-box');
    productBoxesWrapper.appendChild(cartItemBox);
  }
  cartValue.textContent = `${totalValue.toFixed(2)} din.`;
  if(totalValue > 3000 && user.cart.length > 0){
    deliveryValueSpan.textContent = `${(delivery).toFixed(2)} din`;
  }
  else if(totalValue < 3000 && user.cart.length > 0){
    delivery = 500;
    deliveryValueSpan.textContent = `${(delivery).toFixed(2)} din`;
  }
  totalCartValue.textContent = `${(totalValue + delivery).toFixed(2)} din`;
  let cartItemBtns = document.getElementsByClassName('cart-item-btn');
  for(const btn of cartItemBtns){
    btn.addEventListener("click", (e)=>{
      let searchedIsbn = e.target.parentElement.getAttribute("data-isbn");
      if(e.target.classList.contains('add')){
        console.log('dodaj');
        addBook(searchedIsbn);
      }
      else if(e.target.classList.contains('remove')){
        console.log('obrisi 1');
        removeBook(searchedIsbn);
        if(user.cart.length === 0){
          deliveryValueSpan.textContent = "";
        }
      }
      else{
        console.log('obrisi sve');
        removeItem(searchedIsbn);
        if(user.cart.length === 0){
          deliveryValueSpan.textContent = "";
        }
      }
    });
  }
  // document.getElementById('cart-quantity').textContent = `${totalQuantity}`;
  displayCartQuantity(user);
}

function addBook(isbn){
  for(const item of user.cart){
    if(item.isbn === isbn){
      item.quantity++;
      localStorage.setItem("loggedUser", JSON.stringify(user));
      localStorage.setItem("users", JSON.stringify(users));
      refreshCart(user);
    }
  }
}

function removeBook(isbn){
  for(const item of user.cart){
    if(item.isbn === isbn){
      item.quantity--;
      if(item.quantity === 0){
        removeItem(isbn);
      }
      localStorage.setItem("loggedUser", JSON.stringify(user));
      localStorage.setItem("users", JSON.stringify(users));
      refreshCart(user);
    }
  }
}

function removeItem(isbn){
  user.cart = user.cart.filter(item => item.isbn !== isbn);

  localStorage.setItem("loggedUser", JSON.stringify(user));
  localStorage.setItem("users", JSON.stringify(users));
  refreshCart(user);
}

document.getElementById('name-surname-input').value = `${user.nameSurname}`;
document.getElementById('name-surname-input').disabled = true;

// Confirm order btn
const orderErrorModal = document.getElementById('order-error-modal');
const iCity = document.getElementById('city-i');
const iStreet = document.getElementById('street-i');
const iPhone = document.getElementById('phone-i');
const orderDetailsModal = document.getElementById('order-details-popup');
const confirmOrderBtn = document.getElementById('confirm-order-btn');
confirmOrderBtn.addEventListener("click", ()=>{
  if(user.cart.length === 0){
    console.log('Prvo dodaje proizvod/e u korpu!');
    orderErrorModal.style.display = "flex";
    orderErrorModal.querySelector('#error-msg').textContent = `
      Prvo dodajte proizvod/e u korpu!
    `;
  }
  else{
    orderDetailsModal.style.display = "flex";
  }
});

orderDetailsModal.addEventListener("click", (e)=>{
  if(e.target === e.currentTarget){
    orderDetailsModal.style.display = "none";
  }
});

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
    iCity.value = city;
  }
});

const changeBtns = document.getElementsByClassName('change-btn');
for(const btn of changeBtns){
  btn.addEventListener("click", (e)=>{
    const inputClickedBtn = e.target.parentElement.previousElementSibling;
    const saveBtn = e.target.nextElementSibling;
    inputClickedBtn.disabled = false;
    saveBtn.addEventListener("click", ()=>{
      inputClickedBtn.disabled = true;
    });
  });
}

const orderBtn = document.getElementById('order-btn');
orderBtn.addEventListener("click", ()=>{
  if(iCity.value === "" || iStreet.value === "" || iPhone.value === ""){
    // console.log('Niste popunili sva polja!');
    orderErrorModal.style.display = "flex";
    orderErrorModal.querySelector('#error-msg').textContent = `
      Niste popunili sva polja!
    `;
  }
  else{
    let totalValue = Number(document.getElementById('total-cart-value').textContent.split('.')[0]).toFixed(2);
    // console.log(totalValue);
    let address = {
      "street": iStreet.value,
      "city": iCity.value
    };
    // console.log(address);
    const date = new Date();
    date.setDate(date.getDate() + 2);
    const deliveryDate = date.toLocaleDateString("sr-RS");
    const orderDate = todaysDate.toLocaleDateString("sr-RS");
    let userOrder = {
      "orderId": (user.orders.length + 1),
      "products": user.cart,
      "total": totalValue,
      "address": address,
      "orderDate": orderDate,
      "deliveryDate": deliveryDate,
      "status": "Potvrđena ✅"
    }
    let userOrderId = user.orders.length + 1;
    user.orders.push(userOrder);
    // console.log('**************');
    // console.log("userovi orderi: ", user.orders);
    let order = {
      "orderId": (orders.length + 1),
      "userId": user.id,
      "userOrderId": userOrderId,
      "products": user.cart,
      "total": totalValue,
      "address": address,
      "orderDate": orderDate,
      "deliveryDate": deliveryDate,
      "status": "Potvrđena ✅"
    }
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));
    console.log('svi orderi: ', orders);
    user.cart = [];
    saveUser(user);
    refreshCart(user);
    orderDetailsModal.style.display="none";
  }
});

const saveChangesOnProfileBtn = document.getElementById('save-changes-on-profile-btn');
saveChangesOnProfileBtn.addEventListener("click", ()=>{
  if(iCity.value === "" || iStreet.value === "" || iPhone.value === ""){
    console.log('ne mozes sacuvati podatke!');
    orderErrorModal.style.display = "flex";
    orderErrorModal.querySelector('#error-msg').textContent = `
      Unesite podatke kako biste ih sacuvali!
    `;
  }
  else{
    user.address.city = iCity.value;
    user.address.street = iStreet.value;
    user.address.phone = iPhone.value;
    saveUser(user);
  }
});

orderErrorModal.addEventListener("click", (e)=>{
  if(e.target === e.currentTarget || e.target.classList.contains('inner-wrapper')){
    orderErrorModal.style.display = "none";
  }
});

const useExistedDataBtn = document.getElementById('use-existed-data');
useExistedDataBtn.addEventListener("click", ()=>{
  iCity.value = user.address.city;
  iStreet.value = user.address.street;
  iPhone.value = user.address.phone;
});
