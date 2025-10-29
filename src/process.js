const main = document.getElementById('main');
const products = Array.from(main.firstElementChild.firstElementChild.nextElementSibling.children)

const cartList = document.getElementById("cartList");
const totalEl = document.getElementById("total");

let total = 0;

products.forEach(product => {   
    const button = product.firstElementChild.nextElementSibling;

    button.addEventListener("click", (e) => {
        const name = e.target.getAttribute("data-name");
        const price = parseFloat(e.target.getAttribute("data-price"));
        
        const li = document.createElement("li");
        li.textContent = `${name} - ₱${price}`;
        li.className = "bg-blue-50 p-2 rounded-md text-blue-800 shadow";

        cartList.appendChild(li);
        total += price;
        totalEl.textContent = total.toFixed(2);
    });
})