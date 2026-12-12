
let book = JSON.parse(localStorage.getItem("selectedBook"));
let bookToDisplay = null;
window.location.query = `${book.title}`;

let bookTitle = window.location.href.split('?')[1].split('&')[0];
let bookIsbn = window.location.href.split('?')[1].split('&')[1];

let mustBeLoggedInPopup = document.getElementById('must-login-modal');
// console.log(bookTitle);
// console.log(bookIsbn);

for(const b of books){
  if(bookIsbn === b.isbn){
    bookToDisplay = b;
    break;
  }
}

logoBox.addEventListener("click", ()=>{
  window.location.href = "../index.html";
});

// console.log(bookToDisplay);

if(bookToDisplay.price.discount){
  let discount = (bookToDisplay.price.regular - bookToDisplay.price.discount).toFixed(2);
  let discountPercent = (100 - ((bookToDisplay.price.discount / bookToDisplay.price.regular) * 100)).toFixed(0);
  document.querySelector('#book-details-section .container').innerHTML = `
    <div id="book-img-wrapper">
      <img src="${bookToDisplay.coverImage}" alt="${bookToDisplay.title} image">
      <div id="discount-percent">POPUST ${discountPercent} %</div>
    </div>
    <div id="details-wrapper">
      <b id="genres-wrapper">${bookToDisplay.genre[0]}</b><hr>
      <h1 id="title">${bookToDisplay.title}</h1>
      <div id="isbn-code-wrapper">
        <p>Sifra: ${bookToDisplay.sku}</p>
        <p>ISBN: ${bookToDisplay.isbn}</p>
      </div>   
      <div id="author-publisher-wrapper">
        <p>Autor: ${bookToDisplay.author}</p>
        <p>Izdavac: ${bookToDisplay.details.publisher}</p>
      </div>       
      <p id="short-description">${bookToDisplay.shortDescription}</p>
      <button id="show-more-btn">Prikazi vise</button>
      <p id="full-description" class="invisible">${bookToDisplay.fullDescription}<p>
      <br><hr>
      <div id="prices-box">
        <del>${bookToDisplay.price.regular.toFixed(2)} din.</del>
        <b>${bookToDisplay.price.discount.toFixed(2)} din.</b>
        <em>Ustedite: ${discount} din.</em>
      </div>
      <div id="btns-wrapper">
        <button id="add-to-cart-btn">
          Dodaj u korpu
        </button>
        <button id="add-to-favorites-btn"></button>
        <button id="declaration-btn">Deklaracija</button>
      </div>
      <table id="declaration-table" class="invisible">
        <tr>
          <td><b>Karakteristike</b></td>
          <td><b>Vrednost</b></td>
        </tr>
        <tr>
          <td>Kategorija</td>
          <td>${bookToDisplay.genre}</td>
        </tr>
        <tr>
          <td>Autor</td>
          <td>${bookToDisplay.author}</td>
        </tr>
        <tr>
          <td>Težina</td>
          <td>${bookToDisplay.details.weight}</td>
        </tr>
        <tr>
          <td>Izdavač</td>
          <td>${bookToDisplay.details.publisher}</td>
        </tr>
        <tr>
          <td>Pismo</td>
          <td>${bookToDisplay.details.script}</td>
        </tr>
        <tr>
          <td>Povez</td>
          <td>${bookToDisplay.details.binding}</td>
        </tr>
        <tr>
          <td>Broj strana</td>
          <td>${bookToDisplay.details.pages}</td>
        </tr>
        <tr>
          <td>Format</td>
          <td>${bookToDisplay.details.format}</td>
        </tr>
        <tr>
          <td>Godina</td>
          <td>${bookToDisplay.details.year}</td>
        </tr>
      </table>
    </div>
`;
}
else{
  document.querySelector('#book-details-section .container').innerHTML = `
    <div id="book-img-wrapper">
      <img src="${bookToDisplay.coverImage}" alt="${bookToDisplay.title} image">
    </div>
    <div id="details-wrapper">
      <p id="genres-wrapper">${bookToDisplay.genre}</p>
      <h1 id="title">${bookToDisplay.title}</h1>
      <div id="isbn-code-wrapper">
        <p>Sifra: ${bookToDisplay.sku}</p>
        <p>ISBN: ${bookToDisplay.isbn}</p>
      </div>   
      <div id="author-publisher-wrapper">
        <p>Autor: ${bookToDisplay.author}</p>
        <p>Izdavac: ${bookToDisplay.details.publisher}</p>
      </div>       
      <p id="short-description">${bookToDisplay.shortDescription}</p>
      <button id="show-more-btn">Prikazi vise</button>
      <p id="full-description">${bookToDisplay.fullDescription}<p>
      <br><hr>
      <div id="prices-box">
        <b>${bookToDisplay.price.regular.toFixed(2)} din.</b>
      </div>
      <div id="btns-wrapper">
        <button id="add-to-cart-btn">
          Dodaj u korpu
        </button>
        <button id="add-to-favorites-btn"></button>
        <button id="declaration-btn">Deklaracija</button>
      </div>
      <table id="declaration-table" class="invisible">
        <tr>
          <td><b>Karakteristike</b></td>
          <td><b>Vrednost</b></td>
        </tr>
        <tr>
          <td>Kategorija</td>
          <td>${bookToDisplay.genre}</td>
        </tr>
        <tr>
          <td>Autor</td>
          <td>${bookToDisplay.author}</td>
        </tr>
        <tr>
          <td>Težina</td>
          <td>${bookToDisplay.details.weight}</td>
        </tr>
        <tr>
          <td>Izdavač</td>
          <td>${bookToDisplay.details.publisher}</td>
        </tr>
        <tr>
          <td>Pismo</td>
          <td>${bookToDisplay.details.script}</td>
        </tr>
        <tr>
          <td>Povez</td>
          <td>${bookToDisplay.details.binding}</td>
        </tr>
        <tr>
          <td>Broj strana</td>
          <td>${bookToDisplay.details.pages}</td>
        </tr>
        <tr>
          <td>Format</td>
          <td>${bookToDisplay.details.format}</td>
        </tr>
        <tr>
          <td>Godina</td>
          <td>${bookToDisplay.details.year}</td>
        </tr>
      </table>
    </div>
`;
}

