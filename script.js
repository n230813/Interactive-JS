
// 1. CONSTANTS AND FOOD DATA

const CANTEEN_NAME = "RGUKT Campus Canteen";
const GST_RATE = 0.05;
const DISCOUNT_RATE = 0.10;

const foods = [
    {
        name: "Veg Fried Rice",
        price: 80,
        image: "https://restaurantobserver.com/wp-content/uploads/2026/04/veg-fried-rice-recipe-indian3-683x1024.jpeg?width=500"
    },
    {
        name: "Chicken Biryani",
        price: 150,
        image: "https://tse4.mm.bing.net/th/id/OIP.dRUEcVvfBB2BmUUav-kx7QHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3?width=500"
    },
    {
        name: "Masala Dosa",
        price: 60,
        image: "https://i.pinimg.com/736x/2a/c1/51/2ac15169850a766390adcba3a6d28eef.jpg?width=500"
    },
    {
        name: "Sandwich",
        price: 50,
        image: "https://images.aws.nestle.recipes/resized/c5238f694e286b52d4ec3bc215d02efe_clubhouse_sandwich_944_531.jpg?width=500"
    },
    {
        name: "Fresh Juice",
        price: 40,
        image: "https://th.bing.com/th/id/OIP.qcALf8463jcghQxZBeFj7AHaEK?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3?width=500"
    },
    {
        name: "Chicken Fried Rice",
        price: 120,
        image: "https://tse2.mm.bing.net/th/id/OIP.uOfUU1ZGx_qA-hmYmUiANgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3?width=500"
    }
];

let cart = {};
// 2. HELPER FUNCTIONS

function $(id) {
    return document.getElementById(id);
}

function show(id, text) {
    $(id).textContent = text;
    console.log(text);
}
// 3. VARIABLES AND SCOPE

function exploreScope() {

    var foodName = "Masala Dosa";
    let quantity = 2;
    const price = 60;

    let blockResult = "";

    if (quantity > 0) {
        let offer = "Free chutney";
        blockResult = offer;
    }

    function inner() {
        return quantity + " x " + foodName +
            " = ₹" + price * quantity;
    }

    show("scopeOut",
        "Global: " + CANTEEN_NAME +
        "\nFunction (var): " + foodName +
        "\nconst price: ₹" + price +
        "\nlet quantity: " + quantity +
        "\nBlock: " + blockResult +
        " (offer is not available outside the if block)" +
        "\nLexical: " + inner()
    );
}


// Connect scope button
$("scopeBtn").addEventListener("click", exploreScope);
// 4. JAVASCRIPT FUNCTIONS

// Function declaration
function calculateSubtotal(price, quantity) {
    return price * quantity;
}

// Function expression
const calculateGST = function (amount) {
    return amount * GST_RATE;
};

// Arrow function
const calculateDiscount = (amount) => {
    return amount * DISCOUNT_RATE;
};

// Anonymous function
function welcome() {
    show("funcOut",
        "Anonymous click handler ran welcome(): no parameters, no return value."
    );
}

// Function declaration button
$("declBtn").addEventListener("click", function () {

    show("funcOut",
        "Declaration (parameters + return): 2 Dosas = ₹" +
        calculateSubtotal(60, 2)
    );

});

// Function expression button
$("exprBtn").addEventListener("click", function () {

    show("funcOut",
        "Expression: GST on ₹200 = ₹" +
        calculateGST(200)
    );

});

// Arrow function button
$("arrowBtn").addEventListener("click", () => {

    show("funcOut",
        "Arrow: 10% discount on ₹200 = ₹" +
        calculateDiscount(200)
    );

});

// Anonymous function button
$("anonBtn").addEventListener("click", function () {
    welcome();
});

// IIFE button
$("iifeBtn").addEventListener("click", function () {

    (function () {

        show("funcOut", "IIFE executed immediately.");

    })();

});
// 5. MOUSE, KEYBOARD AND FORM EVENTS

// Mouse events
[
    "click",
    "dblclick",
    "mouseover",
    "mouseout",
    "mousedown",
    "mouseup",
    "mousemove"
].forEach(function (type) {

    $("mouseBox").addEventListener(type, function (e) {

        let text = "Mouse event: " + type;

        if (type === "mousemove") {
            text += " at x=" + e.offsetX +
                ", y=" + e.offsetY;
        }

        if (type === "mousedown") {
            this.classList.add("active");
        }

        if (type === "mouseup" || type === "mouseout") {
            this.classList.remove("active");
        }

        show("eventOut", text);

    });

});


// Keyboard events
["keydown", "keyup"].forEach(function (type) {

    $("keyInput").addEventListener(type, (e) => {

        show("eventOut",
            type + ": key = " + e.key
        );

    });

});


