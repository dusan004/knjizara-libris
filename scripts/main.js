let user = JSON.parse(localStorage.getItem("loggedUser"));
let guestMode = JSON.parse(localStorage.getItem("guest"));
let users = JSON.parse(localStorage.getItem("users"));
let orders = JSON.parse(localStorage.getItem('orders'));

const isInPagesFolder = window.location.pathname.includes('/pages/');
const rootPrefix = isInPagesFolder ? '../' : '';
const pagesPrefix = isInPagesFolder ? '' : 'pages/';


const todaysDate = new Date();

function checkUserOrderDate(user){
  for(const o of user.orders){
    if(o.deliveryDate < todaysDate.toLocaleDateString("sr-RS")){
      o.status = "Uručena 📦";
    }
  }
}

if(!orders){
  orders = [];
}

let booksCopy = [...books];

document.addEventListener("DOMContentLoaded", initialize);

let productsWrappers = document.querySelectorAll('.child-wrapper');
let loginBtn = document.getElementById('prijavi-se-btn');

let logoBox = document.getElementById('logo-box');
let sectionsOnPage = document.getElementsByTagName('section');

function initialize(){
  refreshProductsBox();
  if(JSON.parse(localStorage.getItem("loggedUser"))){
    changeLoginBtn(user);
    displayCartQuantity(user);
    checkUserOrderDate(user);
    // checkEveryOrdersDate(users);
    if(!isInPagesFolder && (window.location.pathname.endsWith("/") || window.location.pathname.endsWith("/index.html"))){
      displayModal(user);
    }
    // localStorage.removeItem("loggedUser");
    checkLoginBtn(user);
  }
  if(guestMode){
    loginBtn.querySelector('span').textContent = "Prijavi se";
  }
  localStorage.removeItem("guest");
}

// Uzimamo do 18 knjiga sa popustom/visokom ocenom (za 3 slajda po 6 knjiga)
function getTableHighRating(){
  let highRatingProducts = [];
  for(let p of booksCopy){
    if(p.rating >= 4.5){
      highRatingProducts.push(p);
      if(highRatingProducts.length === 18){ // 3 slajda * 6 knjiga
        break;
      }
    }
  }
  return highRatingProducts;
}

function getDiscountedProducts(){
  let discountedProducts = [];
  for(let p of booksCopy){
    if(p.price.discount){
      discountedProducts.push(p);
      if(discountedProducts.length === 18){
        break;
      }
    }
  }
  return discountedProducts;
}

// Pomoćna funkcija koja kreira jedan product-box (tvoja HTML logika)
function createProductBox(p) {
  let productBox = document.createElement('div');
  productBox.classList.add('product-box');
  let starsString = "";
  for(let i=0; i<5; i++){
    let rating = i + 0.5;
    if(p.rating >= rating){
      starsString+="★";
    }
    else{
      starsString+="☆";
    }
  }
  if(p.price.discount){
    let discountPercent = Math.round(((p.price.regular - p.price.discount) / p.price.regular) * 100);
    productBox.innerHTML = `
      <div class="product-img-wrapper">
        <img src="${isInPagesFolder ? p.coverImage : p.coverImage.replace(/^\.\.\//, '')}" alt="knjiga ${p.title}">
        <div class="discount-percent-box">POPUST ${discountPercent}%</div>
      </div>
      <div class="details-wrapper">
        <b>${p.title}</b>
        <div class="author-genre-box">
          <p>${p.author}</p>
          <span>${p.genre[0]}</span>
        </div>
        <hr>
        <div class="stars-rating-box">
          <div class="stars-wrapper">${starsString}</div>
          <span>(${(p.rating).toFixed(1)} / ${p.reviewsCount} recenzija)</span>
        </div>
        <hr>
        <div class="prices-box">
          <del>${p.price.regular} RSD</del>
          <b>${p.price.discount} RSD</b>
        </div>
        <div class="cart-favorite-btns-box">
          <span class="favorite-btn">♡</span>
          <button class="add-to-cart-btn">DODAJ U KORPU</button>
        </div>
      </div>
    `;
  } else {
    productBox.innerHTML = `
      <div class="product-img-wrapper">
        <img src="${isInPagesFolder ? p.coverImage : p.coverImage.replace(/^\.\.\//, '')}" alt="knjiga ${p.title}">
      </div>
      <div class="details-wrapper">
        <b>${p.title}</b>
        <div class="author-genre-box">
          <p>${p.author}</p>
          <span>${p.genre[0]}</span>
        </div>
        <hr>
        <div class="stars-rating-box">
          <div class="stars-wrapper">${starsString}</div>
          <span>(${(p.rating).toFixed(1)} / ${p.reviewsCount} recenzija)</span>
        </div>
        <hr>
        <div class="prices-box">
          <b>${p.price.regular} RSD</b>
        </div>
        <div class="cart-favorite-btns-box">
          <span class="favorite-btn">♡</span>
          <button class="add-to-cart-btn">DODAJ U KORPU</button>
        </div>
      </div>
    `;
  }
  productBox.setAttribute("data-title", `${p.title}`);
  productBox.setAttribute("data-id", `${p.id}`);
  let bookId = productBox.getAttribute("data-id");
  let bookTitle = productBox.getAttribute("data-title");
  productBox.addEventListener("click", ()=>{
    let searchedBook = null;
    for(const b of booksCopy){
      if(b.id === bookId && b.title === bookTitle){
        searchedBook = b;
        searchedBook.title = searchedBook.title.replaceAll(" ", "_");
        // console.log(b.title);
        break;
      }
    }
    localStorage.setItem("selectedBook", JSON.stringify(searchedBook));
    window.location.href = `${pagesPrefix}bookDetails.html?${searchedBook.title}&${searchedBook.isbn}`;
  });
  return productBox;
}

