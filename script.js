let currentJoke = "";

// FETCH JOKE
async function getJoke() {

  const status = document.getElementById("status");
  status.innerText = "Loading joke... ⏳";

  try {

    const res = await fetch(
      "https://official-joke-api.appspot.com/random_joke"
    );

    const data = await res.json();

    document.getElementById("setup").innerText =
      data.setup;

    document.getElementById("punchline").innerText =
      data.punchline;

    currentJoke =
      `${data.setup} - ${data.punchline}`;

    status.innerText = "Enjoy your joke 😂";

  } catch (error) {

    status.innerText = "Failed to load joke ❌";

  }
}

// COPY JOKE
function copyJoke() {

  if (!currentJoke) {
    alert("Please fetch a joke first!");
    return;
  }

  navigator.clipboard.writeText(currentJoke);

  alert("Joke copied!");
}

// SAVE JOKE
function saveJoke() {

  if (!currentJoke) {
    alert("Please fetch a joke first!");
    return;
  }

  let saved =
    JSON.parse(localStorage.getItem("jokes")) || [];

  saved.push(currentJoke);

  localStorage.setItem(
    "jokes",
    JSON.stringify(saved)
  );

  showSaved();

  alert("Joke saved!");
}

// DISPLAY SAVED JOKES
function showSaved() {

  let saved =
    JSON.parse(localStorage.getItem("jokes")) || [];

  let list =
    document.getElementById("savedList");

  list.innerHTML = "";

  saved.forEach(joke => {

    let li = document.createElement("li");

    li.innerText = joke;

    list.appendChild(li);

  });
}

// SEARCH SAVED JOKES
function searchJokes() {

  let searchText =
    document.getElementById("searchBox")
    .value
    .toLowerCase();

  let jokes =
    document.querySelectorAll("#savedList li");

  jokes.forEach(joke => {

    if (
      joke.innerText.toLowerCase()
      .includes(searchText)
    ) {
      joke.style.display = "block";
    } else {
      joke.style.display = "none";
    }

  });
}

// DARK MODE
function toggleTheme() {

  document.body.classList.toggle("theme-dark");

}

// LOAD SAVED JOKES ON PAGE LOAD
showSaved();