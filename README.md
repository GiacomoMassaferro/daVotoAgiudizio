# Da voto a giudizio
Un professore deve convertire un voto numerico in un giudizio. Scrivi una funzione che restituisca "Insufficiente", "Sufficiente" o "Ottimo" in base al punteggio.

## ragionamento
- dichiaro e inserisco via prompt un voto da 1 a 10;
- dichiaro la variabile commento;
- dichiaro la funzione che imposta un commento in base al voto inserito;
     - dichiaro la variabile result;
     - SE voto<6;
        - stampa insufficiente;
    - ALTRIMENTI SE voto <9
        -stampa buono;
    - ALTRIMENTI 
        - stampa ottimo