function refreshProductsBox(){
  let discountedProductsArray = getDiscountedProducts();

  for(let wrapper of productsWrappers){
    wrapper.innerHTML = '';

    if(wrapper.classList.contains('discount-products-wrapper')){
      // Delimo niz knjiga u grupe po 6 za svaki .product-box-wrapper (slajd)
      for (let i = 0; i < discountedProductsArray.length; i += 6) {
        let slideChunk = discountedProductsArray.slice(i, i + 6);

        // Kreiramo kontejner za slajd
        let slideWrapper = document.createElement('div');
        slideWrapper.classList.add('product-box-wrapper');

        // Punimo slajd karticama
        slideChunk.forEach(p => {
          let card = createProductBox(p);
          slideWrapper.appendChild(card);
        });

        // Dodajemo ceo slajd u child-wrapper
        wrapper.appendChild(slideWrapper);
      }
      let favoriteBtns = document.getElementsByClassName('favorite-btn');
      for(let btn of favoriteBtns){
        btn.addEventListener("click", (e)=>{
          e.stopPropagation();
          if(loginBtn.querySelector('span').textContent === "Prijavi se"){
            // console.log('prvo se prijavi');
            displayMustBeLoggedInPopup();
          }
          else{
            let bookAlreadyExistsInFavorites = false;
            let favoriteBookId = e.target.parentElement.parentElement.parentElement.getAttribute("data-id");
            let favoriteBookTitle = e.target.parentElement.parentElement.parentElement.getAttribute("data-title");
            console.log(favoriteBookId);
            console.log(favoriteBookTitle);
            for(const b of booksCopy){
              if(b.id === favoriteBookId && b.title === favoriteBookTitle){
                // console.log(user.favoriteBooks.length);
                // console.log(user.favoriteBooks);
                  for(const b of user.favoriteBooks){
                    if(b.id === favoriteBookId){
                      bookAlreadyExistsInFavorites = true;
                      break;
                    }
                  }
                  if(!bookAlreadyExistsInFavorites){
                    user.favoriteBooks.push(b);
                  }
                  else{
                    displayBookAlreadyInFavorites();
                  }
                // localStorage.setItem("loggedUser", JSON.stringify(user));
                // localStorage.setItem("users", JSON.stringify(users));
                saveUser(user);
              }
            }
          }
        });
        // ovde bi trebao za add to cart btns
      }
      let addToCartBtns = document.getElementsByClassName('add-to-cart-btn');
      for(let btn of addToCartBtns){
        btn.addEventListener("click", (e)=>{
          e.stopPropagation();
          if(loginBtn.querySelector('span').textContent === "Prijavi se"){
            // console.log('prvo se prijavi');
            displayMustBeLoggedInPopup();
          }
          else{
            let addedBook = null;
            let bookAlreadyExistsInCart = false;
            let productIdName = e.target.parentElement.parentElement.parentElement;
            let productTitle = productIdName.getAttribute('data-title');
            let productId = productIdName.getAttribute('data-id');
            for(const b of booksCopy){
              if(b.title === productTitle && b.id === productId){
              if(user.cart === null){
                user.cart.push(b);
              }
              for(const item of user.cart){
                if(item.title === productTitle){
                  bookAlreadyExistsInCart = true;
                  break;
                }
              }
              let item = null;
              if(!bookAlreadyExistsInCart){
                item = {...b, quantity: 1}
                user.cart.push(item);
              }
              else{
                for(const b of user.cart){
                  if(b.title === productTitle && b.id === productId){
                    item = b;
                    item.quantity+=1;
                    break;
                  }
                }
              }
              saveUser(user);
              displayCartQuantity(user);
              break;
              }
            }
          }
        });
      }
    }
  }
}

