let voto = Number(prompt("inserisci il voto dello studente"));

const commen = fromVotoToComment(voto);

function fromVotoToComment(voto) {
    let result;
    if (voto < 6) {
        console.log("insufficiente");
    } else if (voto <= 9) {
        console.log("buono");
    } else {
        console.log("ottimo");
    }
    return result;
}
