 
    const loader = document.getElementById("loader");
    const usersContainer = document.getElementById("users");

    const fetchUsers = async () => {
      try {
        loader.style.display = "block";
        usersContainer.innerHTML = "";

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        displayUsers(data);

      } catch (error) {
        usersContainer.innerHTML = `<p style="color:red;">${error.message}</p>`;
      } finally {
        loader.style.display = "none";
      }
    };

    const displayUsers = (users) => {
      const cards = users.map(user => `
        <div class="card">
          <h3>${user.name}</h3>
          <p>Email: ${user.email}</p>
          <p>Company: ${user.company.name}</p>
        </div>
      `).join("");

      usersContainer.innerHTML = cards;
    };
  