let showMoreBtn = document.getElementById('show-more-btn');
showMoreBtn.addEventListener("click", ()=>{
  if(showMoreBtn.textContent === "Prikazi vise"){
    document.getElementById('full-description').classList.remove('invisible');
    showMoreBtn.textContent = "Prikazi manje";
  }
  else{
    document.getElementById('full-description').classList.add('invisible');
    showMoreBtn.textContent = "Prikazi vise";
  }
});

let declarationTable = document.getElementById('declaration-table');
let declarationBtn = document.getElementById('declaration-btn');
declarationBtn.addEventListener("click", ()=>{
  if(declarationTable.classList.contains('invisible')){
    declarationTable.classList.remove('invisible');
  }
  else{
    declarationTable.classList.add('invisible');
  }
});

// Add to cart btn 
const addToCartBtn = document.getElementById('add-to-cart-btn');
addToCartBtn.addEventListener("click", ()=>{
  if(!user){
    displayMustBeLoggedInPopup();
  }
  let bookIsInCart = false;
  for(const b of user.cart){
    if(b.isbn === bookToDisplay.isbn){
      b.quantity++;
      bookIsInCart = true;
      break;
    }
  }
  if(!bookIsInCart){
    let newBook = {...bookToDisplay, quantity: 1}
    user.cart.push(newBook);
  }
  localStorage.setItem("loggedUser", JSON.stringify(user));
  localStorage.setItem("users", JSON.stringify(users));
  displayCartQuantity(user);
});

// Favorites btn
const addToFavoriteBtn = document.getElementById('add-to-favorites-btn');
addToFavoriteBtn.addEventListener("click", ()=>{
  if(!user){
    displayMustBeLoggedInPopup();
  }
  let bookIsInFavorites = false;
  for(const b of user.favoriteBooks){
    if(b.isbn === bookToDisplay.isbn){
      bookIsInFavorites = true;
      break;
    }
  }
  if(bookIsInFavorites){
    displayBookAlreadyInFavorites();
  }
  else{
    user.favoriteBooks.push(bookToDisplay);
    localStorage.setItem("loggedUser", JSON.stringify(user));
    localStorage.setItem("users", JSON.stringify(users));
  }
});