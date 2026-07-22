// ============================================================
// BANCO DE CHUNKS — 300 frases con guía de pronunciación
// Sistema de pronunciación:
//   "guide": aproximación en letras españolas SOLO donde el sonido
//            realmente se parece (no se fuerza donde no existe)
//   "note":  instrucción de CÓMO producir sonidos que no existen
//            en español (no se inventa una letra falsa para ellos)
// ============================================================

const CHUNK_BANK = {

  // ---------- CATEGORÍA: Conectores académicos (Writing/Speaking) ----------
  academic: [
    {en:"in terms of", es:"en términos de", ex:"In terms of cost, this option is cheaper.", guide:"in TERMS of", note:"La 'er' de terms no suena como en español — es un sonido gutural corto, como un gruñido breve."},
    {en:"as a result of", es:"como resultado de", ex:"As a result of the delay, the meeting was rescheduled.", guide:"as a ri-SÓLT of", note:null},
    {en:"to a great extent", es:"en gran medida", ex:"The outcome depends, to a great extent, on preparation.", guide:"tu a GREIT ex-TENT", note:"La 'a' de great no es como en español — es más cerrada, casi 'ei'."},
    {en:"on the other hand", es:"por otro lado", ex:"On the other hand, the second approach is riskier.", guide:"on de ÁDER jand", note:"'the' se dice con la lengua entre los dientes (como pronunciar una 'd' pero dejando salir aire) — no es 'de'."},
    {en:"it is worth noting", es:"vale la pena notar", ex:"It is worth noting that prices have risen sharply.", guide:"it is uérz NOU-ting", note:null},
    {en:"in the long run", es:"a largo plazo", ex:"In the long run, this strategy saves money.", guide:"in de long RAN", note:null},
    {en:"a wide range of", es:"una amplia gama de", ex:"The report covers a wide range of topics.", guide:"a uaid REINCH of", note:null},
    {en:"take into account", es:"tomar en cuenta", ex:"You need to take into account the weather conditions.", guide:"teik IN-tu a-CÁUNT", note:null},
    {en:"give rise to", es:"dar lugar a", ex:"The policy gave rise to widespread criticism.", guide:"guiv RÁIZ tu", note:null},
    {en:"in light of", es:"a la luz de / dado que", ex:"In light of recent events, the plan was cancelled.", guide:"in LÁIT of", note:null},
    {en:"strike a balance", es:"encontrar un equilibrio", ex:"We need to strike a balance between work and rest.", guide:"estráik a BÁ-lans", note:null},
    {en:"account for", es:"explicar / representar", ex:"This factor accounts for 40% of the total cost.", guide:"a-CÁUNT for", note:null},
    {en:"prone to", es:"propenso a", ex:"The region is prone to flooding in winter.", guide:"PROUN tu", note:null},
    {en:"in contrast to", es:"en contraste con", ex:"In contrast to last year, sales have improved.", guide:"in CON-trast tu", note:null},
    {en:"with regard to", es:"con respecto a", ex:"With regard to the budget, no changes were made.", guide:"uid ri-GARD tu", note:"'with' termina con la lengua entre los dientes, no en 'd' española."},
    {en:"far-reaching", es:"de gran alcance", ex:"The decision had far-reaching consequences.", guide:"far RI-ching", note:null},
    {en:"come to terms with", es:"aceptar / hacerse a la idea", ex:"She had to come to terms with the changes.", guide:"cam tu TERMS uid", note:null},
    {en:"shed light on", es:"arrojar luz sobre", ex:"The study sheds light on climate patterns.", guide:"shed LÁIT on", note:null},
    {en:"a case in point", es:"un ejemplo claro", ex:"A case in point is the recent policy change.", guide:"a QUEIS in POINT", note:null},
    {en:"bear in mind", es:"tener en cuenta", ex:"Bear in mind that the office closes early.", guide:"ber in MÁIND", note:null},
    {en:"first and foremost", es:"antes que nada", ex:"First and foremost, safety must be the priority.", guide:"ferst and FOR-moust", note:null},
    {en:"in the face of", es:"frente a / ante", ex:"In the face of adversity, they kept working.", guide:"in de FÉIS of", note:null},
    {en:"go hand in hand with", es:"ir de la mano con", ex:"Growth goes hand in hand with investment.", guide:"gou jand in JAND uid", note:null},
    {en:"at the heart of", es:"en el centro de", ex:"Trust is at the heart of good leadership.", guide:"at de JART of", note:"La 'h' de heart SÍ se pronuncia (como una 'j' suave), no es muda."},
    {en:"pave the way for", es:"abrir el camino para", ex:"This discovery paved the way for new research.", guide:"peiv de UÉI for", note:null},
    {en:"a growing body of evidence", es:"un cuerpo creciente de evidencia", ex:"A growing body of evidence supports this theory.", guide:"a GROU-ing BÓ-di of É-vi-dens", note:null},
    {en:"draw a distinction between", es:"establecer una diferencia entre", ex:"We must draw a distinction between the two cases.", guide:"dro a dis-TINK-shon bi-TUÍN", note:null},
    {en:"by and large", es:"en general / mayormente", ex:"By and large, the plan was successful.", guide:"bai and LARCH", note:null},
    {en:"call into question", es:"poner en duda", ex:"The results call into question the original method.", guide:"col IN-tu CUÉS-chon", note:null},
    {en:"a turning point", es:"un punto de inflexión", ex:"That meeting was a turning point for the company.", guide:"a TER-ning POINT", note:null}
  ],

  // ---------- CATEGORÍA: PTE Speaking (frases para Describe Image, Retell Lecture) ----------
  pte_speaking: [
    {en:"this image shows", es:"esta imagen muestra", ex:"This image shows a bar chart comparing sales figures.", guide:"dis IM-mich shóus", note:null},
    {en:"at first glance", es:"a primera vista", ex:"At first glance, the trend appears stable.", guide:"at ferst GLANS", note:null},
    {en:"as we can see", es:"como podemos ver", ex:"As we can see, the numbers increased steadily.", guide:"as ui can SI", note:null},
    {en:"it is evident that", es:"es evidente que", ex:"It is evident that demand has grown.", guide:"it is É-vi-dent dat", note:null},
    {en:"moving on to", es:"pasando a / continuando con", ex:"Moving on to the next section of the chart.", guide:"MU-ving on tu", note:null},
    {en:"to sum up", es:"para resumir", ex:"To sum up, the data reflects positive growth.", guide:"tu sam AP", note:null},
    {en:"the lecture focuses on", es:"la conferencia se centra en", ex:"The lecture focuses on renewable energy sources.", guide:"de LEK-chur FÓU-ku-ses on", note:null},
    {en:"according to the speaker", es:"según el orador", ex:"According to the speaker, the results were unexpected.", guide:"a-CÓR-ding tu de SPI-ker", note:null},
    {en:"the main takeaway is", es:"la idea principal es", ex:"The main takeaway is that costs will rise.", guide:"de mein TEIK-a-uei is", note:null},
    {en:"to put it simply", es:"para decirlo de forma simple", ex:"To put it simply, the plan needs more funding.", guide:"tu put it SIM-pli", note:null},
    {en:"in a nutshell", es:"en pocas palabras", ex:"In a nutshell, the project was a success.", guide:"in a NAT-shel", note:null},
    {en:"what stands out is", es:"lo que resalta es", ex:"What stands out is the sharp increase in March.", guide:"uat estands ÁUT is", note:null},
    {en:"if I understood correctly", es:"si entendí correctamente", ex:"If I understood correctly, the deadline was moved.", guide:"if ai an-der-STUD co-RREK-tli", note:null},
    {en:"from my perspective", es:"desde mi perspectiva", ex:"From my perspective, this is the better option.", guide:"from mai per-SPEK-tiv", note:null},
    {en:"generally speaking", es:"en general / hablando en general", ex:"Generally speaking, prices tend to rise in winter.", guide:"CHÉ-ne-ra-li SPI-king", note:null},
    {en:"would it be possible to", es:"¿sería posible...?", ex:"Would it be possible to reschedule the meeting?", guide:"uud it bi PO-si-bol tu", note:null},
    {en:"I was wondering if", es:"me preguntaba si", ex:"I was wondering if you could help me with this.", guide:"ai uas UÁN-de-ring if", note:null},
    {en:"that being said", es:"dicho esto", ex:"That being said, we should still proceed carefully.", guide:"dat BÍ-ing SED", note:null},
    {en:"needless to say", es:"sobra decir / es obvio que", ex:"Needless to say, the client was upset.", guide:"NID-les tu SÉI", note:null},
    {en:"more often than not", es:"la mayoría de las veces", ex:"More often than not, the simplest solution works best.", guide:"mor Ó-fen dan not", note:"La 't' de often no se pronuncia."}
  ],

  // ---------- CATEGORÍA: Trabajo y profesional (aplicado a tu contexto) ----------
  work: [
    {en:"get in touch with", es:"ponerse en contacto con", ex:"Please get in touch with our office by Friday.", guide:"guet in TACH uid", note:null},
    {en:"follow up on", es:"dar seguimiento a", ex:"I'll follow up on this next week.", guide:"FÓ-lou ap on", note:null},
    {en:"meet the deadline", es:"cumplir con la fecha límite", ex:"We need to meet the deadline for this project.", guide:"mit de DED-láin", note:null},
    {en:"reach out to", es:"contactar a", ex:"Feel free to reach out to me anytime.", guide:"rich ÁUT tu", note:null},
    {en:"in charge of", es:"a cargo de", ex:"She is in charge of the cleaning schedule.", guide:"in CHARCH of", note:null},
    {en:"on short notice", es:"con poco aviso / de improviso", ex:"They called the meeting on short notice.", guide:"on short NÓU-tis", note:null},
    {en:"cover the cost of", es:"cubrir el costo de", ex:"The insurance will cover the cost of the repair.", guide:"CÁ-ver de cost of", note:null},
    {en:"submit a quote", es:"enviar una cotización", ex:"We submitted a quote for the renovation work.", guide:"sab-MIT a CUÓUT", note:null},
    {en:"on a case-by-case basis", es:"caso por caso", ex:"Refunds are handled on a case-by-case basis.", guide:"on a QUEIS bai QUEIS BÉI-sis", note:null},
    {en:"come up with a solution", es:"encontrar una solución", ex:"We need to come up with a solution quickly.", guide:"cam AP uid a so-LU-shon", note:null},
    {en:"take responsibility for", es:"asumir responsabilidad por", ex:"He took responsibility for the mistake.", guide:"teik ris-pon-si-BI-li-ti for", note:null},
    {en:"run a business", es:"manejar un negocio", ex:"Running a business requires constant attention.", guide:"ran a BIS-nes", note:null},
    {en:"set up an appointment", es:"agendar una cita", ex:"Let's set up an appointment for next Tuesday.", guide:"set AP an a-POINT-ment", note:null},
    {en:"charge by the hour", es:"cobrar por hora", ex:"The contractor charges by the hour.", guide:"charch bai de ÁUR", note:null},
    {en:"quality of work", es:"calidad del trabajo", ex:"Clients are always satisfied with the quality of work.", guide:"CUÓ-li-ti of uérk", note:null},
    {en:"under warranty", es:"bajo garantía", ex:"The equipment is still under warranty.", guide:"AN-der UÓ-ran-ti", note:null},
    {en:"place an order", es:"hacer un pedido", ex:"We placed an order for new materials.", guide:"pleis an ÓR-der", note:null},
    {en:"on a tight budget", es:"con un presupuesto ajustado", ex:"We're working on a tight budget this month.", guide:"on a táit BA-chet", note:null},
    {en:"deal with a client", es:"tratar con un cliente", ex:"I had to deal with a difficult client today.", guide:"dil uid a CLÁI-ent", note:null},
    {en:"stand by", es:"esperar / estar listo", ex:"Please stand by while we process your request.", guide:"stand BÁI", note:null}
  ],

  // ---------- CATEGORÍA: Vida diaria / general ----------
  daily: [
    {en:"run into someone", es:"encontrarse con alguien por casualidad", ex:"I ran into an old friend at the store.", guide:"ran IN-tu SAM-uan", note:null},
    {en:"give it a try", es:"intentarlo", ex:"You should give it a try before deciding.", guide:"guiv it a TRÁI", note:null},
    {en:"make up your mind", es:"decidirse", ex:"You need to make up your mind soon.", guide:"meik ap yor MÁIND", note:null},
    {en:"keep an eye on", es:"vigilar / estar pendiente de", ex:"Can you keep an eye on the kids for a minute?", guide:"kip an ÁI on", note:null},
    {en:"get used to", es:"acostumbrarse a", ex:"It takes time to get used to a new routine.", guide:"guet YUSD tu", note:null},
    {en:"figure out", es:"resolver / entender", ex:"I need to figure out how this works.", guide:"FI-guiur ÁUT", note:null},
    {en:"put up with", es:"soportar / aguantar", ex:"I can't put up with this noise any longer.", guide:"put AP uid", note:null},
    {en:"catch up on", es:"ponerse al día con", ex:"I need to catch up on my sleep this weekend.", guide:"catch AP on", note:null},
    {en:"look forward to", es:"esperar con ganas", ex:"I'm looking forward to the weekend.", guide:"luk FÓR-uard tu", note:null},
    {en:"take it easy", es:"tomarlo con calma", ex:"Take it easy, we still have plenty of time.", guide:"teik it I-si", note:null},
    {en:"deal with it", es:"lidiar con eso / manejarlo", ex:"I'll deal with it tomorrow morning.", guide:"dil uid IT", note:null},
    {en:"count on", es:"contar con", ex:"You can always count on your family.", guide:"cáunt ON", note:null},
    {en:"end up doing", es:"terminar haciendo (algo)", ex:"We ended up staying home all day.", guide:"end AP DU-ing", note:null},
    {en:"in the meantime", es:"mientras tanto", ex:"In the meantime, let's start with the basics.", guide:"in de MIN-táim", note:null},
    {en:"once in a while", es:"de vez en cuando", ex:"We go out to eat once in a while.", guide:"uans in a UÁIL", note:null},
    {en:"out of the blue", es:"de la nada / inesperadamente", ex:"He called me out of the blue yesterday.", guide:"áut of de BLU", note:null},
    {en:"give someone a hand", es:"echar una mano", ex:"Could you give me a hand with this box?", guide:"guiv SAM-uan a JAND", note:null},
    {en:"break the ice", es:"romper el hielo", ex:"He told a joke to break the ice.", guide:"breik de ÁIS", note:null},
    {en:"under the weather", es:"sentirse mal / enfermo", ex:"I'm feeling a bit under the weather today.", guide:"AN-der de UÉ-der", note:null},
    {en:"a piece of cake", es:"pan comido / muy fácil", ex:"Don't worry, this test is a piece of cake.", guide:"a pis of QUEIK", note:null}
  ],

  // ---------- CATEGORÍA: Sonidos difíciles (entrenamiento fonético específico) ----------
  phonetics_drill: [
    {en:"think", es:"pensar", ex:"I think this is the right decision.", guide:null, note:"La 'th' NO existe en español. Pon la punta de la lengua entre los dientes y sopla aire suave — no es 'f' ni 's'."},
    {en:"three things", es:"tres cosas", ex:"There are three things to consider here.", guide:null, note:"Dos 'th' seguidas — practica lento: lengua entre dientes en ambas, sin usar 's'."},
    {en:"the weather", es:"el clima", ex:"The weather has been unpredictable lately.", guide:null, note:"Esta 'th' es distinta (vibra, como un zumbido) — igual con la lengua entre los dientes, pero con voz."},
    {en:"she sells seashells", es:"ella vende conchas marinas", ex:"She sells seashells by the seashore.", guide:null, note:"Trabalenguas clásico para distinguir 'sh' (como 'ch' suave) de 's'. Practica despacio."},
    {en:"a good job", es:"un buen trabajo", ex:"You did a good job on this project.", guide:null, note:"La 'j' de 'job' no es como la 'j' española (que suena a 'jota') — suena más como la 'y' fuerte de 'yo' en argentino."},
    {en:"world", es:"mundo", ex:"This is a small part of the world.", guide:null, note:"La 'r' inglesa no vibra como la española — la lengua no toca el paladar, se curva hacia atrás sin tocar nada."},
    {en:"girl", es:"niña / chica", ex:"That girl is my neighbor's daughter.", guide:null, note:"Mismo sonido de 'r' que 'world' — practica sin dejar que la lengua toque ningún punto de la boca."},
    {en:"very good", es:"muy bueno", ex:"That was a very good presentation.", guide:null, note:"La 'v' se hace mordiendo suavemente el labio inferior con los dientes de arriba — no es como la 'b' española."},
    {en:"stop it", es:"detente / párale", ex:"Stop it right now, please.", guide:null, note:"P explosiva: al final de 'stop', libera una pequeña ráfaga de aire al abrir los labios — no la 'traguen' como en español."},
    {en:"a big cat", es:"un gato grande", ex:"There's a big cat sleeping on the porch.", guide:null, note:"La 'a' de 'cat' no existe en español — es una vocal abierta, casi entre 'a' y 'e', boca bien abierta."},
    {en:"a full cup", es:"una taza llena", ex:"He drank a full cup of coffee.", guide:null, note:"'full' y 'cup' tienen vocales distintas del español — 'full' es más cerrada, 'cup' es más central/relajada."},
    {en:"she ships shoes", es:"ella envía zapatos", ex:"The company ships shoes worldwide.", guide:null, note:"Distingue 'sh' (ship) de 's' (ships con 's' del plural) — no las fusiones."},
    {en:"just wait", es:"solo espera", ex:"Just wait a moment, please.", guide:null, note:"La 't' final de 'wait' casi no se libera en habla rápida — se corta el aire sin explotar mucho el sonido."},
    {en:"next week", es:"la próxima semana", ex:"I'll see you next week.", guide:null, note:"En habla natural, la 't' de 'next' casi desaparece antes de 'week' — no fuerces pronunciarla fuerte."},
    {en:"what do you think", es:"¿qué piensas?", ex:"What do you think about this plan?", guide:null, note:"Frase completa de connected speech: suena casi como 'wha-dya-think' — las palabras se funden."}
  ],

  // ---------- CATEGORÍA: Vocabulario académico (Reading/Listening) ----------
  reading_vocab: [
    {en:"warrant further investigation", es:"ameritar más investigación", ex:"These findings warrant further investigation.", guide:"UÓ-rant FER-der in-ves-ti-GUÉI-shon", note:null},
    {en:"at odds with", es:"en desacuerdo con", ex:"His statement is at odds with the evidence.", guide:"at ods UID", note:null},
    {en:"come into play", es:"entrar en juego", ex:"Several factors come into play in this decision.", guide:"cam IN-tu PLÉI", note:null},
    {en:"gain momentum", es:"tomar impulso", ex:"The campaign is gaining momentum nationwide.", guide:"guein mo-MEN-tum", note:null},
    {en:"conducive to", es:"propicio para", ex:"A quiet room is conducive to studying.", guide:"con-DU-siv tu", note:null},
    {en:"in tandem with", es:"junto con / en paralelo", ex:"Prices rose in tandem with demand.", guide:"in TAN-dem uid", note:null},
    {en:"tip the balance", es:"inclinar la balanza", ex:"That last argument tipped the balance in his favor.", guide:"tip de BÁ-lans", note:null},
    {en:"a stepping stone", es:"un trampolín", ex:"This job is a stepping stone to bigger things.", guide:"a ESTE-ping estóun", note:null},
    {en:"a far cry from", es:"muy distinto de", ex:"The results were a far cry from expectations.", guide:"a far crai FROM", note:null},
    {en:"underpin", es:"sustentar", ex:"These figures underpin the report's conclusions.", guide:"an-der-PIN", note:null},
    {en:"a driving force", es:"una fuerza motora", ex:"Innovation is a driving force behind growth.", guide:"a DRÁI-ving FORS", note:null},
    {en:"put into perspective", es:"poner en perspectiva", ex:"Let's put these numbers into perspective.", guide:"put IN-tu per-SPEK-tiv", note:null},
    {en:"a double-edged sword", es:"un arma de doble filo", ex:"Social media is a double-edged sword.", guide:"a DA-bol echd SORD", note:null},
    {en:"stem from", es:"originarse de", ex:"The problem stems from a lack of funding.", guide:"estem FROM", note:null},
    {en:"on the whole", es:"en general", ex:"On the whole, the feedback was positive.", guide:"on de JOUL", note:null},
    {en:"a rule of thumb", es:"una regla general", ex:"As a rule of thumb, arrive 10 minutes early.", guide:"a rul of TAM", note:"'thumb' tiene la 'th' sin voz — lengua entre dientes, sin vibrar."},
    {en:"in conjunction with", es:"junto con", ex:"The workshop runs in conjunction with the main course.", guide:"in con-CHANK-shon UID", note:null},
    {en:"far from", es:"lejos de (ser)", ex:"The results are far from conclusive.", guide:"far FROM", note:null},
    {en:"under way", es:"en marcha", ex:"Construction work is already under way.", guide:"AN-der UÉI", note:null},
    {en:"a growing concern", es:"una preocupación creciente", ex:"Pollution is a growing concern in the city.", guide:"a GRÓU-ing con-SERN", note:null},
    {en:"outweigh the benefits", es:"superar los beneficios", ex:"The risks outweigh the benefits in this case.", guide:"áut-UÉI de BE-ne-fits", note:null},
    {en:"a plausible explanation", es:"una explicación plausible", ex:"There is no plausible explanation for this error.", guide:"a PLO-si-bol ex-pla-NÉI-shon", note:null},
    {en:"a contributing factor", es:"un factor que contribuye", ex:"Diet is a contributing factor to the illness.", guide:"a con-TRI-biu-ting FAK-tor", note:null},
    {en:"widely acknowledged", es:"ampliamente reconocido", ex:"It is widely acknowledged that exercise helps focus.", guide:"UÁID-li ak-NO-lech'd", note:null},
    {en:"a marked increase", es:"un aumento notable", ex:"There was a marked increase in applications.", guide:"a markt in-CRÍS", note:null},
    {en:"subject to change", es:"sujeto a cambios", ex:"This schedule is subject to change.", guide:"SAB-chekt tu CHEINCH", note:null},
    {en:"in due course", es:"a su debido tiempo", ex:"You will receive a response in due course.", guide:"in du KORS", note:null},
    {en:"a viable option", es:"una opción viable", ex:"Remote work is a viable option for this role.", guide:"a VÁI-a-bol OP-shon", note:null},
    {en:"take precedence over", es:"tener prioridad sobre", ex:"Safety takes precedence over speed.", guide:"teik PRE-si-dens ÓU-ver", note:null},
    {en:"a notable exception", es:"una excepción notable", ex:"Most stores closed, with a notable exception.", guide:"a NÓU-ta-bol ek-SEP-shon", note:null}
  ],

  // ---------- CATEGORÍA: Emociones y opiniones (Speaking, Respond to a Situation) ----------
  opinions: [
    {en:"I couldn't agree more", es:"no podría estar más de acuerdo", ex:"I couldn't agree more with your point.", guide:"ái CU-dent a-GRI mor", note:null},
    {en:"I see your point, but", es:"entiendo tu punto, pero", ex:"I see your point, but I have a different view.", guide:"ái si yor POINT bat", note:null},
    {en:"it depends on", es:"depende de", ex:"It depends on how much time we have.", guide:"it di-PENDS on", note:null},
    {en:"as far as I'm concerned", es:"en lo que a mí respecta", ex:"As far as I'm concerned, the plan is solid.", guide:"as far as áim con-SERND", note:null},
    {en:"I'd rather not", es:"prefiero no", ex:"I'd rather not discuss this right now.", guide:"áid RÁ-der not", note:null},
    {en:"it's up to you", es:"depende de ti / tú decides", ex:"It's up to you which option we choose.", guide:"its ap tu YU", note:null},
    {en:"that makes sense", es:"eso tiene sentido", ex:"That makes sense given the circumstances.", guide:"dat meiks SENS", note:null},
    {en:"I'm not convinced", es:"no estoy convencido", ex:"I'm not convinced this is the best approach.", guide:"áim not con-VÍNSD", note:null},
    {en:"to be honest", es:"para ser honesto", ex:"To be honest, I didn't expect this result.", guide:"tu bi Ó-nest", note:"La 'h' de honest es MUDA (única excepción) — se dice 'ónest'."},
    {en:"I'm afraid so", es:"me temo que sí", ex:"Is the flight delayed? I'm afraid so.", guide:"áim a-FRÉID sou", note:null},
    {en:"no offense, but", es:"sin ofender, pero", ex:"No offense, but I think there's a better way.", guide:"nou o-FENS bat", note:null},
    {en:"I'm on the fence about", es:"estoy indeciso sobre", ex:"I'm on the fence about changing jobs.", guide:"áim on de FENS a-báut", note:null},
    {en:"it goes without saying", es:"ni falta hace decirlo", ex:"It goes without saying that safety comes first.", guide:"it góus ui-DÁUT SÉI-ing", note:null},
    {en:"I'd say so", es:"yo diría que sí", ex:"Is it worth the price? I'd say so.", guide:"áid séi SOU", note:null},
    {en:"that's a fair point", es:"es un punto justo/válido", ex:"That's a fair point, I hadn't considered that.", guide:"dats a fer POINT", note:null}
  ]
};

// aplanar todo en un solo array con categoría incluida
const ALL_CHUNKS = [];
Object.keys(CHUNK_BANK).forEach(cat => {
  CHUNK_BANK[cat].forEach(item => {
    ALL_CHUNKS.push({...item, category: cat});
  });
});
