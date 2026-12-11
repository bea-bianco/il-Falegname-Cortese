// si ricorda se il pulsante è stato chiuso in questa sessione
if (sessionStorage.getItem("cookieChiuso") === "si") {
  document.getElementById("cookieBanner").style.display = "none";
}

// chiude e apre pulsante
function chiudiCookie() {
  document.getElementById("cookieBanner").style.display = "none";
  sessionStorage.setItem("cookieChiuso", "si");
}



// Animazione dei numeri nella Home Page quando si scorre fino alla sezione
const sezioneNumeri = document.querySelector(".sezione-numeri");
const contatori = document.querySelectorAll(".contatore");
let giaPartiti = false;

function avviaContatori() {
  contatori.forEach(function (contatore) {
    const obiettivo = Number(contatore.getAttribute("data-valore"));
    let attuale = 0;
    const durata = 2000; // 2 secondi totali
    const tempoScatto = Math.max(30, Math.floor(durata / obiettivo));
    const passo = Math.ceil(obiettivo / (durata / tempoScatto));

    const intervallo = setInterval(function () {
      attuale += passo;
      if (attuale >= obiettivo) {
        contatore.textContent = obiettivo;
        clearInterval(intervallo);
      } else {
        contatore.textContent = attuale;
      }
    }, tempoScatto);
  });
}

function controllaScrollNumeri() {
  if (!sezioneNumeri || giaPartiti) return;

  const posizione = sezioneNumeri.getBoundingClientRect().top;
  if (posizione < window.innerHeight - 100) {
    giaPartiti = true;
    avviaContatori();
  }
}

window.addEventListener("scroll", controllaScrollNumeri);
controllaScrollNumeri();


// ingrandisce  le foto nella pagina Servizi
function apriFoto(percorso) {
  document.getElementById("fotoGrande").src = percorso;
  const finestra = new bootstrap.Modal(document.getElementById("modalFoto"));
  finestra.show();
}