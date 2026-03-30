const animeVerisi = [
    {
        kategori: "Efsaneleşmiş Seriler",
        filmler: [
            { ad: "Bleach", gorsel: "https://upload.wikimedia.org/wikipedia/en/7/72/Bleachanime.png" },
            { ad: "Berserk", gorsel: "https://i.redd.it/1a0ukveeu61f1.jpeg" },
            { ad: "Death Note", gorsel: "https://upload.wikimedia.org/wikipedia/en/6/6f/Death_Note_Vol_1.jpg" }
        ]
    },
    {
        kategori: "Studio Ghibli Şaheserleri",
        filmler: [
            { ad: "Spirited Away", gorsel: "https://upload.wikimedia.org/wikipedia/en/d/db/Spirited_Away_Japanese_poster.png" },
            { ad: "My Neighbor Totoro", gorsel: "https://upload.wikimedia.org/wikipedia/en/0/02/My_Neighbor_Totoro_-_Tonari_no_Totoro_%28Movie_Poster%29.jpg" },
            { ad: "Howl's Moving Castle", gorsel: "https://upload.wikimedia.org/wikipedia/en/a/a0/Howls-moving-castleposter.jpg" }
        ]
    },
    {
        kategori: "Gündemdeki Animeler",
        filmler: [
            { ad: "Chainsaw Man", gorsel: "https://image.tmdb.org/t/p/w500/npdB6eFzizki0WaZ1OvKcJrWe97.jpg" },
            { ad: "Demon Slayer", gorsel: "https://upload.wikimedia.org/wikipedia/en/0/09/Demon_Slayer_-_Kimetsu_no_Yaiba%2C_volume_1.jpg" },
            { ad: "Attack on Titan", gorsel: "https://image.tmdb.org/t/p/w500/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg" }
        ]
    },
    {
        kategori: "Aksiyon ve Fantezi",
        filmler: [
            { ad: "One Punch Man", gorsel: "https://upload.wikimedia.org/wikipedia/en/c/c3/OnePunchMan_manga_cover.png" },
            { ad: "Fullmetal Alchemist", gorsel: "https://external-preview.redd.it/the-fullmetal-alchemist-2003-anime-is-a-masterpiece-of-v0-Nkr-MkapsAxQOaqPruZSyZ_VdWEdKWzd4TGQRHNfRic.jpg?width=1080&crop=smart&auto=webp&s=f68768bd22132f6ac360eb09c51690896eb53688" },
            { ad: "Jujutsu Kaisen", gorsel: "https://upload.wikimedia.org/wikipedia/en/4/46/Jujutsu_kaisen.jpg" }
        ]
    }
];

const anaKapsayici = document.getElementById("ana-kapsayici");

for (let i = 0; i < animeVerisi.length; i++) {
    const satir = document.createElement("div");
    satir.className = "satir";

    const kategoriBaslik = document.createElement("h2");
    kategoriBaslik.textContent = animeVerisi[i].kategori;
    satir.appendChild(kategoriBaslik);

    const filmKapsayici = document.createElement("div");
    filmKapsayici.className = "film-kapsayici";

    for (let j = 0; j < animeVerisi[i].filmler.length; j++) {
        const mevcutFilm = animeVerisi[i].filmler[j];

        const kart = document.createElement("div");
        kart.className = "kart";
        kart.style.backgroundImage = 'url("' + mevcutFilm.gorsel + '")';

        const baslikYerlesimi = document.createElement("div");
        baslikYerlesimi.className = "kart-baslik";
        baslikYerlesimi.textContent = mevcutFilm.ad;
        
        kart.appendChild(baslikYerlesimi);
        filmKapsayici.appendChild(kart);
    }

    satir.appendChild(filmKapsayici);
    anaKapsayici.appendChild(satir);
}