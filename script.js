document.getElementById("posts").innerHTML = "<p>Loading.....</p>";


fetch("https://jsonplaceholder.typicode.com/posts")
.then(res => res.json())
.then(data => {
    let container = document.getElementById("posts");
    container.innerHTML = " ";

    data.slice(0,10).forEach(post => {
        container.innerHTML += `
        <div class ="posts">
        <h3>${post.title}</h3>
        <p>${post.body}</p>
        </div>
        `
    })
})
