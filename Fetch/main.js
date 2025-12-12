let fetcheddata = document.querySelector("#fetcheddata");

fetch('https://api.github.com/users/arun-cloud-dev/followers')
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  })
  .then((data) => {
    data.forEach(item => {
        fetcheddata.innerHTML += `<h1>${item.login}</h1>`;
    });
  })
  .catch((error) => {
    console.error('Error fetching data:', error);
  });