const repositoryList = document.querySelector("#starred");

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a JSON array");
    }

    repositories.forEach((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      repositoryList.appendChild(item);
    });
  } catch (error) {
    repositoryList.replaceChildren();
    const item = document.createElement("li");
    item.textContent = `Could not load starred repositories: ${error.message}`;
    repositoryList.appendChild(item);
  }
}

loadRepositories();
