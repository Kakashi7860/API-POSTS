async function loadPosts() {
  let res = await fetch("https://jsonplaceholder.typicode.com/posts");
  let data = await res.json();

  let container = document.getElementById("posts");
  container.innerHTML = "";

  data.slice(0, 10).forEach(post => {
    container.innerHTML += `
      <div>
        <h3>${post.title}</h3>
        <p>${post.body}</p>
      </div>
    `;
  });
}

loadPosts();

//🧠 Simple Meaning

//👉 async = this function will take time
//👉 await = wait here until work is done