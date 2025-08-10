let products = JSON.parse(localStorage.getItem("products")) || [
  { id: 1, name: 'iPhone x', price: 400 },
  { id: 2, name: 'iPhone 11', price: 450 },
  { id: 3, name: 'iPhone 12', price: 500 },
  { id: 4, name: 'iPhone 13', price: 550 },
  { id: 5, name: 'iPhone 14', price: 600 },
];

let cart = JSON.parse(localStorage.getItem("cart")) || [
  { id: 1, name: 'iPhone x', price: 400, qty: 3 },
  { id: 2, name: 'iPhone 11', price: 450, qty: 5 },
];

let totalSpan = document.querySelector('#totalSpan');
let table = document.querySelector('table tbody');
let productsDiv = document.querySelector('#productsDiv');

let showProducts = () => {
  products.forEach((el , index) => {
    productsDiv.innerHTML += `
        <div class="col-12 p-3 bg-white shadow rounded border">
          <h1>${el.name}</h1>
          <div class="d-flex align-items-center justify-content-between">
            <p class="mb-0">Price : ${el.price} $</p>
            <button class="btn btn-success" onclick="AddToCart(${el.id})">Add To Cart</button>
          </div>
        </div>
    `;
  });
};

let getTotal = () => {
  let final = 0;
  cart.forEach((el) => {
    final += el.price * el.qty;
  });
  totalSpan.innerText = final;
};

function saveData() {
  localStorage.setItem("products" , JSON.stringify(products));
  localStorage.setItem("cart" , JSON.stringify(cart));
}


function AddNewPhone() {
  let newName = prompt("Enter the phone's new name")
  let newPrice = +prompt("Enter the phone's new price")
  let lastId = products.length + 1
  let newObj = { id:lastId++ , name: newName , price :newPrice}
  products.push(newObj)
  saveData()
  productsDiv.innerHTML = " "
  showProducts()
}



function AddToCart(id) {
  let product = products.find(el => el.id === id)
  let exist = cart.find(el => el.id === id )
  if(exist) {
    exist.qty++
  }else {
      let addedItem = {id : product.id , name : product.name , price : product.price , qty : 1}
  cart.push(addedItem)
}
  saveData()
table.innerHTML = " " 
showCart() 
}



let showCart = () => {
  cart.forEach((el, index) => {
    table.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${el.name}</td>
                <td>${el.price} $</td>
                <td>
                    <div class="d-flex align-items-center justify-content-center gap-2">
                        <button class="btn btn-danger" onclick="dec_qty(${el.id})">-</button>
                        <p class="mb-0">${el.qty}</p>
                        <button class="btn btn-success" onclick="inc_qty(${el.id})">+</button>
                    </div>
                </td>
                <td>
                    ${el.qty * el.price} $
                </td>
                <td>
                    <button class="btn btn-danger" onclick="DeleteProd(${el.id})">Del</button>
                </td>
            </tr>
        `;
  });
  getTotal();
};

  

function DeleteProd(id) {
  let index = cart.findIndex((el) => el.id === id)
  if (index !== -1) {
    cart.splice(index, 1)
  }
  saveData()
  table.innerHTML = " "
  showCart()
}



function inc_qty(id) {
  let product = cart.find(el => el.id === id)
  if (product) {
    product.qty++
    }
  saveData()
  table.innerHTML = " "
  showCart()
}



function dec_qty(id) {
  let product = cart.find(el => el.id === id)
  if (product) {
    if( product.qty >= 2){
    product.qty--
  }else if(product.qty == 1){
    let index = cart.findIndex((el) => el.id === id)
  if (index !== -1) {
    cart.splice(index, 1)
  }
  }
}
  saveData()
  table.innerHTML = " "
  showCart()
}



function ResetBill() {
  cart = []
  saveData()
  table.innerHTML = " "
}

  showProducts();
  showCart();