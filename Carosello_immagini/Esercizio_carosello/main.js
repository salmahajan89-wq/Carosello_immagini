let immagini = [

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ0sahYMeUJD1Xi1etKvASU7RahGTj6BkT0A&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSEhfiFgwyMWZWj4ZoprJ_izguV_Pl8z4Axg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLelEU5xyg-ICZF8RdQCNQqrOG6cX5Xmfbqw&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrup_XhqrsmLiWPQpTk_rjqEs2pOcXgVqr-Q&s"

    
];


let indice = 0

function mostraimmagine(){

    document.getElementById("immagine").src = immagini[indice];

}



//function successiva
function successiva(){

    //indice ++

    indice++;
    if(indice >= immagini.length){
        indice = 0
    }
    mostraimmagine();

}



//function precedente

function precedente(){

//indice --
    indice--;

    if(indice < 0){
        indice = immagini.length -1;
    }
    mostraimmagine();

}
//LOgica interna pagina
mostraImmagine()

//aggiungo funzionalità frecce tastiera EventListner

document.addEventListener("keydown", function(event) {


    //freccia destra
    if(event.key === "ArrowRight"){

        successiva();
    }


    //freccia sinistra

    if(event.key === "ArrowLeft"){

        precedente();
    }

});

