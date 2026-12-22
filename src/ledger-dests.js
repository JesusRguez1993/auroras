// Destinos del registro de aciertos (src/ledger.js y la página /aciertos/): todos los del norte.
// Los del sur (Tasmania, Nueva Zelanda, Ushuaia) entran cuando allí haya noches largas (abril).
export const LOG_DESTS = ['abisko', 'kiruna', 'lulea', 'rovaniemi', 'levi', 'inari-saariselka', 'kilpisjarvi', 'tromso', 'alta', 'senja', 'lofoten', 'cabo-norte', 'svalbard',
  'reikiavik', 'akureyri', 'islas-feroe', 'escocia', 'groenlandia', 'fairbanks', 'yellowknife', 'whitehorse', 'siberia'];
export const LOG_GROUP = 6; // destinos por llamada al Durable Object (límite de 50 subpeticiones por llamada)
