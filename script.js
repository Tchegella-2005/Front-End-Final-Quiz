const button = document.getElementById("showBtn");
const usersContainer = document.getElementById("users");

button.addEventListener("click", async () => {
  try {
    const response = await fetch( "https://jsonplaceholder.typicode.com/users");

    const users = await response.json();
    usersContainer.innerHTML = "";

    users.forEach(user => {
      const userDiv = document.createElement("div");
      userDiv.className = "user";

      userDiv.innerHTML = `
        <h3 style = "font-weight: bold; margin: 0; line-height: 0;">${user.name}</h3><br>
        Email: ${user.email}<br>
        City: ${user.address.city}<br>
        Company: ${user.company.name}<br>
        Website: ${user.website}
      `;

      usersContainer.appendChild(userDiv);
    });

  } catch (error) {
    console.error("შეცდომა მონაცემების მიღებისას:", error);
  }
});
