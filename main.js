
// Header Scroll //
let nav = document.querySelector(".navbar");
window.onscroll = function(){
	if(document.documentElement.scrollTop > 50){
		nav.classList.add("header-scrolled");
		}else{
			nav.classList.remove("header-scrolled");
		}
}



// nav hide //
let navbar = document.querySelectorAll(".navlink");
let navCollapse = document.querySelector(".navbar-collapse.collapse");
navbar.forEach(function(e){
	e.addEventListener("click", function(){
		navCollapse.classList.remove("show");
	})
})



// ========== ADD TO CART CLICK HANDLER ==========
document.addEventListener("click", function(e) {
    const button = e.target.closest(".add-to-cart");

    if (!button) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const productId = String(button.dataset.id);

    const existingItem = cart.find(item => String(item.id) === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: button.dataset.name,
            price: parseFloat(button.dataset.price),
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    loadOrderSummary();
	 showToast();
});

function showToast(){
   const toast = document.getElementById("toast");
    toast.innerText = "Added to cart ✓";
   toast.classList.add("show");

   setTimeout(() => {
      toast.classList.remove("show");
   },2000);
}

// ========== LOAD ORDER SUMMARY ==========
function loadOrderSummary() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const summaryContainer = document.getElementById("summary");
    const totalContainer = document.getElementById("total");

    if (!summaryContainer || !totalContainer) return;

    summaryContainer.innerHTML = "";

    if (cart.length === 0) {
        summaryContainer.innerHTML = "<p>Your cart is empty.</p>";
        totalContainer.innerText = "Total Amount: ₹0";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        const price = parseFloat(item.price);
        const quantity = parseInt(item.quantity);
        const itemTotal = price * quantity;
        total += itemTotal;

        summaryContainer.innerHTML += `
            <div class="summary-item" data-index="${index}">
                <span>${item.name} - ₹${price.toFixed(2)}</span>
                <div class="quantity-controls">
                    <button class="decrease" data-index="${index}">-</button>
                    <span class="item-quantity">${quantity}</span>
                    <button class="increase" data-index="${index}">+</button>
                </div>
                <span>Subtotal: ₹${itemTotal.toFixed(2)}</span>
            </div>
        `;
    });

    totalContainer.innerText = "Total Amount: ₹" + total.toFixed(2);
}

// ========== QUANTITY INCREMENT / DECREMENT ==========
document.addEventListener("click", function(e) {
    const increaseBtn = e.target.closest(".increase");
    const decreaseBtn = e.target.closest(".decrease");

    if (!increaseBtn && !decreaseBtn) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let index;

    if (increaseBtn) {
        index = parseInt(increaseBtn.dataset.index);
        cart[index].quantity += 1;
    }

    if (decreaseBtn) {
        index = parseInt(decreaseBtn.dataset.index);
        if (cart[index].quantity > 1) {
            cart[index].quantity -= 1;
        } else {
            // remove item if quantity reaches 0
            cart.splice(index, 1);
        }
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    loadOrderSummary();
});

// ========== CALL SUMMARY ON PAGE LOAD ==========
document.addEventListener("DOMContentLoaded", loadOrderSummary);