// Form events
["input", "change", "focus", "blur"].forEach(function (type) {

    [$("nameField"), $("mealField")].forEach(function (field) {

        field.addEventListener(type, () => {

            show("eventOut",
                type + " on " + field.id +
                ": " + field.value
            );

        });

    });

});


// Form submission
$("demoForm").addEventListener("submit", function (e) {

    e.preventDefault();

    show("eventOut",
        "submit: " + $("nameField").value +
        ", " + $("mealField").value
    );

});
// 6. WINDOW AND DOCUMENT EVENTS

function logWindow(text) {

    $("windowOut").textContent += text + "\n";

    console.log(text);

}

document.addEventListener("DOMContentLoaded", () => {

    logWindow("DOMContentLoaded: HTML is ready");

});

window.addEventListener("load", () => {

    logWindow("load: whole page is loaded");

});

let resizeText = "resize: not yet";
let scrollText = "scroll: not yet";

const live = document.createElement("pre");

$("windowOut").after(live);

function updateLive() {

    live.textContent = resizeText + "\n" + scrollText;

}

// Resize event
window.addEventListener("resize", function () {

    resizeText = "resize: width = " + window.innerWidth;

    console.log(resizeText);

    updateLive();

});

// Scroll event
window.addEventListener("scroll", function () {

    scrollText = "scroll: position = " +
        Math.round(window.scrollY);

    console.log(scrollText);

    updateLive();

});

updateLive();

// 7. TRIGGERS AND EVENT HANDLING

// Inline event
function inlineHandler() {

    show("triggerOut", "Inline onclick handler ran.");

}

// onclick property
$("propBtn").onclick = () => {

    show("triggerOut", "DOM onclick property ran.");

};

// addEventListener
function targetHandler() {

    show("triggerOut",
        "addEventListener() handler ran on Listener Target."
    );

}

$("target").addEventListener("click", targetHandler);


// dispatchEvent
$("triggerBtn").addEventListener("click", function () {

    show("triggerOut",
        "dispatchEvent() sent a click."
    );

    $("target").dispatchEvent(new Event("click"));

});


// Remove event listener
$("removeBtn").addEventListener("click", function () {

    $("target").removeEventListener("click", targetHandler);

    show("triggerOut",
        "removeEventListener(): Listener Target no longer responds (reload to restore)."
    );

});


// Automatically add food to cart
$("autoBtn").addEventListener("click", function () {

    const firstAddButton = document.querySelector(".add-btn");

    if (firstAddButton) {

        firstAddButton.click();

        show("triggerOut",
            "click() added " + foods[0].name + " to the cart."
        );

    }

});


// Custom event
document.addEventListener("canteenDemo", (e) => {

    show("triggerOut",
        "CustomEvent received: " + e.detail.message
    );

});

$("customBtn").addEventListener("click", function () {

    document.dispatchEvent(
        new CustomEvent("canteenDemo", {
            detail: {
                message: "Today's special is ready!"
            }
        })
    );

});
// 8. POPUP BOXES

// Alert box
$("alertBtn").addEventListener("click", function () {

    alert("Your order notification: food is being prepared!");

    show("popupOut", "Alert closed.");

});

// Confirm box
$("confirmBtn").addEventListener("click", function () {

    show("popupOut",

        confirm("Do you want to place an order?")
            ? "OK: order accepted."
            : "Cancel: order not placed."

    );

});

// Prompt box
$("promptBtn").addEventListener("click", function () {

    const name = prompt("Enter your name:");

    show("popupOut",

        name && name.trim()
            ? "Customer: " + name.trim()
            : "No name entered."

    );

});
// 9. FOOD MENU