// Prijavi se
loginBtn.addEventListener("click", ()=>{
  if(loginBtn.children[1].textContent === "Prijavi se"){
    window.location.href = `${pagesPrefix}loginRegister.html`;
  }
});

// Search input
let searchInput = document.getElementById('searchInput');
let searchedProductsBox = document.getElementById('searchedProductsBox');
let nrOfDisplayedProducts = 0;
let nrOfNotDisplayedProducts = 0;

searchInput.addEventListener("input", ()=>{
  filterSearchedProducts(booksCopy);
});

function filterSearchedProducts(productsArray){
  nrOfNotDisplayedProducts = 0;
  let searchedInput = searchInput.value.trim().toLowerCase();
  let filterProductsArray = productsArray.filter(p => {
    if(searchedInput !== "" && !p.title.toLowerCase().includes(searchedInput)){
      return false;
    }
    nrOfNotDisplayedProducts++;
    return true;
  });
  displayProducts(filterProductsArray);
}

function displayProducts(products){
  nrOfDisplayedProducts = 0;
  searchedProductsBox.innerHTML = "";
  let displayedProductBox = document.createElement('div');
  if(nrOfNotDisplayedProducts-3 > 0){
    displayedProductBox.innerHTML = `Ostalo je za prikazati: ${nrOfNotDisplayedProducts-3}`;
  }
  for(let p of products){
    if(nrOfDisplayedProducts < 3){
      let product = document.createElement('div');
      product.innerHTML = `
        <div class="searched-product-img-box">
          <img src="${isInPagesFolder ? p.coverImage : p.coverImage.replace(/^\.\.\//, '')}" alt="knjiga${p.title}">
        </div>
        <div class="searched-product-details-box">
          <b>${p.title}</b>
          <div class="author-genre-box">
            <p>${p.author}</p>
            <span></span>
            <em>${p.genre[0]}</em>
          </div>
        </div>
      `;
      product.setAttribute("data-title", `${p.title}`);
      product.setAttribute("data-id", `${p.id}`);
      product.classList.add('product-box');
      product.classList.add('searched-product-box');
      let bookId = product.getAttribute("data-id");
      let bookTitle = product.getAttribute("data-title");
      product.addEventListener("click", ()=>{
        let searchedBook = null;
        for(const b of booksCopy){
          if(b.id === bookId && b.title === bookTitle){
            searchedBook = b;
            searchedBook.title = searchedBook.title.replaceAll(" ", "_");
            // console.log(b.title);
            break;
          }
        }
        localStorage.setItem("selectedBook", JSON.stringify(searchedBook));
        window.location.href = `${pagesPrefix}bookDetails.html?${searchedBook.title}&${searchedBook.isbn}`;
      });
      searchedProductsBox.appendChild(product);
      nrOfDisplayedProducts++;
    }
  }
  searchedProductsBox.appendChild(displayedProductBox);
  if(searchInput.value === ""){
    searchedProductsBox.innerHTML = "";
  }
}

// Products wrapper

let leftMargin = 0;
let dotsWrappers = document.getElementsByClassName('dots-wrapper');
let sliderBtns = document.querySelectorAll('.inner-wrapper > button');

dotsEventListener(dotsWrappers);

function dotsEventListener(dotsWrappers){
  for(let wrapper of dotsWrappers){
    for(let dot of wrapper.children){
      dot.addEventListener("click", (e)=>{
        let dotNr = dot.getAttribute('data-num');
        removeSelectedDotClass(wrapper);
        dot.classList.add('selected-dot');
        if(parseInt(dotNr) === 1){
          leftMargin = 0;
        }
        else if(parseInt(dotNr) === 2){
          leftMargin = -1350;
        }
        else{
          leftMargin = -2700;
        }
        let productsWrapper = dot.closest('.products-wrapper').querySelector('.child-wrapper');
        addMargin(productsWrapper);
      });
    }
  }
}

function removeSelectedDotClass(wrapper){
  for(let dot of wrapper.children){
    dot.classList.remove('selected-dot');
  }
}

function addMargin(container){
  container.style.marginLeft = leftMargin + "px";
}

// Modal part
function displayModal(user){
  document.getElementById('welcome-modal').style.display="flex";
  welcomeModalIsDisplayed = true;
  document.querySelector('#modal-body em').innerHTML = `${user.username}`;
}

document.getElementById('welcome-modal').addEventListener("click", (e)=>{
  if(e.target.id === "discover-btn-modal" || e.target.id === "close-modal-btn"){
    document.getElementById('welcome-modal').style.display = "none";
  }
});

// Modal part end
function changeLoginBtn(user){
  loginBtn.innerHTML = `
    <img src="${rootPrefix}images/icons/userIcon.webp" alt="userIcon">
    <span>${user.username}</span>
  `;
}

