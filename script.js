let sec = 0;
let min = 0;
let hrs = 0;
let inter;

function formatarTempo() {
    let h = hrs < 10 ? "0" + hrs : hrs;
    let m = min < 10 ? "0" + min : min;
    let s = sec < 10 ? "0" + sec : sec;
    return `${h}:${m}:${s}`
}
function mostrarTempo() {
    const tempo = document.getElementById("tempo");
    tempo.textContent = formatarTempo();
}

function iniciar() {

    if (inter) return;

    inter = setInterval(() => {
        sec++;

        if (sec === 60) {
            sec = 0;
            min++;
            if (min === 60) {
                min = 0;
                hrs++;

            }
        }

        mostrarTempo();

    }, 1000);

}

function parar() {
    clearInterval(inter);
    inter = null;
}

function resetar() {
    parar();
    sec = 0
    min = 0
    hrs = 0
    mostrarTempo();
}

window.onload = mostrarTempo;