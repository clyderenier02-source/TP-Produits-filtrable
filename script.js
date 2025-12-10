const produits = [
    { nom: "Smartphone X", categorie: "Électronique", prix: 699, image: "https://placehold.co/200x150?text=Smartphone" },
    { nom: "Roman Policier", categorie: "Livres", prix: 14, image: "https://placehold.co/200x150?text=Livre" },
    { nom: "T-shirt Coton", categorie: "Vêtements", prix: 25, image: "https://placehold.co/200x150?text=T-shirt" },
    { nom: "Casque Bluetooth", categorie: "Électronique", prix: 89, image: "https://placehold.co/200x150?text=Casque" },
    { nom: "Sweat à capuche", categorie: "Vêtements", prix: 40, image: "https://placehold.co/200x150?text=Sweat" },
    { nom: "Essai Historique", categorie: "Livres", prix: 19, image: "https://placehold.co/200x150?text=Essai" },
    { nom: "PlayStation", categorie: "Livres", prix: 19, image: "https://placehold.co/200x150?text=Essai" }
];

const container = document.querySelector(".container");

let categorieActive = "Tous";
let rechercheActive = '';


function afficherProduits(produits) {
    container.innerHTML = "";

    produits.forEach(produit => {
        const div = document.createElement("div");
        div.classList.add("produit");

        const img = document.createElement("img");
        img.src = produit.image;

        const h3 = document.createElement("h3");
        h3.textContent = produit.nom;

        const p1 = document.createElement("p");
        p1.textContent = produit.categorie;

        const p2 = document.createElement("p");
        p2.textContent = produit.prix + "€";

        div.appendChild(img);
        div.appendChild(h3);
        div.appendChild(p1);
        div.appendChild(p2);
        container.appendChild(div);
    });
}

function filtreProduits() {

    const result = produits.filter(produit => {

        const nomProduit = produit.nom.toLowerCase();
        const recherche = rechercheActive.toLowerCase();
        const matchRecherche = nomProduit.includes(recherche);
        
        const matchCategorie = categorieActive === "Tous" || produit.categorie === categorieActive;
        // Equivaut à : 

        // if(categorieActive === "Tous" || produit.categorie === categorieActive) {
        //     matchCategorie = true
        // } else {
        //     matchCategorie = false
        // }

        console.log("catégorie match = ", matchCategorie)
        // if(matchRecherche && matchCategorie) {
        //     return true;
        // } else {
        //     return false;
        // }
        return matchCategorie && matchRecherche;
    });
    afficherProduits(result)
}


const buttons = document.querySelectorAll(".button");

buttons.forEach(button => {
    button.addEventListener("click", (event) => {
        categorieActive = event.target.innerText;
        filtreProduits();
    })
});

const input = document.getElementById("search-input");

input.addEventListener("input", (event) => {
    rechercheActive = event.target.value;
    filtreProduits();
});
afficherProduits(produits);