function checkLoginBtn(user){
  if(loginBtn.querySelector("span").textContent !== "Prijavi se"){
    let profileModal = document.getElementById('profile-modal');
    loginBtn.addEventListener("click", ()=>{
      profileModal.style.display = "flex";
      profileModal.innerHTML = `
        <div class="inner-wrapper">
          <div class="container">
            <div id="profile-header">
              <span id="profile-title">${user.username}</span>
              <span id="profile-close-modal-btn">✖</span>
            </div>
            <div id="profile-modal-body">
              <p>Ime i prezime: <em>${user.nameSurname}</em></p>
              <p>Korisnicko ime: <em>${user.username}</em></p>
              <p>Email: <em>${user.email}</em></p>
              <p>Lozinka: <em>${user.password}</em></p>
              <button id="profile-details-btn">Moj profil</button>
              <button id="log-out-btn">Odjavi se</button>
            </div>
          </div>
        </div>
      `;
      // Profile details
      document.getElementById('profile-details-btn').addEventListener("click", ()=>{
        console.log(user);
        window.location.href = `${pagesPrefix}myProfile.html`;
      });
      document.getElementById('log-out-btn').addEventListener("click", ()=>{
        loginBtn.querySelector("span").textContent = "Prijavi se";
        // dodao si deo liniju ispod
        localStorage.removeItem("loggedUser");
        window.location.href = `${pagesPrefix}loginRegister.html`;
      });
      profileModal.addEventListener("click", (e)=>{
        if(e.target.id === "profile-close-modal-btn"){
          profileModal.style.display = "none";
        }
      });
    });
  }
}

let favoritesBtn = document.getElementById('omiljeno-btn');
favoritesBtn.addEventListener("click", ()=>{
  if(loginBtn.querySelector("span").textContent === "Prijavi se"){
    displayMustBeLoggedInPopup();
  }
  if(user.favoriteBooks.length > 0){
    window.location.href = `${pagesPrefix}favorites.html`;
  }
  else{
    document.getElementById('no-fav-books-modal').style.display = "flex";
    document.getElementById('no-fav-books-modal').addEventListener("click", (e)=>{
      if(e.target === e.currentTarget || e.target.classList.contains('inner-wrapper')){
        document.getElementById('no-fav-books-modal').style.display = "none";
      }
    });
  }
});

function displayMustBeLoggedInPopup(){
  let mustBeLoggedInPopup = document.getElementById('must-login-modal');
  mustBeLoggedInPopup.querySelector("button").addEventListener("click", ()=>{
    window.location.href = `${pagesPrefix}loginRegister.html`;
  });
  mustBeLoggedInPopup.style.display = "flex";
  mustBeLoggedInPopup.addEventListener("click", (e)=>{
    if(e.currentTarget === e.target || e.target.classList.contains('inner-wrapper')){
      mustBeLoggedInPopup.style.display = "none";
    }
  });
}

function displayBookAlreadyInFavorites(){
  let bookInFavoritesModal = document.getElementById('book-in-favorites-modal');
  bookInFavoritesModal.style.display = "flex";
  bookInFavoritesModal.addEventListener("click", (e)=>{
    if(e.target === e.currentTarget || e.target.classList.contains('inner-wrapper')){
      bookInFavoritesModal.style.display = "none";
    }
  });
}

// Add to cart Btn part
let cartBtn = document.getElementById('korpa-btn');
cartBtn.addEventListener("click", ()=>{
  if(loginBtn.querySelector("span").textContent === "Prijavi se"){
    // console.log('moras da se prijavis');
    displayMustBeLoggedInPopup();
  }
  else{
    window.location.href = `${pagesPrefix}cart.html`;
    // dodaj deo za cart koliko proizvoda ima u korpi
  }
});

// Metoda za azuriranje cart quantity-a
function displayCartQuantity(user){
  let cartQuantity = 0;
  for(const b of user.cart){
    cartQuantity += b.quantity;
  }
  document.getElementById('cart-quantity').textContent = `${cartQuantity}`;
}

// Logo box
logoBox.addEventListener("click", ()=>{
  window.location.href = `${rootPrefix}index.html`;
});

function saveUser(user){
  let index = 0;
  for(let u of users){
    if(u.email === user.email){
      break;
    }
    index++;
  }
  users[index] = user;
  localStorage.setItem("loggedUser", JSON.stringify(user));
  localStorage.setItem("users", JSON.stringify(users));
}

// console.log(orders);

const topAuthorBoxes = document.getElementsByClassName('top-author-wrapper');
for(const box of topAuthorBoxes){
  box.addEventListener("click", ()=>{
    let topAuthorName = box.getAttribute("data-author");
    // localStorage.setItem("topAuthor", topAuthorName);
    topAuthorName = topAuthorName.replace(" ", "-");
    window.location.href = `${pagesPrefix}topAuthors.html?author=${topAuthorName}`
  });
}