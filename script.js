const bar = document.getElementById("bar")
const close = document.getElementById("close")
const nav = document.querySelector("ul")


if (bar) {
    bar.addEventListener("click", () => {
        nav.classList.add("active")
    })
}


if (close) {
    close.addEventListener("click", () => {
        nav.classList.remove("active")
    })
}

let Cart = document.querySelectorAll(".cart")

let cart = JSON.parse(localStorage.getItem("cart")) || []

Cart.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault()
        let products = button.closest(".cards")
        let items = {
            image: products.querySelector("img").src,
            name: products.querySelector("h3").textContent,
            price: "78$ ",
        }
        cart.push(items)

        localStorage.setItem("cart", JSON.stringify(cart))
        alert("Added to Cart")
    })
})