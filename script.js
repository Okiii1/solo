function showTab(tabId) {
  // Fsheh të gjitha
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.style.display = 'none';
  });

  // Shfaq vetëm atë që kemi zgjedhur
  document.getElementById(tabId).style.display = 'block';
}

function addItem(listId) {
  let name = prompt("Shkruaj emrin e ëmbëlsirës:");
  let price = prompt("Shkruaj çmimin (p.sh. 3.00€):");

  if (name && price) {
    let li = document.createElement("li");

    let spanName = document.createElement("span");
    spanName.textContent = name;

    let spanPrice = document.createElement("span");
    spanPrice.classList.add("price");
    spanPrice.textContent = price;

    li.appendChild(spanName);
    li.appendChild(spanPrice);

    document.getElementById(listId).appendChild(li);
  }
}
