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
const teamContainer = document.querySelector(".team-container")
console.log(teamContainer)

//creiamo una variabile d'appoggio altrimenti la card viene stampata 6 volte
let resultcard = ""//variabile d'appoggio
for (let i = 0; i < teamMembers.length; i++) {
    const member = teamMembers[i]
    const { name, role, img, email } = member//destrutturizzazione
    const card = `    
        <div class="">
            <div class="">
              <img src="${img}" alt="${name}">
            </div>
            <div class = "">
              <h3>${name}</h3>
              <p>${role}</p>
              <p>${email}</p>
            </div>
       </div>     
`
    resultcard += card
    console.log(resultcard)
}

teamContainer.innerHTML = resultcard