
let favoriteBooksWrapper = document.getElementById('favorite-books-wrapper');

favoriteBooksWrapper.addEventListener("click", (e) => {
  if (e.target.classList.contains("remove-from-favorites-btn")) {
    let bookBox = e.target.parentElement;
    let bookTitle = bookBox.getAttribute("data-title");

    if (!user) return;

    // 2. Filtriramo niz
    user.favoriteBooks = user.favoriteBooks.filter(
      (b) => b.title !== bookTitle
    );

    // 3. Čuvamo u localStorage
    localStorage.setItem("loggedUser", JSON.stringify(user));
    localStorage.setItem("users", JSON.stringify(users));

    // 4. Uklanjamo karticu direktno sa ekrana
    bookBox.remove();

    // 5. Osvežavamo broj knjiga na ekranu
    document.getElementById("number-of-fav-books").textContent =
    user.favoriteBooks.length;

    if(user.favoriteBooks.length === 0){
      document.getElementById('msg-no-fav-books').style.display = "block";
    }
    else{
      document.getElementById('msg-no-fav-books').style.display = "none";
    }

    // 6. Preračunavamo novu cenu
    let newTotal = user.favoriteBooks.reduce((sum, b) => {
      return sum + (b.price.discount ? b.price.discount : b.price.regular);
    }, 0);
    document.getElementById("value-of-fav-books").textContent = `${newTotal.toFixed(2)} din.`;
  }
});

let totalValueOfFavoriteBooks = 0;
if(user.favoriteBooks.length > 0){
  favoriteBooksWrapper.innerHTML = ``;
  for(let b of user.favoriteBooks){
    if(b.price.discount){
      totalValueOfFavoriteBooks+=b.price.discount;
    }
    else{
      totalValueOfFavoriteBooks+=b.price.regular;
    }
    let bookBox = document.createElement('div');
    bookBox.innerHTML = `
      <div class="img-wrapper">
        <img src="${b.coverImage}" alt="${b.title} Image">
      </div>
      <b>${b.title}</b>
      <em>${b.genre[0]}, ${b.genre[1]}</em>
      <button class="remove-from-favorites-btn">UKLONI IZ OMILJENIH</button>
    `;
    // dodaj ovo iznad
    // <button class="add-to-cart-btn">DODAJ U KORPU</button>
    bookBox.classList.add('bookBox');
    bookBox.classList.add('productBox');
    bookBox.setAttribute("data-title", `${b.title}`);
    bookBox.setAttribute("data-id", `${b.id}`);
    favoriteBooksWrapper.appendChild(bookBox);
  }
  document.getElementById('number-of-fav-books').textContent = `${user.favoriteBooks.length}`;
  document.getElementById('value-of-fav-books').textContent = `${totalValueOfFavoriteBooks.toFixed(2)} din.`;
  let removeFromFavoritesBtn = document.getElementsByClassName('remove-from-favorites-btn');
}
else{
  console.log('nemate omiljene knjige');
  let noFavoriteBooksModal = document.getElementById('no-fav-books-modal');
  noFavoriteBooksModal.style.display = "flex";
  noFavoriteBooksModal.addEventListener("click", (e)=>{
    if(e.target === e.currentTarget || e.target.classList.contains('inner-wrapper')){
      noFavoriteBooksModal.style.display = "none";
    }
  });
}
