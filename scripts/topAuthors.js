

let authorName = window.location.href.split("?")[1].split("=")[1];
authorName = authorName.replace("-", " ");
authorName = authorName.replace("%C4%87", "ć")
console.log(authorName);
document.getElementById('author-name').textContent = `${authorName}`;

const booksWrapper = document.getElementById('books-wrapper');
const favoriteBtns = document.getElementsByClassName('favorite-btn');
const addToCartBtns = document.getElementsByClassName('add-to-cart-btn');

let topAuthorBooks = [];

for(const b of booksCopy){
  if(b.author === authorName){
    topAuthorBooks.push(b);
  }
}

booksWrapper.innerHTML = '';
for(const b of topAuthorBooks){
  let productBox = document.createElement('div');
  productBox.classList.add('product-box');
  let starsString = "";
  for(let i=0; i<5; i++){
    let rating = i + 0.5;
    if(b.rating >= rating){
      starsString+="★";
    }
    else{
      starsString+="☆";
    }
  }
  if(b.price.discount){
    let discountPercent = Math.round(((b.price.regular - b.price.discount) / b.price.regular) * 100);
    productBox.innerHTML = `
      <div class="product-img-wrapper">
        <img src="${b.coverImage}" alt="knjiga ${b.title}">
        <div class="discount-percent-box">POPUST ${discountPercent}%</div>
      </div>
      <div class="details-wrapper">
        <b>${b.title}</b>
        <div class="author-genre-box">
          <p>${b.author}</p>
          <span>${b.genre[0]}</span>
        </div>
        <hr>
        <div class="stars-rating-box">
          <div class="stars-wrapper">${starsString}</div>
          <span>(${(b.rating).toFixed(1)} / ${b.reviewsCount} recenzija)</span>
        </div>
        <hr>
        <div class="prices-box">
          <del>${b.price.regular} RSD</del>
          <b>${b.price.discount} RSD</b>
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
        <img src="${b.coverImage}" alt="knjiga ${b.title}">
      </div>
      <div class="details-wrapper">
        <b>${b.title}</b>
        <div class="author-genre-box">
          <p>${b.author}</p>
          <span>${b.genre[0]}</span>
        </div>
        <hr>
        <div class="stars-rating-box">
          <div class="stars-wrapper">${starsString}</div>
          <span>(${(b.rating).toFixed(1)} / ${b.reviewsCount} recenzija)</span>
        </div>
        <hr>
        <div class="prices-box">
          <b>${b.price.regular} RSD</b>
        </div>
        <div class="cart-favorite-btns-box">
          <span class="favorite-btn">♡</span>
          <button class="add-to-cart-btn">DODAJ U KORPU</button>
        </div>
      </div>
    `;
  }
  productBox.setAttribute("data-title", `${b.title}`);
  productBox.setAttribute("data-id", `${b.id}`);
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
    window.location.href = `bookDetails.html?${searchedBook.title}&${searchedBook.isbn}`;
  });
  booksWrapper.appendChild(productBox);
}

// Favorite Btns 
for(let btn of favoriteBtns){
  btn.addEventListener("click", (e)=>{
    e.stopPropagation();
    if(loginBtn.querySelector('span').textContent === "Prijavi se"){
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
          saveUser(user);
        }
      }
    }
  });
}

// Add to Cart btns
for(let btn of addToCartBtns){
  btn.addEventListener("click", (e)=>{
    e.stopPropagation();
    if(loginBtn.querySelector('span').textContent === "Prijavi se"){
      displayMustBeLoggedInPopup();
    }
    else{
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