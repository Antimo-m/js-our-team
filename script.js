const teamMembers = [
    {
        name: "Marco Bianchi",
        role: "Designer",
        email: "marcobianchi@team.com",
        img: "img/male1.png"
    },
    {
        name: "Laura Rossi",
        role: "Front-end Developer",
        email: "laurarossi@team.com",
        img: "img/female1.png"
    },
    {
        name: "Giorgio Verdi",
        role: "Back-end Developer",
        email: "giorgioverdi@team.com",
        img: "img/male2.png"
    },
    {
        name: "Marta Ipsum",
        role: "SEO Specialist",
        email: "martarossi@team.com",
        img: "img/female2.png"
    },
    {
        name: "Roberto Lorem",
        role: "SEO Specialist",
        email: "robertolorem@team.com",
        img: "img/male3.png"
    },
    {
        name: "Daniela Amet",
        role: "Analyst",
        email: "danielaamet@team.com",
        img: "img/female3.png"
    }
];
// Dato un array di oggetti rappresentante un team di un’azienda, creare una pagina dedicata
// in cui mostrare una card per ciascun componente.
// (trovate l’array del team all’interno della cartella in allegato)


//modifica:  iniziamo come abbiamo visto oggi nel prendere l'elemento che ci serve dall'html
const teamContainer = document.getElementById("team-container")
console.log(teamContainer)

//creiamo una variabile d'appoggio altrimenti la card viene stampata 6 volte
let resultcard = ""//variabile d'appoggio
for (let i = 0; i < teamMembers.length; i++) {
    const member = teamMembers[i]
    const { name, role, img, email } = member//destrutturizzazione
    const card = `
    <div class="col mt-3">
         <div class= "card team-card h100">
                <img class = "card-img-top" src="${img}" alt="${name}">
            
            <div class="card-body d-flex flex-column">
                <h3 class = "card-title">${name}</h3>
                <p class = "card-subtitle">${role}</p>
                <a href="" class = "card-email">${email}</a>
            </div>
        </div>
    </div>
    `
    resultcard += card
    console.log(resultcard)
}

teamContainer.innerHTML = resultcard