//חלק ב
//ב1
const book={
    title:'מתח עולמי',
    author:'חני אמור',
    pages:'300',
    price:'55'
};
console.log(`${book.title} - ${book.pages}`);
book.inStock=true;
book.price=60;
//ב2
function bookCard(b){
    const card = `<div id="${b.title}">
        <h2>${b.title}</h2>
        <p>${b.author}</p>
        <p>${b.pages}</p>
        <p class="price">${b.price}</p>
    </div>`;
    document.body.innerHTML += card;
}
bookCard(book);
// ב3
const createBook = (title, author, pages, price='50') => {
    return (
       {
         title,
    author,
    pages,
    price,
       });
};
const book2=createBook('מתח בשמים', 'חני בהן', '250', '50');
bookCard(book2);
//ב4
const discount = (b, percent) => {
    b.price = b.price * (100 - percent) / 100;
};
function giveDiscount(){
    discount(book,5);

    document.getElementById(book.title)
        .querySelector(".price").innerHTML = book.price;
}
document.body.innerHTML +=
    '<button onclick="giveDiscount()">להנחה</button>';
const addOne=(n)=> {
    return (n+1);
};
let x = 5;
x = addOne(x);


