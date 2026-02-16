const form = document.getElementById("Hotel-Form");
const list = document.getElementById("Hotel List");
const submit = document.getElementById("submit");

let editIndex = null;

// Default Menu Items
let menuItems = [
  { itemName: "Idli", price: "30" },
  { itemName: "Dosa", price: "50" },
  { itemName: "vada", price: "25" },
  { itemName: "Poori", price: "40" },
  { itemName: "Chapathi", price: "35" }
];

// Display items on page load
displayMenu();

form.addEventListener("submit", handleFormSubmit);

function handleFormSubmit(event) {
  event
  .preventDefault();
  debugger;
  const itemName = document.getElementById("itemName").value;
  const price = document.getElementById("price").value;
  debugger;
  console.log('-----itemName---' + itemName);
  console.log('-----price---' + price);
  if (editIndex === null) {
    // Add new item
    menuItems.push({ itemName, price });
  } else {
    // Update existing item
    menuItems[editIndex] = { itemName, price };
    editIndex = null;
  }

  displayMenu();
  form.reset();
}

function displayMenu() {
  list.innerHTML = "";

  menuItems.forEach((item, index) => {
    list.innerHTML += `
      <tr>
        <td>${item.itemName}</td>
        <td>${item.price}</td>
        <td>
          <button onclick="editItem(${index})">Edit</button>
          <button onclick="deleteItem(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function deleteItem(index) {
  menuItem.splice(index, 1);
  displayMenu();
}

function editItem(index) {
  const item = menuItems[index];
  document.getElementById("itemName").value = item.itemName;
  document.getElementById("price").value = item.price;
  editIndex = index;
}
