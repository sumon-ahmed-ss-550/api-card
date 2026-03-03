const makeRequest = async (url, config) => {
  const res = await fetch(url, config);
  if (!res.ok) {
    const message = `${res.status}`;
    throw new Error(message);
  } else {
    return res.json();
  }
};

const getData = () => {
  makeRequest("https://jsonplaceholder.typicode.com/posts", {
    method: "GET",
  })
    .then((res) => {
      const element = document.getElementById("post-container");
      element.innerHTML = "";

      res.forEach((data) => {
        const newElement = document.createElement("div");
        newElement.innerHTML = `
        <div
        class="post-card h-full border border-amber-500 py-12 px-3 rounded text-justify"
      >
        <h1 class="card-title text-left text-3xl font-bold mb-2">${data.title}</h1>
        <p class="card-text">${data.body}</p>
      </div>
        `;
        element.appendChild(newElement);
      });
    })
    .catch((err) => console.log(err));
};
getData();
