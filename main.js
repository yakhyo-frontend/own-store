const api = `https://fakestoreapi.com/products`;
const list = document.querySelector(".list");

function showData(data) {
  data.forEach((element) => {
    const { title, price, image } = element;
    list.innerHTML += `
      <div class="card">
        <img src="${image}" alt="${title}" class="image" />
        <h4 class="title">${title.slice(0, 25)}...</h4>
        <p class="price">$${price}</p>
        <button class="btn">Savatga qo'shish</button>
      </div>`;
  });
}

fetch(api)
  .then((response) => response.json())
  .then((data) => showData(data))
  .catch(console.error);
