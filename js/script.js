/* ==========================================
   ELEMENTI DELLA PAGINA
========================================== */

const hero = document.getElementById("hero");

const playerAudio = document.getElementById("playerAudio");

const cover = document.getElementById("cover");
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

const cambiaPercorsoBtn = document.getElementById("cambiaPercorsoBtn");

const topbar = document.querySelector(".topbar");

topbar.style.display = "none";

step1.classList.add("hidden");
step2.classList.add("hidden");
celle1.classList.add("hidden");
celle2.classList.add("hidden");
step3.classList.add("hidden");
step4.classList.add("hidden");
step5.classList.add("hidden");
step6.classList.add("hidden");

/* ==========================================
   SCELTA DELLA LINGUA
========================================== */

langIt.addEventListener("click", () => {

    cover.style.display = "none";

    topbar.style.display = "flex";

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

    cambiaPercorsoBtn.classList.remove("hidden");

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
    riproduciAudio("step1.mp3");

});

  celleBtn.addEventListener("click", () => {

    celleBtn.classList.add("selected");

    cambiaPercorsoBtn.classList.remove("hidden");

    varazzeBtn.classList.remove("selected");
    stazioneBtn.classList.remove("selected");

    speechSynthesis.cancel();

    playerAudio.pause();
    playerAudio.currentTime = 0;

    celle1.classList.remove("hidden");

    celle1.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });


    // Ferma eventuali riproduzioni
    speechSynthesis.cancel();

    
// Ferma l'audio corrente
playerAudio.pause();
playerAudio.currentTime = 0;

// Mostra il percorso Celle
celle1.classList.remove("hidden");

// Vai a Celle1
celle1.scrollIntoView({
    behavior: "smooth",
    block: "start"
});

riproduciAudio("celle1.mp3");
   

});

/* ==========================================
   VOCE DI BENVENUTO
========================================== */

function benvenuto() {

  const voce = new SpeechSynthesisUtterance(
    "Benvenuto a Casa Fannì. Scegli da dove stai arrivando e ti accompagnerò fino al tuo parcheggio riservato."
);


    voce.lang = "it-IT";
    voce.rate = 0.95;
    voce.pitch = 1.1;

  if (vocePreferita) {

    voce.voice = vocePreferita;

}

    speechSynthesis.speak(voce);

}

function parla(testo) {

    speechSynthesis.cancel();

    const voce = new SpeechSynthesisUtterance(testo);

    voce.lang = "it-IT";
    voce.rate = 0.95;
    voce.pitch = 1.1;

  if (vocePreferita) {

    voce.voice = vocePreferita;

}


    speechSynthesis.speak(voce);

}

/* ==========================================
   VOCE FEMMINILE
========================================== */

let vocePreferita = null;

function impostaVoce() {

    const voci = speechSynthesis.getVoices();

    vocePreferita = voci.find(v =>
        v.lang.startsWith("it") &&
        (
            v.name.toLowerCase().includes("female") ||
            v.name.toLowerCase().includes("elsa") ||
            v.name.toLowerCase().includes("alice")
        )
    );

}

/* ==========================================
   LETTORE AUDIO
========================================== */
function riproduciAudio(fileAudio) {

    playerAudio.pause();

    playerAudio.currentTime = 0;

    playerAudio.src = "audio/" + fileAudio;

    playerAudio.load();

    playerAudio.play().catch(err => {

        console.log(err);

    });

}

/* ==========================================
   TESTI DELLA GUIDA
========================================== */

const testiStep = {

    step1: "Sei all'uscita del casello di Varazze. Esci dal casello e raggiungi la rotatoria.",

    step2: "Prendi la seconda uscita seguendo le indicazioni per Savona e Celle Ligure. Dopo circa trecento metri svolta a destra in Piazza Ventiquattro Maggio.",

    step3: "Allo stop gira a sinistra e prosegui sempre diritto. Supererai l'Hotel Il Coccodrillo. La strada inizierà a salire.",

    step4: "Prosegui in salita per circa duecento metri. Alla curva principale svolta a destra in Via Mario Delforno Garea.",

    step5: "Benvenuto in Via Mario Delforno Garea. Prosegui con tranquillità fino al numero ventidue.",

    step6: "Complimenti. Sei arrivato a Casa Fannì. Ti auguro un piacevole soggiorno."

};

window.onload = () => {

    // Inizializzazione della pagina

};

/* ==========================================
   STEP GIÀ LETTI
========================================== */

const stepLetti = new Set();

/* ==========================================
   VOCE AUTOMATICA DEGLI STEP
========================================== */

const observerVoce = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const id = entry.target.id;

        if (stepLetti.has(id)) return;

        stepLetti.add(id);

      riproduciAudio(id + ".mp3");

    });

}, {

    threshold: 0.25

});

observerVoce.observe(step1);
observerVoce.observe(step2);
observerVoce.observe(step3);
observerVoce.observe(step4);
observerVoce.observe(step5);
observerVoce.observe(step6);

/* ==========================================
   CAMBIA PERCORSO
========================================== */

cambiaPercorsoBtn.addEventListener("click", () => {

    playerAudio.pause();
    playerAudio.currentTime = 0;

    // Nasconde tutti gli step
step1.classList.add("hidden");
step2.classList.add("hidden");
celle1.classList.add("hidden");
celle2.classList.add("hidden");
step3.classList.add("hidden");
step4.classList.add("hidden");
step5.classList.add("hidden");
step6.classList.add("hidden");

    hero.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    cambiaPercorsoBtn.classList.add("hidden");

    varazzeBtn.classList.remove("selected");
    celleBtn.classList.remove("selected");

});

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

    riproduciAudio("step2.mp3");

});

continuaStep2.addEventListener("click", () => {

    step3.classList.remove("hidden");

    step3.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    riproduciAudio("step3.mp3");

});

continuaStep3.addEventListener("click", () => {

    step4.classList.remove("hidden");

    step4.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    riproduciAudio("step4.mp3");

});

continuaStep4.addEventListener("click", () => {

    step5.classList.remove("hidden");

    step5.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    riproduciAudio("step5.mp3");

});

continuaStep5.addEventListener("click", () => {

    step6.classList.remove("hidden");

    step6.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    riproduciAudio("step6.mp3");

});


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


