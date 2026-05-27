const artworks = [
    {
        title: "Naplemente",
        artist: "Kiss Péter",
        year: 2024,
        category: "Festmény",
        price: "120 000 Ft",
        available: true,
        image: "https://picsum.photos/400/300?1"
    },

    {
        title: "Modern szobor",
        artist: "Nagy Anna",
        year: 2023,
        category: "Szobor",
        price: "300 000 Ft",
        available: false,
        image: "https://picsum.photos/400/300?2"
    },

    {
        title: "Városi fények",
        artist: "Tóth Gábor",
        year: 2022,
        category: "Fotó",
        price: "90 000 Ft",
        available: true,
        image: "https://picsum.photos/400/300?3"
    },

    {
        title: "Digitális álom",
        artist: "Varga Lili",
        year: 2025,
        category: "Digitális művészet",
        price: "150 000 Ft",
        available: true,
        image: "https://picsum.photos/400/300?4"
    }
];

const gallery = document.getElementById("gallery");
const filter = document.getElementById("categoryFilter");

function renderCards(data) {

    gallery.innerHTML = "";

    data.forEach(item => {

        gallery.innerHTML += `
        
            <div class="card ${!item.available ? "not-available" : ""}">

                <img src="${item.image}" alt="${item.title}">

                <div class="card-content">

                    <h3>${item.title}</h3>

                    <p><strong>Művész:</strong> ${item.artist}</p>

                    <p><strong>Év:</strong> ${item.year}</p>

                    <p><strong>Kategória:</strong> ${item.category}</p>

                    <p><strong>Ár:</strong> ${item.price}</p>

                    <button ${!item.available ? "disabled" : ""}>
                        ${item.available ? "Érdekel" : "Nem elérhető"}
                    </button>

                </div>

            </div>
        
        `;

    });

}

renderCards(artworks);

filter.addEventListener("change", () => {

    const selected = filter.value;

    if(selected === "Összes") {
        renderCards(artworks);
    } else {

        const filtered = artworks.filter(item =>
            item.category === selected
        );

        renderCards(filtered);
    }

});
