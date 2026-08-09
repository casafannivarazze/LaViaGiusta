/* ==========================================
   ELEMENTI DELLA PAGINA
========================================== */

const hero = document.getElementById("hero");

const playerAudio = document.getElementById("playerAudio");

const cover = document.getElementById("cover")
const langIt = document.getElementById("lang-it");

const varazzeBtn = document.getElementById("varazzeBtn");
const celleBtn = document.getElementById("celleBtn");
const stazioneBtn = document.getElementById("stazioneBtn");

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const celle1 = document.getElementById("celle1");
const celle2 = document.getElementById("celle2");
const continuaStep1 = document.getElementById("continuaStep1");
const continuaStep2 = document.getElementById("continuaStep2");
const continuaCelle1 = document.getElementById("continuaCelle1");
const continuaCelle2 = document.getElementById("continuaCelle2");
const continuaStep3 = document.getElementById("continuaStep3");
const continuaStep4 = document.getElementById("continuaStep4");
const continuaStep5 = document.getElementById("continuaStep5");
const step3 = document.getElementById("step3");
const step4 = document.getElementById("step4");
const step5 = document.getElementById("step5");
const step6 = document.getElementById("step6");
const tornaHeroBtn = document.getElementById("tornaHeroBtn");
const stazione = document.getElementById("stazione");
const stazione2 = document.getElementById("stazione2");
const continuaStazione = document.getElementById("continuaStazione");
const continuaStazione2 = document.getElementById("continuaStazione2");
const stazione3 = document.getElementById("stazione3");
const continuaStazione3 = document.getElementById("continuaStazione3");

let lingua = "it";



step1.classList.add("hidden");
step4.classList.add("hidden");
step5.classList.add("hidden");
step6.classList.add("hidden");
stazione.classList.add("hidden");
stazione2.classList.add("hidden");
stazione3.classList.add("hidden");





/* ==========================================
   SCELTA DELLA LINGUA
========================================== */

langIt.addEventListener("click", () => {

    lingua = "it";

    cover.style.display = "none";

    hero.scrollIntoView({

        behavior: "smooth"

    });

    riproduciAudio("hero.mp3");

});

/* ==========================================
   SCELTA DEL PERCORSO
========================================== */

varazzeBtn.addEventListener("click", () => {

    // Evidenzia il pulsante selezionato
    varazzeBtn.classList.add("selected");

    // cambiaPercorsoBtn.classList.remove("hidden");

    celleBtn.classList.remove("selected");
    stazioneBtn.classList.remove("selected");

    // Ferma eventuale audio precedente
    playerAudio.pause();
    playerAudio.currentTime = 0;

    // Mostra gli step del percorso Varazze
   step1.classList.remove("hidden");

    // Vai allo Step 1
    step1.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    // Riproduci l'audio del primo step
  setTimeout(() => {
    riproduciAudio("step1.mp3");
}, 300);

});


 celleBtn.addEventListener("click", () => {

    celleBtn.classList.add("selected");
    varazzeBtn.classList.remove("selected");
    stazioneBtn.classList.remove("selected");

    playerAudio.pause();
    playerAudio.currentTime = 0;

    celle1.classList.remove("hidden");

    celle1.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    riproduciAudio("celle1.mp3");

});

stazioneBtn.addEventListener("click", () => {

    // Evidenzia il pulsante selezionato
    stazioneBtn.classList.add("selected");

    varazzeBtn.classList.remove("selected");
    celleBtn.classList.remove("selected");

    // Ferma eventuale audio precedente
    playerAudio.pause();
    playerAudio.currentTime = 0;

    // Mostra la sezione Stazione
    stazione.classList.remove("hidden");

    // Vai alla sezione
    stazione.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

continuaStazione.addEventListener("click", () => {

    // Nasconde la prima schermata
    stazione.classList.add("hidden");

    // Mostra la seconda
    stazione2.classList.remove("hidden");

    // Scorre alla seconda schermata
    stazione2.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


continuaStazione2.addEventListener("click", () => {

    // Nasconde Stazione 2
    stazione2.classList.add("hidden");

    // Mostra Stazione 3
    stazione3.classList.remove("hidden");

    // Vai alla schermata successiva
    stazione3.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

continuaStazione3.addEventListener("click", () => {

    // Nasconde Stazione 3
    stazione3.classList.add("hidden");

    // Mostra Step 6
    step6.classList.remove("hidden");

    // Vai allo Step 6
    step6.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

     setTimeout(() => {
        riproduciAudio("step6.mp3");
    }, 300); 

});


/* ==========================================
   LETTORE AUDIO
========================================== */
function riproduciAudio(fileAudio) {

       console.count("RIPRODUCI AUDIO");

    playerAudio.pause();

    playerAudio.currentTime = 0;

    playerAudio.src = "audio/" + lingua + "/" + fileAudio;

   // playerAudio.load();

    playerAudio.play().catch(err => {

        console.log(err);

    });

}


/* ==========================================
   CAMBIA PERCORSO
========================================== */


    // cambiaPercorsoBtn.classList.add("hidden");

    varazzeBtn.classList.remove("selected");
    celleBtn.classList.remove("selected");



continuaCelle1.addEventListener("click", () => {

    celle2.classList.remove("hidden");

    celle2.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    riproduciAudio("celle2.mp3");

});

continuaCelle2.addEventListener("click", () => {

    step3.classList.remove("hidden");

    step3.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    riproduciAudio("step3.mp3");

});

continuaStep1.addEventListener("click", () => {

    step2.classList.remove("hidden");

    step2.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    setTimeout(() => {
    riproduciAudio("step2.mp3");
}, 300);

});

continuaStep2.addEventListener("click", () => {

    step3.classList.remove("hidden");

    step3.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

   setTimeout(() => {
    riproduciAudio("step3.mp3");
}, 300);

});

continuaStep3.addEventListener("click", () => {

    step4.classList.remove("hidden");

    step4.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

   setTimeout(() => {
    riproduciAudio("step4.mp3");
}, 300);

});

continuaStep4.addEventListener("click", () => {

    step5.classList.remove("hidden");

    step5.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    setTimeout(() => {
    riproduciAudio("step5.mp3");
}, 300);


});

continuaStep5.addEventListener("click", () => {

    step6.classList.remove("hidden");

    step6.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    setTimeout(() => {
    riproduciAudio("step6.mp3");
}, 300);


});

/* ==========================================
   RESET GUIDA
========================================== */

function resetGuida() {

    // Ferma l'audio
    playerAudio.pause();
    playerAudio.currentTime = 0;

    // Deseleziona i pulsanti
    varazzeBtn.classList.remove("selected");
    celleBtn.classList.remove("selected");
    stazioneBtn.classList.remove("selected");

    // Nasconde tutti gli step
    step1.classList.add("hidden");
    step2.classList.add("hidden");
    step3.classList.add("hidden");
    step4.classList.add("hidden");
    step5.classList.add("hidden");
    step6.classList.add("hidden");

    celle1.classList.add("hidden");
    celle2.classList.add("hidden");

    stazione.classList.add("hidden");
    stazione2.classList.add("hidden");
    stazione3.classList.add("hidden");

    // Torna alla Hero
    hero.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

tornaHeroBtn.addEventListener("click", resetGuida);

/* ==========================================
   NAVBAR
========================================== */

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        topbar.classList.add("scrolled");

    }else{

        topbar.classList.remove("scrolled");

    }

});
