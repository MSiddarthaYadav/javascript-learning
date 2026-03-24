function run() {
  axios.get("https://jsonplaceholder.typicode.com/posts/1")
    .then(res => console.log("GET:", res.data));
}