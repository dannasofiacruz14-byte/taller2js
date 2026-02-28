function getAthletes() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {

      const athletes = [
        { id: 1, user: "jUAn pErez", status: "inactive", points: 45 },
        { id: 2, user: "mArIa gArCiA", status: "active", points: 88 },
        { id: 3, user: "cArLoS rOdrIguEz", status: "inactive", points: 12 },
        { id: 4, user: "lUciA fErNAnDeZ", status: "active", points: 95 },
        { id: 5, user: "pAbLo mArTiN", status: "inactive", points: 30 }
      ];

      const error = false; 

      if (error) {
        reject("Error al cargar athletes");
      } else {
        resolve(athletes);
      }

    }, 1200);
  });
}
// funcion importante 

async function loadDashboard() {
  try {

    const data = await getAthletes();
    const container = document.getElementById("athletes-container");
    container.innerHTML = "";


    const formattedAthletes = data.map(athlete => ({
      ...athlete,
      user: athlete.user.toUpperCase(),
      level: athlete.points > 50 ? "Elite" : "Amateur"
    }));

// aplica el foreach
    formattedAthletes.forEach(athlete => {

      const card = document.createElement("div");

      card.style.border = "1px solid black";
      card.style.padding = "15px";
      card.style.margin = "10px";
      card.style.width = "250px";

      if (athlete.status === "active") {
        card.style.backgroundColor = "#DBDAD3";
      }
      
                card.innerHTML =
                "<h3>" + athlete.user + "</h3>" +
                "<p>Puntos: " + athlete.points + "</p>" +
                "<p>Nivel: " + athlete.level + "</p>" +
                "<p>Estado: <span class='status'>" + athlete.status + "</span></p>" +
                "<button>Comprar</button>";

      const button = card.querySelector("button");
      const statusText = card.querySelector(".status");

      button.addEventListener("click", () => {
        athlete.status = "activo";
        statusText.textContent = "activo";
        card.style.backgroundColor = "#d4edda";
        button.textContent = "Comprado ";
        button.disabled = true;
      });

      container.appendChild(card);

    });

  } catch (error) {
    document.getElementById("athletes-container").innerHTML =
      "<p>Error al cargar athletes.</p>";
    console.error(error);
  }
}


loadDashboard();