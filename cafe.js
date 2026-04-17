const menu = [

  { name: "Pizza", price: 100, category: "snacks", rating: 5.5, img: "https://freepngimg.com/thumb/pizza/19-pizza-png-image.png" },
  { name: "Burger", price: 120, category: "snacks", rating: 7.1, img: "https://static.vecteezy.com/system/resources/previews/027/254/408/original/delicious-burger-full-hd-fast-food-png.png" },
  { name: "Fries", price: 80, category: "snacks", rating: 5.1, img: "https://static.vecteezy.com/system/resources/previews/036/334/261/original/ai-generated-crispy-french-fries-in-red-carton-box-png.png" },
  { name: "Manchuriyan", price: 150, category: "snacks", rating: 2.2, img:"https://www.seekpng.com/png/full/871-8713434_veg-manchurian-balls-manchurian-fried-rice-png.png" },
  { name: "Cheese Sandwich", price: 250, category: "snacks", rating: 3.2, img:"https://static.vecteezy.com/system/resources/thumbnails/048/414/536/small_2x/delicious-sandwich-with-melting-cheese-on-transparent-background-free-png.png" },
  { name: "Momos", price: 100, category: "snacks", rating: 4.5, img:"https://png.pngtree.com/png-clipart/20250117/original/pngtree-perfectly-arranged-steamed-momos-with-chutney-png-image_20263467.png" },
  { name: "Veg Roll", price: 120, category: "snacks", rating: 2.2, img:"https://png.pngtree.com/png-clipart/20250125/original/pngtree-fresh-veggie-spring-rolls-png-image_20337670.png" },
  { name: "Nachos with Cheese", price: 350, category: "snacks", rating: 3.5, img:"https://static.vecteezy.com/system/resources/previews/054/655/622/non_2x/plate-of-loaded-nachos-with-cheese-and-toppings-free-png.png" },
  { name: "Spring Rolls", price: 180, category: "snacks", rating: 1.2, img:"https://static.vecteezy.com/system/resources/thumbnails/036/409/198/small_2x/ai-generated-crispy-spring-rolls-png.png" },
  { name: "Pav Bhaji", price: 90, category: "snacks", rating: 4.2, img:"https://png.pngtree.com/png-vector/20240721/ourmid/pngtree-delicious-pav-bhaji-a-spicy-vegetable-png-image_13182565.png" },
  { name: "Chole Bhature", price: 150, category: "snacks", rating: 3.2, img:"https://png.pngtree.com/png-clipart/20250213/original/pngtree-delicious-chole-bhature-a-classic-indian-dish-png-image_20428735.png" },
  { name: "Samosa", price: 30, category: "snacks", rating: 3.2, img:"https://static.vecteezy.com/system/resources/thumbnails/036/526/714/small_2x/ai-generated-top-view-samosa-on-white-plate-with-sauce-png.png" },
  { name: "Masala Dosa", price: 150, category: "snacks", rating: 5.2, img:"https://png.pngtree.com/png-vector/20250416/ourmid/pngtree-masala-dosa-with-chutneys-appealing-south-indian-breakfast-png-image_16032369.png" },


  { name: "Paneer Thali", price: 200, category: "meals", img: "https://www.seekpng.com/png/full/254-2544402_indian-thali-png.png" },
  { name: "Veg Biryani", price: 180, category: "meals", img: "https://static.vecteezy.com/system/resources/previews/055/984/007/non_2x/tasty-mixed-vegetable-biryani-free-png.png" },
  { name: "Paneer Tikka", price: 280, category: "meals", img: "https://img.freepik.com/premium-photo/panner-tikka-masala-indian-cuisine_113255-207674.jpg?w=996" },
  { name: "Paneer Kabab", price: 380, category: "meals", img: "https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTEwL3Jhd3BpeGVsb2ZmaWNlNF9waG90b19vZl9hX3NoYWhpX3BhbmVlcl9pbmRpYW5fZm9vZF9tZW51X2lzb2xhdF9mYjA5YmZkZi1jMmExLTQ3MjctOWM5ZC1jZTUxYTYyYzFjZDAucG5n.png" },
  { name: "Dal Tadka", price: 150, category: "meals", img: "https://static.vecteezy.com/system/resources/previews/053/110/593/non_2x/delicious-dal-tadka-in-white-bowl-free-png.png" },
  { name: "Fried Rice", price: 100, category: "meals", img: "https://static.vecteezy.com/system/resources/previews/052/656/473/non_2x/tasty-veggie-fried-rice-bowl-png.png" },
  { name: "Nan", price: 50, category: "meals", img: "https://static.vecteezy.com/system/resources/previews/060/423/591/non_2x/appetizing-pile-of-garlic-naan-bread-with-herbs-on-a-bright-white-background-free-png.png" },
  { name: "Tanduri Roti", price: 40, category: "meals", img: "https://www.curryofindia.co.nz/wp-content/uploads/2024/07/tandoori-roti-.png" },
  { name: "Rayta", price: 90, category: "meals", img: "https://img.freepik.com/free-photo/boondi-raita-is-north-indian-side-dish-variety-made-with-spiced-yogurt-boondi-crisp-fried-gram-flour-balls_466689-69712.jpg?w=740" },
  { name: "Custard", price: 200, category: "meals", img: "https://png.pngtree.com/png-clipart/20220131/original/pngtree-yummy-fruit-custard-png-png-image_7261583.png" },
  { name: "Pulao", price: 100, category: "meals", img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2015/11/pulao-recipe.jpg" },
  { name: "Kolapuri Paneer", price: 250, category: "meals", img: "https://tse3.mm.bing.net/th/id/OIP.rLMQeCvl9Di87IIGbo2R9wHaEK?pid=Api&P=0&h=180" },
  { name: "Plain Rice", price: 80, category: "meals", img: "https://tse4.mm.bing.net/th/id/OIP.suy-m1s6RxA05bhaXUy6vQHaHa?pid=Api&P=0&h=180" },
  { name: "Thali", price: 200, category: "meals", img: "https://tse3.mm.bing.net/th/id/OIP.ZcIcRGUfXx0cmhJcSKPJ1QAAAA?pid=Api&P=0&h=180" },


  { name: "Coffee", price: 150, category: "drinks", img: "https://png.pngtree.com/png-clipart/20230917/original/pngtree-cute-flying-cup-of-coffee-with-splash-and-beans-png-image_12278321.png" },
  { name: "Cold Coffee", price: 170, category: "drinks", img: "https://static.vecteezy.com/system/resources/previews/035/906/997/non_2x/ai-generated-iced-coffee-splash-in-a-cup-with-coffee-beans-free-png.png" },
  { name: "Cold Drink", price: 50, category: "drinks", img: "https://png.pngtree.com/png-clipart/20250224/original/pngtree-a-vibrant--cold-drink-glasses-png-image_20509166.png" },
  { name: "Pepsi", price: 50, category: "drinks", img: "https://tse4.mm.bing.net/th/id/OIP.uEQ-yd5gZ0Rmgpfk1sGvcgHaKR?pid=Api&P=0&h=180" },
  { name: "Mango Shake", price: 50, category: "drinks", img: "https://tse1.mm.bing.net/th/id/OIP.zQ8UPks6UmZcaIcUiZcacwAAAA?pid=Api&P=0&h=180" },
  { name: "Mazza", price: 50, category: "drinks", img: "https://i.pinimg.com/originals/aa/e1/26/aae126cc0f913749307459af050238c1.jpg" },
  { name: "Fanta", price: 50, category: "drinks", img: "https://tse4.mm.bing.net/th/id/OIP.1YJX3hIDSrwThePppXWtPwHaEl?pid=Api&P=0&h=180" },
  { name: "Banana Shake", price: 60, category: "drinks", img: "https://static.vecteezy.com/system/resources/previews/049/093/961/large_2x/banana-milkshake-splashing-with-fresh-bananas-transparent-png.png" },
  { name: "Pineapple Juice", price: 50, category: "drinks", img: "https://img.pikbest.com/png-images/20240802/pineapple-juice-smoothie-with-fruits--26-veggies-natural-blend_10694540.png!w700wp" },
  { name: "Mango Juice", price: 50, price: 50, category: "drinks", img: "https://png.pngtree.com/png-clipart/20240626/original/pngtree-mango-fruit-juice-splash-png-image_15416301.png" },
  { name: "Hot Coffee", price: 50, category: "drinks", img: "https://tse3.mm.bing.net/th/id/OIP.LQ3-5NAKpHMyz9HVyfmFHQHaHa?pid=Api&P=0&h=180" },
  { name: "Chocalate Shake", price: 50, category: "drinks", img: "https://tse2.mm.bing.net/th/id/OIP.YwJ4ZTbBlOLC4jl5ssmVNQHaHa?pid=Api&P=0&h=180" },

];

function displayMenu(items) {
  const menuDiv = document.querySelector(".menu");
  menuDiv.innerHTML = "";

  const categories = ["snacks", "meals", "drinks"];

  categories.forEach(category => {
    const filtered = items.filter(item => item.category === category);

    if (filtered.length > 0) {
      const heading = document.createElement("h2");
      heading.innerText = category.toUpperCase();
      menuDiv.appendChild(heading);

      filtered.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("item");

        div.innerHTML = `
          <img src="${item.img}" style="width:100%; height:120px; object-fit:contain;">
          <h3>${item.name}</h3>
          <p>⭐ ${item.rating || 4}</p>
          <p>₹${item.price}</p>
          <button onclick="addToCart('${item.name}', ${item.price})">Add</button>
        `;
        menuDiv.appendChild(div);
      });
    }
  });
}
function searchItem() {
  const value = document.getElementById("search").value.toLowerCase();

  const filtered = menu.filter(item =>
    item.name.toLowerCase().includes(value)
  );
    if(filtered.length === 0) {
      document.querySelector(".menu").innerHTML = "<p>No items found </p>";
    } else{
      displayMenu(filtered);
    }
}
function filterMenu(category) {
  if (category === "all") {
    displayMenu(menu);
  } else {
    const filtered = menu.filter(item => item.category === category);
    displayMenu(filtered);
  }
}
let cart = [];
cart = JSON.parse(localStorage.getItem("cart")) || [];
function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);

  if(existing){
    existing.qty++;
  } else{
    cart.push({ name, price, qty: 1});
  }
  updateCart();
  showToast("Item added ");
}
function updateCart() {
  const cartDiv = document.getElementById("cart-items");
  cartDiv.innerHTML = "";

  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    cartDiv.innerHTML += `
    <p>
    ${item.name} (x${item.qty}) - ₹${item.price * item.qty}
    <button onclick="removeItem('${item.name}')"> ❌ </button>
    </p>
  `;
});

  cartDiv.innerHTML += `<h3>Total: ₹${total}</h3>`;
  localStorage.setItem("cart", JSON.stringify(cart));
}

function toggleDark() {
  document.body.classList.toggle("dark");
}

function removeItem(name) {
  cart = cart.filter(item => item.name !== name);
  updateCart();
}
function placeOrder() {
  if(cart.length === 0) {
    alert("Cart is empty");
    return;
  }
  let bill = "🧾 Your Bill:\n\n";
  let total = 0;
  cart.forEach(item => {
    bill += `${item.name} x${item.qty} = ₹${item.price * item.qty}\n`;
    total += item.price * item.qty;
  });
  bill += `\nTotal = ₹${total}`;
  bill += `\n\n Your order has been placed successfully!`;
  alert(bill);
  cart = [];
  updateCart();
  localStorage.removeItem("cart");
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.innerText = msg;
  toast.style.display = "block";

  setTimeout(() => {
    toast.style.display = "none";
  }, 2000);
}
displayMenu(menu);