function showMenu(searchText) {

    $("foodList").innerHTML = "";

    foods.forEach(function (food, i) {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <img src="${food.image}" alt="${food.name}">
            <h3>${food.name}</h3>
            <p>₹${food.price}</p>
            <button class="add-btn">Add to Cart</button>
        `;

        card.hidden = !food.name.toLowerCase()
            .includes(searchText.toLowerCase());

        card.querySelector("button").addEventListener("click", () => {

            addToCart(i);

        });

        $("foodList").appendChild(card);

    });

}


// Search food
$("search").addEventListener("input", function () {

    showMenu(this.value);

    if (!document.querySelector(".card:not([hidden])")) {

        $("foodList").insertAdjacentHTML(
            "beforeend",
            "<p>No food found. Try another name.</p>"
        );

    }

});
// 10. SHOPPING CART

function addToCart(i) {

    cart[i] = (cart[i] || 0) + 1;

    notify(foods[i].name + " added to cart");

    cartChanged();

}


// Set quantity
function setQuantity(i, quantity) {

    if (quantity > 0) {

        cart[i] = Math.floor(quantity);

    } else {

        delete cart[i];

    }

    cartChanged();

}


// Cart update event
function cartChanged() {

    document.dispatchEvent(
        new CustomEvent("cartUpdated")
    );

}

document.addEventListener("cartUpdated", showCart);


// Display cart
function showCart() {

    let total = 0;
    let count = 0;

    $("cartItems").innerHTML = "";

    Object.keys(cart).forEach(function (i) {

        const food = foods[i];

        let quantity = cart[i];

        const subtotal = calculateSubtotal(
            food.price,
            quantity
        );

        total += subtotal;

        count += quantity;

        const row = document.createElement("div");

        row.className = "row";

        row.innerHTML = `
            <span>${food.name} (₹${food.price})</span>

            <span>
                <button>−</button>
                <input type="number" min="0"
                    value="${quantity}"
                    aria-label="Quantity">
                <button>+</button>
            </span>

            <b>₹${subtotal}</b>

            <button>Remove</button>
        `;

        const buttons = row.querySelectorAll("button");

        buttons[0].onclick = () => {
            setQuantity(i, quantity - 1);
        };

        buttons[1].onclick = () => {
            setQuantity(i, quantity + 1);
        };

        buttons[2].onclick = () => {
            setQuantity(i, 0);
        };

        row.querySelector("input").addEventListener(
            "change",
            function () {

                setQuantity(i, Number(this.value));

            }
        );

        $("cartItems").appendChild(row);

    });


    if (count === 0) {

        $("cartItems").textContent =
            "Your cart is empty. Add something from the menu.";

    }

    $("cartCount").textContent = count;


    // Calculate discount and GST
    const discount = calculateDiscount(total);

    const gst = calculateGST(total - discount);


    $("bill").innerHTML = `

        <p>
            <span>Total</span>
            <span>₹${total.toFixed(2)}</span>
        </p>

        <p>
            <span>Discount (10%)</span>
            <span>−₹${discount.toFixed(2)}</span>
        </p>

        <p>
            <span>GST (5%)</span>
            <span>₹${gst.toFixed(2)}</span>
        </p>

        <p class="final">
            <span>Final bill</span>
            <span>₹${(total - discount + gst).toFixed(2)}</span>
        </p>

    `;

}


// ==================================================
// 11. PLACE ORDER
// ==================================================

$("orderBtn").addEventListener("click", function () {

    if (Object.keys(cart).length === 0) {

        return show(
            "orderMsg",
            "Your cart is empty. Add food first."
        );

    }

    if (!confirm("Do you want to place this order?")) {

        return show(
            "orderMsg",
            "Order cancelled. Your cart is saved."
        );

    }

    const name = prompt("Enter your name:");

    if (!name || !name.trim()) {

        return show(
            "orderMsg",
            "Name is required to place the order."
        );

    }

    const orderId = "RGUKT-" +
        Date.now().toString().slice(-6);

    document.dispatchEvent(
        new CustomEvent("orderPlaced", {

            detail: {
                name: name.trim(),
                id: orderId
            }

        })
    );

});


// Order placed event
document.addEventListener("orderPlaced", function (e) {

    show(
        "orderMsg",
        "Order confirmed for " + e.detail.name +
        ". Order ID: " + e.detail.id
    );

    alert("Order placed successfully! ID: " + e.detail.id);

    cart = {};

    cartChanged();

});


// ==================================================
// 12. TOAST NOTIFICATION
// ==================================================

let toastTimer;

function notify(message) {

    $("toast").textContent = message;

    $("toast").classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        $("toast").classList.remove("show");

    }, 2000);

}
// 13. START THE APPLICATION

(function () {

    showMenu("");

    showCart();

    console.log(CANTEEN_NAME + " started");

})();


// ===== Typewriter.js =====

const typewriter = new Typewriter("#typed-text", {
    loop: true,
    delay: 70,
    deleteSpeed: 40
});

typewriter
    .typeString("Order Your Favourite Food!")
    .pauseFor(1500)
    .deleteAll()
    .typeString("Great quality and quantity!")
    .pauseFor(1500)
    .deleteAll()
    .typeString("Welcome to BILL KATTU FOOD PATTU!")
    .pauseFor(1500)
    .deleteAll()
    .start();
    // ===== Particles.js =====

particlesJS("particles-js", {

    particles: {
        number: {
            value: 100
        },

        color: {
            value: "#ffffff"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.5
        },

        size: {
            value: 3
        },

        line_linked: {
            enable: true,
            distance: 150,
            color: "#e3a81c",
            opacity: 0.4,
            width: 1
        },

        move: {
            enable: true,
            speed: 2
        }
    },

    interactivity: {
        detect_on: "canvas",

        events: {
            onhover: {
                enable: true,
                mode: "grab"
            },

            onclick: {
                enable: true,
                mode: "push"
            }
        },

        modes: {
            grab: {
                distance: 140
            },

            push: {
                particles_nb: 4
            }
        }
    },

    retina_detect: true

});
// ===== Vanilla Tilt.js =====

VanillaTilt.init(document.querySelectorAll(".card"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.3
});