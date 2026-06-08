let cartcontainer = document.querySelector(".card-container")

let cart = JSON.parse(localStorage.getItem("cart"))

function displayCart() {
    cartcontainer.innerHTML = ""

    if (cart.length === 0) {
        cartcontainer.innerHTML = `<p>Cart is Empty</p>`
        return
    }

    cart.forEach((items, i) => {
        cartcontainer.innerHTML += `
 <div class="cards">
                <img src="${items.image}" alt="">
                <p>Adidas</p>
                <h3>"${items.name}"</h3>
                <div class="star">
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                </div>
                <div class="desc-2">
                    <h4>78$</h4>
                   <button class="dlt-btn" data-index="${i}">Delete</button>
                </div>
                 
            </div>
            `
    });
}

cartcontainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("dlt-btn")) {
        const itemIndex = e.target.getAttribute("data-index")
        cart.splice(itemIndex, 1)

        localStorage.setItem("cart", JSON.stringify(cart))

        displayCart()

    }
})

displayCart()