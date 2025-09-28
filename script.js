const addBtn = document.getElementById("btn");
const img = document.getElementById("image");
const textAd = document.getElementById("contact");

addBtn.addEventListener("click", () => {
  console.log("clicked Me");

  fetch(`https://api.imgflip.com/get_memes`)
    .then((response) => response.json())
    .then((data) => {
      const meme =
        data.data.memes[Math.floor(Math.random() * data.data.memes.length)];
      console.log(meme);

      textAd.textContent = meme.name;
      img.src = meme.url;
    });
});
