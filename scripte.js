// عناصر
const cartBtn = document.getElementById('cartBtn');
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const cartModal = document.getElementById('cartModal');
const closeBtns = document.querySelectorAll('.close');
const addToCartBtns = document.querySelectorAll('.add-to-cart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const totalPrice = document.getElementById('totalPrice');

let cart = [];
let total = 0;

// فتح وغلق المودال
loginBtn.onclick = () => loginModal.style.display = 'block';
cartBtn.onclick = () => cartModal.style.display = 'block';
closeBtns.forEach(btn => btn.onclick = () => {
    loginModal.style.display = 'none';
    cartModal.style.display = 'none';
});

// إضافة منتوج للسلة
addToCartBtns.forEach((btn, index) => {
    btn.onclick = () => {
        const productName = btn.parentElement.querySelector('h3').innerText;
        const productPrice = parseInt(btn.parentElement.querySelector('p').innerText.replace(/\D/g,''));
        cart.push({name: productName, price: productPrice});
        total += productPrice;
        updateCart();
    };
});

function updateCart() {
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const li = document.createElement('li');
        li.innerText = `${item.name} - ${item.price} درهم`;
        cartItems.appendChild(li);
    });
    cartCount.innerText = cart.length;
    totalPrice.innerText = total;
}

// الدفع عند التسليم
document.getElementById('checkoutBtn').onclick = () => {
    alert('تم تسجيل طلبك! الدفع عند التسليم.');
    cart = [];
    total = 0;
    updateCart();
    cartModal.style.display = 'none';
};
