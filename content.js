'use strict';
/* ============================================================
   All the words parents read, in English and Spanish.
   Edit this file to change advice, milestones or letters.
   Weeks are counted from birth, or from the due date for
   babies born three or more weeks early.
   ============================================================ */

/* Where each fact comes from. Every advice entry names one of these. */
const SOURCES = {
  sleep:    { n:{en:'AAP on safe sleep', es:'AAP: sueño seguro'}, u:'https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/a-parents-guide-to-safe-sleep.aspx' },
  swaddle:  { n:{en:'AAP on swaddling', es:'AAP: envolver al bebé'}, u:'https://www.healthychildren.org/English/ages-stages/baby/diapers-clothing/Pages/Swaddling-Is-It-Safe.aspx' },
  feeding:  { n:{en:'AAP on newborn feeding', es:'AAP: alimentar al recién nacido'}, u:'https://www.healthychildren.org/English/ages-stages/baby/breastfeeding/Pages/How-Often-to-Breastfeed.aspx' },
  crying:   { n:{en:'AAP on crying', es:'AAP: el llanto'}, u:'https://www.healthychildren.org/English/ages-stages/baby/crying-colic/Pages/Colic.aspx' },
  fever:    { n:{en:'AAP on fever', es:'AAP: la fiebre'}, u:'https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/When-to-Call-the-Pediatrician.aspx' },
  tummy:    { n:{en:'AAP on tummy time', es:'AAP: tiempo boca abajo'}, u:'https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/back-to-sleep-tummy-to-play.aspx' },
  solids:   { n:{en:'AAP on starting solids', es:'AAP: primeros sólidos'}, u:'https://www.healthychildren.org/English/ages-stages/baby/feeding-nutrition/Pages/starting-solid-foods.aspx' },
  teething: { n:{en:'AAP on teething', es:'AAP: la dentición'}, u:'https://www.healthychildren.org/English/ages-stages/baby/teething-tooth-care/Pages/Teething-Pain.aspx' },
  choking:  { n:{en:'AAP on choking', es:'AAP: atragantamiento'}, u:'https://www.healthychildren.org/English/ages-stages/toddler/nutrition/Pages/Selecting-Snacks-for-Toddlers.aspx' },
  home:     { n:{en:'AAP on childproofing', es:'AAP: casa segura'}, u:'https://www.healthychildren.org/English/safety-prevention/at-home/Pages/home-safety-heres-how.aspx' },
  carseat:  { n:{en:'AAP on car seats', es:'AAP: silla de auto'}, u:'https://www.healthychildren.org/English/safety-prevention/on-the-go/Pages/Rear-Facing-Car-Seats-for-Infants-Toddlers.aspx' },
  brush:    { n:{en:'AAP on brushing', es:'AAP: el cepillado'}, u:'https://www.healthychildren.org/English/healthy-living/oral-health/Pages/Brushing-Up-on-Oral-Health-Never-Too-Early-to-Start.aspx' },
  spurts:   { n:{en:'Cleveland Clinic on growth spurts', es:'Cleveland Clinic: brotes de crecimiento'}, u:'https://my.clevelandclinic.org/health/diseases/22070-growth-spurts' },
  teethchart:{ n:{en:'American Dental Association tooth chart', es:'Asociación Dental Americana: tabla de dientes'}, u:'https://www.mouthhealthy.org/all-topics-a-z/eruption-charts' },
  sleepchg: { n:{en:'Cleveland Clinic on sleep regressions', es:'Cleveland Clinic: regresiones del sueño'}, u:'https://health.clevelandclinic.org/the-4-month-sleep-regression-what-parents-need-to-know' },
  sepanx:   { n:{en:'AAP on separation anxiety', es:'AAP: ansiedad por separación'}, u:'https://www.healthychildren.org/English/ages-stages/baby/Pages/Emotional-and-Social-Development-8-12-Months.aspx' },
  sick:     { n:{en:'Mayo Clinic on when to call', es:'Mayo Clinic: cuándo llamar'}, u:'https://www.mayoclinic.org/healthy-lifestyle/infant-and-toddler-health/in-depth/healthy-baby/art-20047793' },
  honey:    { n:{en:'AAP on honey and botulism', es:'AAP: miel y botulismo'}, u:'https://www.healthychildren.org/English/health-issues/conditions/infections/Pages/Botulism.aspx' },
  allergen: { n:{en:'AAP on first allergy foods', es:'AAP: primeros alimentos alergénicos'}, u:'https://www.healthychildren.org/English/healthy-living/nutrition/Pages/when-to-introduce-egg-peanut-butter-and-other-common-food-allergens-to-your-baby-food-allergy-prevention-tips.aspx' },
  tipover:  { n:{en:'AAP on furniture tip-overs', es:'AAP: muebles que se vuelcan'}, u:'https://www.healthychildren.org/English/safety-prevention/at-home/Pages/Preventing-Furniture-and-TV-Tip-Overs.aspx' },
  who:      { n:{en:'WHO motor development study', es:'OMS: estudio de desarrollo motor'}, u:'https://www.who.int/tools/child-growth-standards/standards/motor-development-milestones' },
};
const cdc = (slug, en, es) => ({ n:{en:`CDC milestones, ${en}`, es:`CDC: hitos, ${es}`}, u:`https://www.cdc.gov/act-early/milestones/${slug}.html` });
Object.assign(SOURCES, {
  cdc2:cdc('2-months','2 months','2 meses'), cdc4:cdc('4-months','4 months','4 meses'), cdc6:cdc('6-months','6 months','6 meses'),
  cdc9:cdc('9-months','9 months','9 meses'), cdc12:cdc('1-year','1 year','1 año'), cdc15:cdc('15-months','15 months','15 meses'),
  cdc18:cdc('18-months','18 months','18 meses'), cdc24:cdc('2-years','2 years','2 años'),
});

/* One entry covers every week from `w` until the next entry.
   t: headline, s: one thing to do, b: why, play: something to try, l: letter from baby */
const STAGES = [
  { w:0, src:'sleep',
    en:{ t:'Welcome, little one', s:'Back to sleep, every time', b:'Put them to sleep on their back, on their own firm, flat surface with nothing soft in it. Share your room, not your bed, for at least the first 6 months if you can.', play:'Hold them skin to skin on your chest while you’re wide awake.', l:['Everything is bright and new, but I already know your voice.','Please lay me on my back to sleep, with nothing soft around me.'] },
    es:{ t:'Te damos la bienvenida', s:'Siempre a dormir boca arriba', b:'Acuéstale boca arriba, en su propia superficie firme y plana, sin nada blando dentro. Si puedes, que duerma en tu cuarto, pero no en tu cama, al menos los primeros 6 meses.', play:'Ponle piel con piel sobre tu pecho mientras estés bien despierta o despierto.', l:['Todo es nuevo y brillante, pero ya conozco tu voz.','Por favor, acuéstame boca arriba para dormir, sin nada blando a mi lado.'] } },
  { w:1, src:'feeding',
    en:{ t:'Little and often', s:'Feeding all day is normal', b:'Most breastfed newborns eat 8 to 12 times in 24 hours. If you’re worried about how feeding is going, call your pediatrician.', play:'Bring your face close and talk to them softly.', l:['My tummy is tiny, so I’m hungry again already.','I like looking at your face while I eat.'] },
    es:{ t:'Poquito y seguido', s:'Comer todo el día es normal', b:'La mayoría de los recién nacidos que toman pecho comen de 8 a 12 veces en 24 horas. Si te preocupa cómo va la alimentación, llama a tu pediatra.', play:'Acerca tu cara y háblale bajito.', l:['Mi pancita es muy pequeña, por eso ya tengo hambre otra vez.','Me gusta mirarte la cara mientras como.'] } },
  { w:2, src:'crying',
    en:{ t:'More crying now', s:'It’s not your fault', b:'Crying often grows in these weeks and eases by 3 to 4 months. If it gets to be too much, lay them on their back in the crib and step away for a few minutes. Never shake a baby.', play:'Try swaying, a soft shushing sound, or a slow walk outside.', l:['Sometimes I cry and even I don’t know why.','If you need a minute, put me in my crib and breathe. I’ll still love you.'] },
    es:{ t:'Ahora llora más', s:'No es culpa tuya', b:'El llanto suele aumentar en estas semanas y calmarse hacia los 3 o 4 meses. Si te supera, déjale boca arriba en la cuna y aléjate unos minutos. Nunca sacudas a un bebé.', play:'Prueba a mecerle, a hacer un “shhh” suave o a dar un paseo tranquilo.', l:['A veces lloro y ni yo sé por qué.','Si necesitas un minuto, déjame en la cuna y respira. Te voy a querer igual.'] } },
  { w:6, src:['tummy','cdc2'],
    en:{ t:'Here come the smiles', s:'Short tummy times count', b:'Most babies smile back at you by 2 months. Start with a few minutes on their tummy, 2 or 3 times a day, and build up to 15 to 30 minutes a day by about 7 weeks. It builds strong muscles. Only while they’re awake and you’re watching.', play:'Lie down face to face on the floor and smile first.', l:['I’ve been practicing something with my mouth. It’s called smiling!','Lie on the floor with me so I can show you.'] },
    es:{ t:'Llegan las sonrisas', s:'Unos minutos boca abajo ayudan', b:'La mayoría de los bebés te devuelve la sonrisa a los 2 meses. Empieza con unos minutos boca abajo, 2 o 3 veces al día, hasta llegar a 15 o 30 minutos diarios hacia las 7 semanas. Fortalece los músculos. Solo despierto y contigo mirando.', play:'Échate en el suelo, cara a cara, y sonríe primero.', l:['He estado practicando algo con la boca. ¡Se llama sonreír!','Échate en el suelo conmigo y te lo enseño.'] } },
  { w:9, src:['cdc4','swaddle'],
    en:{ t:'Finding their voice', s:'Pause, and let them answer', b:'Coos are the start of conversation. Say something, wait, and give them time to “talk” back. Some babies start trying to roll as early as 2 months. When yours does, stop swaddling.', play:'Copy the sounds they make and see if they do it again.', l:['Ooo. Aah. That means I love talking with you.','Wait for me when it’s my turn. I’m still a little slow.'] },
    es:{ t:'Encuentra su voz', s:'Haz una pausa y deja que responda', b:'Los “ajó” son el comienzo de la conversación. Di algo, espera y dale tiempo para “contestar”. Algunos bebés intentan darse la vuelta ya a los 2 meses. Cuando lo haga, deja de envolverle.', play:'Imita los sonidos que hace y mira si los repite.', l:['Ajó. Aaa. Eso quiere decir que me encanta hablar contigo.','Espérame cuando me toque. Todavía voy despacito.'] } },
  { w:13, src:['swaddle','sleep'],
    en:{ t:'Strong little neck', s:'Watch for the first roll', b:'Rolling usually starts around 3 to 4 months, but it can happen earlier. Stop swaddling at the first sign, because the risk of suffocation is higher if a swaddled baby rolls onto their tummy.', play:'Shake a rattle to one side during tummy time and let them look for it.', l:['Look, I can hold my own head up!','Soon I’ll try to roll. When I do, please stop swaddling me.'] },
    es:{ t:'Cuellito fuerte', s:'Atención a la primera vuelta', b:'Suele empezar a darse la vuelta hacia los 3 o 4 meses, pero puede ser antes. Deja de envolverle a la primera señal: el riesgo de asfixia es mayor si un bebé envuelto queda boca abajo.', play:'Mueve un sonajero hacia un lado mientras está boca abajo y deja que lo busque.', l:['¡Mira, ya sostengo la cabeza!','Pronto intentaré darme la vuelta. Cuando lo haga, deja de envolverme, por favor.'] } },
  { w:17, src:'swaddle',
    en:{ t:'Rolling is close', s:'Time to stop swaddling', b:'Stop at the first sign of trying to roll. The risk of suffocation goes up if a swaddled baby rolls onto their tummy.', play:'Put a toy just out of reach at tummy time, while they’re awake and you’re right there.', l:['My arms are getting strong, and soon I’ll roll over all by myself.','When you see me try, please stop swaddling me.'] },
    es:{ t:'Pronto se dará la vuelta', s:'Es hora de dejar de envolverle', b:'Deja de envolverle a la primera señal de que intenta girarse. El riesgo de asfixia aumenta si un bebé envuelto queda boca abajo.', play:'Pon un juguete casi a su alcance cuando esté boca abajo, despierto y contigo al lado.', l:['Mis brazos están cada vez más fuertes y pronto me daré la vuelta.','Cuando veas que lo intento, deja de envolverme, por favor.'] } },
  { w:22, src:['solids','allergen'],
    en:{ t:'Solid food is near', s:'Wait for the signs', b:'Around 6 months, look for these: sitting with little support, good head control, and reaching for your food. Until then, breast milk or formula is all they need.', play:'Let them sit with you at dinner and hold a spoon.', l:['What are you eating? It looks interesting.','Let me sit up well first. Then I want to try everything.'] },
    es:{ t:'Ya casi come sólidos', s:'Espera las señales', b:'Hacia los 6 meses, fíjate en esto: se sienta con poca ayuda, controla bien la cabeza e intenta agarrar tu comida. Hasta entonces, le basta con leche materna o fórmula.', play:'Que te acompañe a la mesa y juegue con una cuchara.', l:['¿Qué comes? Se ve interesante.','Primero deja que me siente bien. Después quiero probarlo todo.'] } },
  { w:26, src:['solids','allergen','honey'],
    en:{ t:'First bites', s:'Soft, simple and slow', b:'Start with one soft food at a time. Once a few go well, egg and smooth, thinned peanut butter can join in. If they have bad eczema or a food allergy, ask your doctor first. No honey before 12 months.', play:'Offer a taste, then let them squish it. The mess is part of learning.', l:['I made a funny face, but that doesn’t mean I didn’t like it.','Can I try it again tomorrow?'] },
    es:{ t:'Primeros bocados', s:'Blando, sencillo y sin prisa', b:'Empieza con un alimento blando a la vez. Cuando varios le sienten bien, puedes añadir huevo y crema de cacahuate suave y diluida. Si tiene eccema fuerte o alguna alergia, consulta antes a tu pediatra. Nada de miel antes de los 12 meses.', play:'Dale a probar y deja que lo aplaste. Ensuciarse es parte de aprender.', l:['Puse una cara rara, pero no quiere decir que no me gustara.','¿Puedo probarlo otra vez mañana?'] } },
  { w:31, src:'cdc9',
    en:{ t:'Sitting up tall', s:'Play down on the floor', b:'The floor is a good place to practice sitting and reaching. Stay close while they play.', play:'Hide a toy under a cloth and ask where it went.', l:['The world looks better sitting up.','Peekaboo is the funniest thing anyone has ever done. Again!'] },
    es:{ t:'Se sienta solito', s:'A jugar en el suelo', b:'El suelo es un buen lugar para practicar sentarse y estirarse. Quédate cerca mientras juega.', play:'Esconde un juguete debajo de un pañuelo y pregunta dónde está.', l:['El mundo se ve mejor desde aquí arriba.','El cucú-tras es lo más divertido que ha hecho nadie. ¡Otra vez!'] } },
  { w:35, src:'home',
    en:{ t:'On the move', s:'Time to childproof', b:'Put gates at the top and bottom of stairs, anchor bookcases, dressers and TVs to the wall, lock up cleaners, and keep all medicines out of reach.', play:'Make a small cushion hill for them to climb over with you.', l:['I see something on the other side of the room. I’m going to get it.','Could you check what’s at my height? I put everything in my mouth.'] },
    es:{ t:'En movimiento', s:'Prepara la casa', b:'Pon rejas arriba y abajo de las escaleras, fija a la pared libreros, cómodas y la tele, guarda bajo llave los productos de limpieza y deja todas las medicinas fuera de su alcance.', play:'Haz una montañita de cojines para que la suba contigo.', l:['Veo algo al otro lado del cuarto. Voy por ello.','¿Miras qué hay a mi altura? Todo me lo llevo a la boca.'] } },
  { w:40, src:'tipover',
    en:{ t:'Pulling up to stand', s:'Check what they can pull on', b:'Babies pull themselves up on furniture. Check that bookcases, dressers and TVs are anchored and can’t tip over. Ask your pediatrician when to lower the crib mattress.', play:'Put a favorite toy on the sofa so they have a reason to stand.', l:['I stood up! Then I forgot how to sit down.','Will you help me bend my knees?'] },
    es:{ t:'Se pone de pie', s:'Revisa de qué se agarra', b:'Los bebés se levantan agarrándose de los muebles. Revisa que libreros, cómodas y la tele estén fijos y no se puedan volcar. Pregunta a tu pediatra cuándo bajar el colchón de la cuna.', play:'Pon su juguete favorito en el sofá para que quiera levantarse.', l:['¡Me puse de pie! Después se me olvidó cómo sentarme.','¿Me ayudas a doblar las rodillas?'] } },
  { w:46, src:['solids','choking'],
    en:{ t:'Almost one!', s:'Cut food small', b:'Cut food into small, soft pieces. Hot dogs, whole grapes, nuts and popcorn are choking hazards for babies. Keep whole nuts and popcorn away until age 4. Have them eat sitting up.', play:'Wave bye-bye to everything: the bath, the dog, the moon.', l:['I want to feed myself now, with my own fingers.','Small pieces, please. And stay with me while I eat.'] },
    es:{ t:'¡Casi un año!', s:'La comida, en trocitos', b:'Corta la comida en trocitos blandos. Las salchichas, las uvas enteras, los frutos secos y las palomitas pueden causar atragantamiento. Nada de frutos secos enteros ni palomitas hasta los 4 años. Que coma sentado.', play:'Digan adiós con la mano a todo: al baño, al perro, a la luna.', l:['Ahora quiero comer yo, con mis propios dedos.','Trocitos pequeños, por favor. Y quédate conmigo mientras como.'] } },
  { w:52, src:['allergen','honey','brush'],
    en:{ t:'One whole year!', s:'Cow’s milk can start', b:'Whole cow’s milk isn’t recommended as a drink before 1 year, so now it can start. Honey is safe from 1 year too. See a dentist by the first birthday, or within six months of the first tooth.', play:'Look through photos of their first year together.', l:['We did it! A whole year of you and me.','Thank you for every night you got up.'] },
    es:{ t:'¡Un año entero!', s:'Ya puede tomar leche de vaca', b:'La leche de vaca entera no se recomienda como bebida antes del año, así que ya puede empezar. La miel también es segura desde el año. Llévale al dentista antes del primer cumpleaños, o en los seis meses siguientes al primer diente.', play:'Miren juntos las fotos de su primer año.', l:['¡Lo logramos! Un año entero contigo.','Gracias por cada noche que te levantaste.'] } },
  { w:57, src:'who',
    en:{ t:'First steps, any day', s:'There’s no rush', b:'Healthy babies walk alone anywhere from about 8 to almost 18 months. Half of them start between 11 and 13 months.', play:'Kneel a few steps away with your arms open.', l:['I’m thinking about letting go of the sofa.','If I fall, smile at me and I’ll try again.'] },
    es:{ t:'Primeros pasos, a su tiempo', s:'No hay prisa', b:'Los bebés sanos caminan solos entre los 8 y casi los 18 meses. La mitad empieza entre los 11 y los 13 meses.', play:'Arrodíllate a unos pasos con los brazos abiertos.', l:['Estoy pensando en soltarme del sofá.','Si me caigo, sonríeme y lo intento otra vez.'] } },
  { w:65, src:'cdc15',
    en:{ t:'Big feelings', s:'Say the feeling out loud', b:'They feel a lot and can’t say it yet. Stay close, keep your voice calm and name it: “You’re mad because we had to leave.”', play:'Dance to one song together, then stop when it stops.', l:['I got really mad about a banana. I can’t explain it.','It helps when you stay near me.'] },
    es:{ t:'Emociones grandes', s:'Ponles nombre', b:'Siente mucho y todavía no puede decirlo. Quédate cerca, habla con calma y nómbralo: “Te enojaste porque tuvimos que irnos”.', play:'Bailen una canción y paren cuando pare la música.', l:['Me enojé muchísimo por un plátano. No sé explicarlo.','Me ayuda que te quedes cerca.'] } },
  { w:78, src:'cdc18',
    en:{ t:'Words are coming', s:'Say what you both see', b:'Talking, singing and reading every day all help. When they point at something, tell them its name.', play:'Read the same book again. They love knowing what comes next.', l:['I understand much more than I can say.','Read me the one with the dog. Yes, again.'] },
    es:{ t:'Llegan las palabras', s:'Di lo que ven juntos', b:'Hablar, cantar y leer todos los días ayuda. Cuando señale algo, dile cómo se llama.', play:'Lean otra vez el mismo libro. Le encanta saber qué viene después.', l:['Entiendo mucho más de lo que puedo decir.','Léeme el del perro. Sí, otra vez.'] } },
  { w:91, src:'carseat',
    en:{ t:'Little explorer', s:'Keep the car seat rear-facing', b:'The AAP recommends rear-facing for as long as possible, up to the height or weight limit of their seat. Most seats allow rear-facing for 2 years or more.', play:'Kick a big, soft ball back and forth outside.', l:['I can run now. Mostly in the wrong direction.','Come and see this rock I found.'] },
    es:{ t:'Pequeño gran explorador', s:'En el auto, mirando hacia atrás', b:'La AAP recomienda viajar mirando hacia atrás el mayor tiempo posible, hasta el límite de altura o peso de su silla. La mayoría de las sillas lo permite durante 2 años o más.', play:'Jueguen afuera a patear una pelota grande y blanda.', l:['Ya puedo correr. Casi siempre hacia el lado equivocado.','Ven a ver la piedra que encontré.'] } },
  { w:104, src:'cdc24',
    en:{ t:'Two years!', s:'Look how far you’ve come', b:'This is the end of the ruler, not of the growing. Your doctor can tell you which checkups come next.', play:'Ask them to help with something real, like carrying a spoon to the table.', l:['I’m two! I can say your name and run to you.','Thank you for growing up with me.'] },
    es:{ t:'¡Dos años!', s:'Mira todo lo que han crecido', b:'Aquí termina la regla, pero no el crecimiento. Tu pediatra te dirá qué revisiones siguen.', play:'Pídele ayuda con algo de verdad, como llevar una cuchara a la mesa.', l:['¡Tengo dos años! Ya digo tu nombre y corro hacia ti.','Gracias por crecer conmigo.'] } },
];

/* CDC: skills most children (75% or more) have by each age, in months. */
const CHECKLISTS = {
  2:{ en:['Smiles when you smile or talk','Looks at your face','Makes sounds besides crying','Holds their head up on their tummy'], es:['Sonríe cuando le sonríes o le hablas','Te mira la cara','Hace sonidos además de llorar','Levanta la cabeza boca abajo'] },
  4:{ en:['Holds their head steady','Pushes up on their forearms','Coos when you talk','Turns to your voice'], es:['Mantiene firme la cabeza','Se apoya en los antebrazos','Hace “ajó” cuando le hablas','Se gira hacia tu voz'] },
  6:{ en:['Rolls from tummy to back','Reaches for a toy they want','Laughs','Takes turns making sounds with you'], es:['Se gira de boca abajo a boca arriba','Se estira para agarrar un juguete','Se ríe','Se turna contigo para hacer sonidos'] },
  9:{ en:['Sits without support','Looks when you call their name','Says “mamama” or “bababa”','Lifts their arms to be picked up'], es:['Se sienta sin apoyo','Mira cuando le llamas por su nombre','Dice “mamama” o “bababa”','Levanta los brazos para que le cargues'] },
  12:{ en:['Pulls up to stand','Walks holding on to furniture','Waves bye-bye','Calls a parent “mama” or “dada”'], es:['Se pone de pie agarrándose','Camina agarrándose de los muebles','Dice adiós con la mano','Te llama “mamá” o “papá”'] },
  15:{ en:['Takes a few steps alone','Tries a word or two besides “mama” and “dada”','Points to ask for something','Claps when excited'], es:['Da unos pasos sin ayuda','Intenta una o dos palabras además de “mamá” y “papá”','Señala para pedir algo','Aplaude cuando se emociona'] },
  18:{ en:['Walks without holding on','Tries three or more words besides “mama” and “dada”','Points to show you something','Follows a simple request'], es:['Camina sin agarrarse','Intenta tres o más palabras además de “mamá” y “papá”','Señala para mostrarte algo','Sigue una indicación sencilla'] },
  24:{ en:['Puts two words together','Runs','Kicks a ball','Points to pictures in a book when you ask'], es:['Junta dos palabras','Corre','Patea una pelota','Señala dibujos en un libro cuando le preguntas'] },
};
const VISITS = [1,2,4,6,9,12,15,18,24]; // well-child checkups, in months

/* WHO: earliest 1% to latest 1% of healthy children, in months. */
const MOTOR = [
  { a:3.8, b:9.2,  en:'Sits without support',       es:'Se sienta sin apoyo' },
  { a:4.8, b:11.4, en:'Stands holding on',          es:'Se para agarrándose' },
  { a:5.2, b:13.5, en:'Crawls on hands and knees',  es:'Gatea' },
  { a:5.9, b:13.7, en:'Walks holding on',           es:'Camina agarrándose' },
  { a:6.9, b:16.9, en:'Stands alone',               es:'Se para sin ayuda' },
  { a:8.2, b:17.6, en:'Walks alone',                es:'Camina sin ayuda' },
];

/* ============================================================
   Fussy times: leaps, growth spurts, crying, teething, sleep.
   a and b are weeks. Leaps count from the due date when one is
   given; everything else from birth (or the due date for babies
   born three or more weeks early).
   ============================================================ */

/* The Wonder Weeks (a parenting book, not a pediatric guideline). */
const LEAPS = [
  { n:1, a:4, b:5,
    en:{ name:'Sensations', what:'Your baby’s senses are waking up. Sights, sounds and touch all come through more strongly, and that can be a lot to take in.', after:['Looks at things for longer','Stays awake and alert a bit more','May smile at you for real soon'] },
    es:{ name:'Sensaciones', what:'Los sentidos de tu bebé se despiertan. Lo que ve, oye y siente le llega con más fuerza, y eso puede ser mucho de golpe.', after:['Mira las cosas más tiempo','Pasa más ratos despierto y atento','Puede que pronto te sonría de verdad'] } },
  { n:2, a:7, b:9,
    en:{ name:'Patterns', what:'Your baby starts to notice simple patterns in what they see, hear and feel, including their own hands and feet.', after:['Stares at their hands','Makes short sounds like “ah” and “eh”','Watches faces, lights and shapes closely'] },
    es:{ name:'Patrones', what:'Tu bebé empieza a notar patrones sencillos en lo que ve, oye y siente, incluidas sus propias manos y pies.', after:['Se mira las manos','Hace sonidos cortos como “a” y “e”','Observa con atención caras, luces y formas'] } },
  { n:3, a:11, b:12,
    en:{ name:'Smooth changes', what:'Movements get less jerky. Your baby notices how things change smoothly: a voice rising, a toy moving, a light dimming.', after:['Follows things smoothly with their eyes','Squeals and gurgles in new tones','Swipes at toys'] },
    es:{ name:'Cambios suaves', what:'Sus movimientos son menos bruscos. Tu bebé nota cómo cambian las cosas poco a poco: una voz que sube, un juguete que se mueve, una luz que se apaga.', after:['Sigue las cosas con la mirada','Chilla y gorjea con tonos nuevos','Da manotazos a los juguetes'] } },
  { n:4, a:14, b:19,
    en:{ name:'Events', what:'Your baby starts to link small actions together, like grab, shake, then put in the mouth. This is one of the longer fussy stretches, and sleep often changes too.', after:['Grabs things and brings them to the mouth','Works on rolling over','Babbles, and gets distracted while feeding'] },
    es:{ name:'Sucesos', what:'Tu bebé empieza a unir acciones pequeñas, como agarrar, sacudir y llevar a la boca. Es una de las etapas de irritabilidad más largas, y el sueño también suele cambiar.', after:['Agarra cosas y se las lleva a la boca','Practica darse la vuelta','Balbucea y se distrae al comer'] } },
  { n:5, a:22, b:26,
    en:{ name:'Relationships', what:'Your baby discovers distance: things are in, on, under or far away. That includes you, so they may protest when you walk off.', after:['Cries when you leave the room','Looks for things that fall','Loves putting things in and taking them out'] },
    es:{ name:'Relaciones', what:'Tu bebé descubre la distancia: las cosas están dentro, encima, debajo o lejos. Tú también, así que puede protestar cuando te alejas.', after:['Llora cuando sales del cuarto','Busca lo que se cae','Le encanta meter y sacar cosas'] } },
  { n:6, a:33, b:37,
    en:{ name:'Categories', what:'Your baby starts sorting the world into groups: animals, food, people they know and people they don’t.', after:['Studies things closely','Shows more moods and may be shy with strangers','Copies sounds and gestures'] },
    es:{ name:'Categorías', what:'Tu bebé empieza a ordenar el mundo en grupos: animales, comida, personas conocidas y desconocidas.', after:['Examina las cosas con detalle','Muestra más estados de ánimo y timidez con extraños','Imita sonidos y gestos'] } },
  { n:7, a:41, b:46,
    en:{ name:'Sequences', what:'Your baby learns that things happen in order, like stacking blocks or bringing a spoon to the mouth, and wants to do it themselves.', after:['Stacks, fits and puts things together','Points to things and “asks” for names','Protests when interrupted'] },
    es:{ name:'Secuencias', what:'Tu bebé aprende que las cosas van en orden, como apilar bloques o llevarse la cuchara a la boca, y quiere hacerlo por su cuenta.', after:['Apila, encaja y junta cosas','Señala cosas y “pregunta” cómo se llaman','Protesta si le interrumpes'] } },
  { n:8, a:50, b:54,
    en:{ name:'Programs', what:'Your toddler starts to understand whole routines, like getting dressed or tidying up, and wants to join in.', after:['“Helps” with chores','Copies what you do','Gets frustrated when they can’t do it alone'] },
    es:{ name:'Programas', what:'Tu peque empieza a entender rutinas completas, como vestirse o recoger, y quiere participar.', after:['“Ayuda” con las tareas','Imita lo que haces','Se frustra cuando no puede hacerlo sin ayuda'] } },
  { n:9, a:59, b:64,
    en:{ name:'Principles', what:'Your toddler starts testing rules and making choices: what happens if I do this? Expect more limit-testing.', after:['Tests limits and says no','Copies you and plays the clown','Starts to bargain and choose'] },
    es:{ name:'Principios', what:'Tu peque empieza a probar las reglas y a elegir: ¿qué pasa si hago esto? Espera que ponga más a prueba los límites.', after:['Prueba los límites y dice que no','Te imita y hace payasadas','Empieza a negociar y a elegir'] } },
  { n:10, a:70, b:75,
    en:{ name:'Systems', what:'Your toddler starts to see themselves as their own person, separate from you, with their own will.', after:['Says “me” and “mine”','Plays pretend','Notices how other people feel'] },
    es:{ name:'Sistemas', what:'Tu peque empieza a verse como una persona propia, distinta de ti, con voluntad propia.', after:['Dice “yo” y “mío”','Juega a imaginar','Nota cómo se sienten los demás'] } },
];

/* Typical growth spurts (Cleveland Clinic). */
const SPURT_AGES = [
  { a:2,  b:3,  en:'2 to 3 weeks', es:'2 a 3 semanas' },
  { a:6,  b:6,  en:'6 weeks',      es:'6 semanas' },
  { a:12, b:13, en:'3 months',     es:'3 meses' },
  { a:25, b:26, en:'6 months',     es:'6 meses' },
  { a:38, b:39, en:'9 months',     es:'9 meses' },
];

/* When each baby tooth usually comes in (American Dental Association chart). */
const TEETH = [
  { a:17,  b:25,  en:'Teething signs can start now, weeks before a tooth shows', es:'Las señales pueden empezar ya, semanas antes de que asome un diente', s:{en:'Teething may start', es:'Puede empezar la dentición'} },
  { a:26,  b:43,  en:'Bottom front teeth (6 to 10 months)',       es:'Dientes de abajo, al centro (6 a 10 meses)',       s:{en:'Bottom front teeth', es:'Dientes de abajo'} },
  { a:35,  b:52,  en:'Top front teeth (8 to 12 months)',          es:'Dientes de arriba, al centro (8 a 12 meses)',      s:{en:'Top front teeth', es:'Dientes de arriba'} },
  { a:39,  b:70,  en:'Teeth beside the front ones (9 to 16 months)', es:'Dientes de al lado (9 a 16 meses)',             s:{en:'Side front teeth', es:'Dientes de al lado'} },
  { a:56,  b:83,  en:'First molars (13 to 19 months)',            es:'Primeras muelas (13 a 19 meses)',                  s:{en:'First molars', es:'Primeras muelas'} },
  { a:69,  b:100, en:'Canines, the pointed teeth (16 to 23 months)', es:'Colmillos (16 a 23 meses)',                    s:{en:'Canines', es:'Colmillos'} },
  { a:100, b:104, en:'Second molars (23 to 33 months)',           es:'Segundas muelas (23 a 33 meses)',                  s:{en:'Second molars', es:'Segundas muelas'} },
];

/* Stretches when sleep often gets harder for a while. */
const SLEEP = [
  { a:15, b:19,
    en:{ name:'4-month sleep change', what:'For many babies, sleep changes around 4 months: it starts to cycle between light and deep sleep, more like an adult’s. A baby who slept long stretches may start waking more often. The timing is different for every baby.' },
    es:{ name:'Cambio de sueño de los 4 meses', what:'En muchos bebés el sueño cambia hacia los 4 meses: empieza a alternar sueño ligero y profundo, más parecido al de un adulto. Un bebé que dormía ratos largos puede empezar a despertarse más. El momento es distinto en cada bebé.' } },
];
const CRY = { a:2, b:16 };   // crying builds, peaks around 6 weeks, eases by 3 to 4 months (AAP)
const SEP = { a:39, b:78 };  // separation anxiety: common from around 9 months, peaks 10 to 18 months (AAP)

/* Skills that often show up around these weeks. For the WHO ones, a to b is when the middle half
   of healthy babies start (25th to 75th percentile). `by` is what the CDC or WHO says. */
const SKILLS = [
  { a:5,  b:9,  en:'Smiling back at you',          es:'Devolverte la sonrisa',         by:{en:'most babies by 2 months', es:'la mayoría a los 2 meses'}, src:'cdc2' },
  { a:14, b:26, en:'Laughing',                     es:'Reírse',                        by:{en:'most babies by 6 months', es:'la mayoría a los 6 meses'}, src:'cdc6' },
  { a:16, b:26, en:'Rolling over',                 es:'Darse la vuelta',               by:{en:'most roll from tummy to back by 6 months', es:'la mayoría se gira de boca abajo a boca arriba a los 6 meses'}, src:'cdc6' },
  { a:23, b:29, en:'Sitting without support',      es:'Sentarse sin apoyo',            by:{en:'normal from about 4 to 9 months', es:'normal entre los 4 y los 9 meses'}, src:'who' },
  { a:29, b:37, en:'Standing while holding on',    es:'Pararse agarrándose',           by:{en:'normal from about 5 to 11½ months', es:'normal entre los 5 y los 11 meses y medio'}, src:'who' },
  { a:32, b:41, en:'Crawling on hands and knees',  es:'Gatear',                        by:{en:'normal from about 5 to 13½ months', es:'normal entre los 5 y los 13 meses y medio'}, src:'who' },
  { a:36, b:43, en:'Walking while holding on',     es:'Caminar agarrándose',           by:{en:'normal from about 6 to 14 months', es:'normal entre los 6 y los 14 meses'}, src:'who' },
  { a:42, b:52, en:'Standing alone',               es:'Pararse sin ayuda',             by:{en:'normal from about 7 to 17 months', es:'normal entre los 7 y los 17 meses'}, src:'who' },
  { a:48, b:57, en:'Walking alone',                es:'Caminar sin ayuda',             by:{en:'normal from about 8 to 17½ months', es:'normal entre los 8 y los 17 meses y medio'}, src:'who' },
  { a:52, b:65, en:'Trying a word or two besides “mama” and “dada”', es:'Intentar una o dos palabras además de “mamá” y “papá”', by:{en:'most by 15 months', es:'la mayoría a los 15 meses'}, src:'cdc15' },
];

/* The words for each kind of fussy time. */
const FUSS = {
  en:{
    why:'Why your baby may be fussy this week', homeT:'Fussier than usual?', homeCalm:'A calmer week', homeCalmB:'Nothing big is expected this week. Every baby has off days anyway.', more:'See why, and what helps', next:'Coming up', nextNone:'No more big fussy stretches on this ruler.', around:d=>`around ${d}`,
    notice:'You may notice', helps:'What helps', new:'New things you may see after', coming:'Teeth that may be coming',
    ask:'Not sure it’s just a phase, or worried about anything? Talk to your pediatrician.',
    leap:{ label:(n,name)=>`Leap ${n}: ${name}`, short:n=>`Leap ${n}`, tag:(a,b)=>`The Wonder Weeks · about weeks ${a} to ${b} from the due date`,
      signs:['Cries more, and more easily','Wants to be held all the time','Cranky, with quick mood changes','Sleeps worse or naps shorter','Eats less, or wants to feed constantly'],
      help:['Hold and carry them as much as they need. You can’t spoil a baby with comfort','Keep the day simple and the routine the same','Give them calm time to practice the new thing','Take turns with someone so you get a break'],
      pass:'The fussy part usually passes in a few days to a few weeks.',
      note:'Leaps come from the book The Wonder Weeks. They are not part of pediatric guidelines, and a small independent study did not find the pattern. Many parents still find them a helpful rough guide. Your baby may not follow these dates.' },
    spurt:{ label:x=>`Growth spurt around ${x}`, short:'Growth spurt', what:'Babies grow in bursts. During one, your baby may be hungrier and fussier than usual. Growth spurts don’t cause pain.',
      signs:['Hungrier than usual','Fussier than usual','Changes in sleep'],
      help:['Offer extra feeds when they’re hungry','Be patient with their moods. It’s temporary'],
      pass:'In babies, a growth spurt is short and may last up to about three days. If the fussiness is hard to ease and goes on for more than a week, call your pediatrician.' },
    cry:{ label:'The crying weeks', short:'Crying peak', what:'Healthy babies cry a lot in the first weeks. Crying tends to peak around 6 weeks and ease by 3 to 4 months. It’s often worse in the evening, sometimes for no clear reason.',
      signs:['Long crying spells, often in the evening','Hard to soothe, even when fed and changed','May pull up their legs and pass gas'],
      help:['Check the basics: hungry, tired, wet, too hot or cold','Sway, walk, shush softly, or go outside','If you’re overwhelmed, lay them on their back in the crib and step away for a few minutes','Never shake a baby. Ask someone to take over if you can'],
      pass:'It gets better. If you’re worried, call your pediatrician. There may be a medical reason for the crying.' },
    teeth:{ label:'Teething', short:'Teething', what:'Teeth push through the gums on and off for the first two to three years. Timing varies a lot from baby to baby. Teething discomfort is usually mild and shouldn’t make your baby cry much more than usual.',
      signs:['Lots of drool','Chews on hands and everything else','Sore or swollen gums','A little cranky, and may wake at night'],
      help:['Rub the gums gently with a clean finger','Offer a firm rubber teether, not a frozen one','A cold, wet washcloth to chew on'],
      avoid:'Skip numbing gels, teething tablets and teething necklaces. They can be dangerous.',
      not:'Teething does not cause fever, diarrhea or diaper rash. If you see these, or your baby is crying much more than usual, call your pediatrician.' },
    sleep:{ signs:['Wakes more at night','Shorter naps','Takes longer to fall asleep'],
      help:['Keep the same bedtime routine every night','Put them to bed drowsy but awake, on their back while under 1 year','Stay calm and quiet at night, with the lights low','Plenty of play time during the day'],
      pass:'It typically lasts a week or two. If it doesn’t pass, talk to your pediatrician.' },
    sep:{ label:'Separation anxiety', short:'Separation anxiety', what:'Around 9 months, your baby understands that you still exist when you’re out of sight, and wants you back. It usually peaks between 10 and 18 months and is a sign of a strong attachment.',
      signs:['Cries when you leave','Clings to you around new people','May wake at night looking for you'],
      help:['Keep goodbyes short and sweet','Practice short separations at home','Give them time to warm up to new people'],
      pass:'It usually fades during the second half of the second year.' },
    skillsT:'New tricks that may show up', skillsB:'Many babies start these around now. The normal range is wide, so earlier or later is usually fine. If you’re unsure, ask your pediatrician.',
    callT:'Call your pediatrician if', call:['Your baby has a fever of 38 °C (100.4 °F) or more and is under 3 months old, or a fever at any age that worries you','They eat poorly or miss two or more feedings in a row','There are fewer wet diapers than usual','They sleep more than usual or are hard to wake','They cry much more than usual and can’t be comforted'], call911:'Trouble breathing, or lips or skin that look blue, purple or gray? Get emergency care right away. In the US, call 911.',
    letter:'If I’m grumpy this week, it isn’t you. Growing is hard work.',
    disclaimer:'This is not a doctor and not medical advice. It’s general information that follows public guidance from the American Academy of Pediatrics, the CDC, the WHO and other medical organizations. For any concern about your baby, talk to your pediatrician.',
  },
  es:{
    why:'Por qué tu bebé puede estar irritable esta semana', homeT:'¿Más irritable de lo normal?', homeCalm:'Una semana más tranquila', homeCalmB:'No se espera nada grande esta semana. Aun así, todos los bebés tienen días malos.', more:'Mira por qué y qué ayuda', next:'Lo que viene', nextNone:'No quedan más etapas grandes de irritabilidad en esta regla.', around:d=>`hacia el ${d}`,
    notice:'Puedes notar', helps:'Qué ayuda', new:'Cosas nuevas que puedes ver después', coming:'Dientes que pueden estar saliendo',
    ask:'¿No sabes si es solo una etapa, o algo te preocupa? Habla con tu pediatra.',
    leap:{ label:(n,name)=>`Salto ${n}: ${name}`, short:n=>`Salto ${n}`, tag:(a,b)=>`The Wonder Weeks · semanas ${a} a ${b}, más o menos, desde la fecha prevista de parto`,
      signs:['Llora más, y con más facilidad','Quiere estar en brazos todo el tiempo','Irritable, con cambios de humor rápidos','Duerme peor o hace siestas más cortas','Come menos, o quiere mamar a todas horas'],
      help:['Cárgale y abrázale todo lo que necesite. A un bebé no se le malcría con consuelo','Días sencillos y la misma rutina','Dale ratos tranquilos para practicar lo nuevo','Túrnate con alguien para descansar'],
      pass:'La parte difícil suele pasar en unos días o unas pocas semanas.',
      note:'Los saltos vienen del libro The Wonder Weeks. No forman parte de las guías pediátricas, y un pequeño estudio independiente no encontró ese patrón. Aun así, a muchas familias les sirven como guía aproximada. Puede que tu bebé no siga estas fechas.' },
    spurt:{ label:x=>`Brote de crecimiento, ${x}`, short:'Brote de crecimiento', what:'Los bebés crecen a tirones. Durante uno, tu bebé puede tener más hambre y estar más irritable de lo normal. Los brotes de crecimiento no duelen.',
      signs:['Más hambre de lo normal','Más irritable de lo normal','Cambios en el sueño'],
      help:['Ofrécele tomas extra cuando tenga hambre','Ten paciencia con su humor. Es pasajero'],
      pass:'En los bebés, un brote de crecimiento es corto y puede durar hasta unos tres días. Si la irritabilidad no se calma y dura más de una semana, llama a tu pediatra.' },
    cry:{ label:'Las semanas del llanto', short:'Pico de llanto', what:'Los bebés sanos lloran mucho en las primeras semanas. El llanto suele llegar al máximo hacia las 6 semanas y calmarse a los 3 o 4 meses. Suele ser peor al anochecer, a veces sin motivo claro.',
      signs:['Ratos largos de llanto, sobre todo al anochecer','Cuesta calmarle aunque haya comido y esté limpio','Puede encoger las piernas y expulsar gases'],
      help:['Revisa lo básico: hambre, sueño, pañal, frío o calor','Mécele, camina, haz “shhh” suave o sal a la calle','Si te supera, déjale boca arriba en la cuna y aléjate unos minutos','Nunca sacudas a un bebé. Si puedes, pide a alguien que te releve'],
      pass:'Mejora. Si te preocupa, llama a tu pediatra. Puede haber una causa médica para el llanto.' },
    teeth:{ label:'Dentición', short:'Dentición', what:'Los dientes van saliendo a ratos durante los primeros dos o tres años. Varía mucho de un bebé a otro. La molestia suele ser leve y no debería hacer que tu bebé llore mucho más de lo normal.',
      signs:['Mucha baba','Muerde sus manos y todo lo demás','Encías doloridas o hinchadas','Algo irritable, y puede despertarse de noche'],
      help:['Frótale las encías con un dedo limpio','Ofrécele un mordedor de goma firme, no congelado','Un pañito mojado y frío para morder'],
      avoid:'Evita los geles anestésicos, las pastillas para la dentición y los collares de dentición. Pueden ser peligrosos.',
      not:'La dentición no causa fiebre, diarrea ni rozadura de pañal. Si ves algo de esto, o tu bebé llora mucho más de lo normal, llama a tu pediatra.' },
    sleep:{ signs:['Se despierta más de noche','Siestas más cortas','Tarda más en dormirse'],
      help:['La misma rutina todas las noches','Acuéstale con sueño pero despierto, boca arriba si tiene menos de 1 año','De noche, calma, silencio y poca luz','Mucho juego durante el día'],
      pass:'Suele durar una o dos semanas. Si no pasa, habla con tu pediatra.' },
    sep:{ label:'Ansiedad por separación', short:'Ansiedad por separación', what:'Hacia los 9 meses, tu bebé entiende que sigues existiendo aunque no te vea, y quiere que vuelvas. Suele ser más fuerte entre los 10 y los 18 meses y es señal de un buen apego.',
      signs:['Llora cuando te vas','Se aferra a ti con gente nueva','Puede despertarse de noche buscándote'],
      help:['Despedidas cortas y cariñosas','Practiquen separaciones cortas en casa','Dale tiempo para tomar confianza con gente nueva'],
      pass:'Suele ir pasando en la segunda mitad del segundo año.' },
    skillsT:'Novedades que pueden aparecer', skillsB:'Muchos bebés empiezan con esto por ahora. El rango normal es amplio: antes o después suele estar bien. Si tienes dudas, pregunta a tu pediatra.',
    callT:'Llama a tu pediatra si', call:['Tiene fiebre de 38 °C o más y menos de 3 meses, o fiebre a cualquier edad que te preocupe','Come mal o se salta dos o más tomas seguidas','Moja menos pañales de lo normal','Duerme más de lo normal o cuesta despertarle','Llora mucho más de lo normal y no hay forma de consolarle'], call911:'¿Le cuesta respirar, o tiene los labios o la piel azulados, morados o grises? Busca atención de urgencia enseguida. En Estados Unidos, llama al 911.',
    letter:'Si esta semana estoy de mal humor, no es por ti. Crecer cuesta mucho trabajo.',
    disclaimer:'Esto no es un médico ni un consejo médico. Es información general que sigue las guías públicas de la Academia Americana de Pediatría, los CDC, la OMS y otras organizaciones médicas. Ante cualquier duda sobre tu bebé, habla con tu pediatra.',
  },
};

const UI = {
  en:{
    locale:'en-US', other:'Español', nav:['This week','Ahead','Doctor','For you','Help'],
    hello:['Good morning','Good afternoon','Good evening'],
    age:(m,w)=> m===24&&!w ? '2 years old' : m===0 ? (w===0?'Brand new':`${w} week${w===1?'':'s'} old`) : `${m} month${m===1?'':'s'}${w?` and ${w} week${w===1?'':'s'}`:''} old`,
    weeksOld:n=>n===1?'week old':'weeks old', month:n=>n===12?'1 year':n===24?'2 years':`${n} month${n===1?'':'s'}`,
    until:(d,l)=>`day${d===1?'':'s'} until ${l}`, today:'Today', turned:l=>`${l} old!`, done:'Two whole years!',
    seen:(n,t)=>`You’ve seen ${n} of ${t}`, haveSeen:'Have you seen these?', soFar:'What you’ve seen',
    by:l=>`Most babies do these by ${l}. If yours doesn’t, or has lost a skill, tell your doctor.`,
    how:{mama:'How are you, mama?',papa:'How are you, papa?'}, minute:'Take a minute', dear:{mama:'Dear mama,',papa:'Dear papa,'},
    ready:l=>`Get ready for the ${l} checkup`, visitName:n=>n===12?'1-year':n===24?'2-year':`${n}-month`,
    week:n=>`Week ${n}`, prev:'Previous week', next:'Next week', tryIt:'Try this', back:'This week', corrected:l=>`Corrected age: ${l}`,
    ahead:'What’s ahead', here:'You are here', born:'Born', earlier:'Earlier', later:'Later', upNext:'Coming next', giraffe:'A smiling giraffe whose neck is a ruler of weeks',
    pace:'Every baby has their own pace', paceBody:'Each bar runs from the earliest 1% of healthy babies to the latest 1%, in months.', birth:'Birth', mo:'18 months',
    feverT:'Fever before 3 months', feverB:'If your baby is under 3 months old and has a temperature of 38 °C (100.4 °F) or more, call your child’s doctor right away.',
    earlyT:'Born early?', earlyB:'Add the due date. If your baby came 3 or more weeks early, milestones will count from there. Birthdays stay on the real day.', due:'Due date',
    checkup:l=>`${l} checkup`, around:d=>`Around ${d}. Bring this page so you don’t have to remember everything in the room.`, noVisit:'Ask your doctor when the next checkup is.', nextCheck:'Next checkup',
    questions:'Questions to ask', qph:'Write them here as you think of them', appt:'Appointment date', print:'Print or save as PDF', cal:'Add to my calendar', stays:'Your notes stay on this device.',
    letterNew:'A new letter comes as your baby grows.', share:'Share this letter', copied:'Letter copied', imAge:(m,w)=> w===0?'I’m finally here!' : m<3?`I’m ${w} week${w===1?'':'s'} old!`:`I’m ${m===12?'one year':m===24?'two years':m+' months'} old!`, turn:(l,d)=>`I turn ${l} on ${d}.`, love:'Love, me',
    forYou:'This part is just for you.', sadT:'Sad or worried for more than two weeks?', sadB:'It’s common, and it can be treated. You don’t have to wait for a checkup to say so.',
    help:{mama:['In the US, call or text',' any time. It’s free, in English and Spanish.'],papa:['Dads get postpartum depression too. In the US, call or text','. Leave a message and a trained volunteer will call or text you back.']},
    crisis:['If you might hurt yourself or your baby, call 911 or ',' now.'], abroad:'Outside the US, call your doctor or your local emergency number.', smallT:'One small thing', small:['Ask someone to hold the baby while you eat something warm.','Step outside for five minutes, even in slippers.','Text one friend how you really are.','Let one chore wait until tomorrow.','Drink a full glass of water, slowly.'],
    settings:'Edit details', setupT:'When was your baby born?', setupB:'We’ll build their first two years, week by week.', birthL:'Birth date', whoL:'Letters are for', mama:'Mama', papa:'Papa', earlyL:'Born early? Add the due date (optional)', go:'See this week', cancel:'Go back without changing',
    priv:'No accounts, no tracking. Your baby’s dates stay on this device.', made:'Made by a first-time dad.',
    err:{empty:'Pick a birth date to start.',future:'That date is in the future. Come back when they’re here!',old:'This covers the first 24 months, and that date is further back.',due:'The due date should be within 4 months after the birth date.'},
    linkNote:'', growing:'Growing up',
  },
  es:{
    locale:'es-ES', other:'English', nav:['Hoy','Lo que viene','Pediatra','Para ti','Ayuda'],
    hello:['Buenos días','Buenas tardes','Buenas noches'],
    age:(m,w)=> m===24&&!w ? '2 años' : m===0 ? (w===0?'Recién nacido':`${w} semana${w===1?'':'s'}`) : `${m} ${m===1?'mes':'meses'}${w?` y ${w} semana${w===1?'':'s'}`:''}`,
    weeksOld:n=>n===1?'semana':'semanas', month:n=>n===12?'1 año':n===24?'2 años':`${n} ${n===1?'mes':'meses'}`,
    until:(d,l)=>`día${d===1?'':'s'} para cumplir ${l}`, today:'Hoy', turned:l=>`¡Cumple ${l}!`, done:'¡Dos años enteros!',
    seen:(n,t)=>`Has visto ${n} de ${t}`, haveSeen:'¿Ya has visto esto?', soFar:'Lo que ya has visto',
    by:l=>`La mayoría lo hace a los ${l}. Si no es así, o si perdió algo que ya hacía, díselo a tu pediatra.`,
    how:{mama:'¿Cómo estás, mamá?',papa:'¿Cómo estás, papá?'}, minute:'Tómate un minuto', dear:{mama:'Querida mamá:',papa:'Querido papá:'},
    ready:l=>`Prepara la revisión de los ${l}`, visitName:n=>n===12?'12 meses':n===24?'2 años':n===1?'1 mes':`${n} meses`,
    week:n=>`Semana ${n}`, prev:'Semana anterior', next:'Semana siguiente', tryIt:'Prueba esto', back:'Esta semana', corrected:l=>`Edad corregida: ${l}`,
    ahead:'Lo que viene', here:'Están aquí', born:'Nacimiento', earlier:'Antes', later:'Después', upNext:'Lo siguiente', giraffe:'Una jirafa sonriente cuyo cuello es una regla de semanas',
    pace:'Cada bebé va a su ritmo', paceBody:'Cada barra va del 1% de bebés sanos que lo logra antes al 1% que lo logra después, en meses.', birth:'Nace', mo:'18 meses',
    feverT:'Fiebre antes de los 3 meses', feverB:'Si tu bebé tiene menos de 3 meses y una temperatura de 38 °C o más, llama a su pediatra enseguida.',
    earlyT:'¿Nació antes de tiempo?', earlyB:'Añade la fecha prevista de parto. Si llegó 3 semanas antes o más, los hitos contarán desde ahí. Los cumpleaños siguen en su día real.', due:'Fecha prevista de parto',
    checkup:l=>`Revisión de los ${l}`, around:d=>`Alrededor del ${d}. Lleva esta página para no tener que acordarte de todo en la consulta.`, noVisit:'Pregunta a tu pediatra cuándo toca la próxima revisión.', nextCheck:'Próxima revisión',
    questions:'Preguntas para hacer', qph:'Escríbelas aquí cuando se te ocurran', appt:'Fecha de la cita', print:'Imprimir o guardar en PDF', cal:'Añadir a mi calendario', stays:'Tus notas se quedan en este dispositivo.',
    letterNew:'Llegan cartas nuevas a medida que crece tu bebé.', share:'Compartir esta carta', copied:'Carta copiada', imAge:(m,w)=> w===0?'¡Por fin estoy aquí!' : m<3?`¡Tengo ${w} semana${w===1?'':'s'}!`:`¡Tengo ${m===12?'un año':m===24?'dos años':m+' meses'}!`, turn:(l,d)=>`Cumplo ${l} el ${d}.`, love:'Te quiero, yo',
    forYou:'Esta parte es solo para ti.', sadT:'¿Más de dos semanas de tristeza o preocupación?', sadB:'Es común y tiene tratamiento. No hace falta esperar a una revisión para decirlo.',
    help:{mama:['En Estados Unidos, llama o escribe al',' a cualquier hora. Es gratis, en inglés y español.'],papa:['A los papás también les pasa. En Estados Unidos, llama o escribe al','. Deja un mensaje y una persona voluntaria capacitada te devolverá la llamada o el mensaje.']},
    crisis:['Si crees que podrías hacerte daño o hacérselo a tu bebé, llama ya al 911 o al ','.'], abroad:'Fuera de Estados Unidos, llama a tu médico o al número de emergencias de tu país.', smallT:'Una cosa pequeña', small:['Pide a alguien que cargue al bebé mientras comes algo caliente.','Sal cinco minutos a la calle, aunque sea en pantuflas.','Escríbele a alguien cómo estás de verdad.','Deja una tarea para mañana.','Bebe un vaso de agua entero, despacio.'],
    settings:'Editar datos', setupT:'¿Cuándo nació tu bebé?', setupB:'Prepararemos sus primeros dos años, semana a semana.', birthL:'Fecha de nacimiento', whoL:'Las cartas son para', mama:'Mamá', papa:'Papá', earlyL:'¿Nació antes de tiempo? Añade la fecha prevista (opcional)', go:'Ver esta semana', cancel:'Volver sin cambiar',
    priv:'Sin cuentas ni rastreo. Las fechas de tu bebé se quedan en este dispositivo.', made:'Hecho por un papá primerizo.',
    err:{empty:'Elige una fecha de nacimiento para empezar.',future:'Esa fecha está en el futuro. ¡Vuelve cuando haya nacido!',old:'Esto cubre los primeros 24 meses, y esa fecha es anterior.',due:'La fecha prevista debe estar dentro de los 4 meses siguientes al nacimiento.'},
    linkNote:' (en inglés)', growing:'Cómo crece',
  },
};

/* ============================================================
   The baby's record: milestones with dates, firsts, growth,
   the visit report and backups.
   ============================================================ */
const REC = {
  en:{
    title:n=>n?`${n}’s record`:'Your baby’s record', babyN:i=>`Baby ${i}`, add:'Add a baby', nameL:'Baby’s name (optional)', addT:'Add another baby', editT:'Edit details',
    remove:'Remove this baby', removeSure:'Tap again to remove this baby and their record',
    miles:'Milestones', milesB:'Tap a heart when you’ve seen it. For earlier ages, add the date only if you remember it.', seenOn:'Date seen', whenQ:'When? (optional)', earlier:'Earlier ages', earlierB:'Already saw these? Mark them now, even without a date.', next:'Coming next', nextB:'These are still ahead, so there’s no rush. If you’ve seen one already, tap it.', all:'I’ve seen all of these', tapB:'Seen one of these already? Tap it.', count:(n,t)=>`${n} of ${t}`,
    firsts:'Firsts and notes', firstsB:'First tooth, first word, first steps, or anything you want to remember or ask about.', what:'What happened', whatPh:'First tooth', when:'Date', noteL:'Note (optional)', addBtn:'Add', none:'Nothing here yet.', del:'Remove', delSure:'Tap again to remove',
    growth:'Growth', growthB:'Write down the numbers from each checkup. Your pediatrician can tell you what they mean for your baby.', weight:'Weight', length:'Length', head:'Head', kg:'kg', cm:'cm', lb:'lb', oz:'oz', inch:'in', units:['kg and cm','lb and in'], unitsL:'Units', growthErr:'Add at least one number, and check that it looks right.',
    openReport:'Open the visit report', full:'See the full record',
    safe:'Save your data', safeB:'Everything you tap or type is saved on this device right away. A browser can clear it, so save a backup file now and then. Use the same file to move to a new phone.', savedShare:'Backup done. Keep the file somewhere you can find it.', backup:'Save a backup', restore:'Restore from a backup', saved:'Backup saved. Look in your downloads.', bad:'That file isn’t a Weeks & Leaps backup.', confirm:x=>`This backup holds ${x}. Restoring replaces everything saved on this device.`, babies:n=>n===1?'1 baby':`${n} babies`, doRestore:'Restore', cancel:'Cancel', restored:'Backup restored.',
    report:'Visit report', made:d=>`Prepared ${d}`, born:d=>`Born ${d}`, dueOn:d=>`Due date ${d}`, seenT:'Milestones seen', noDate:'no date', notYet:'Not seen yet', atAge:l=>`By ${l}`, questions:'Questions', docNotes:'Doctor’s notes',
    help:'Help', helpT:'Put it on your phone', helpB:'Add Weeks & Leaps to your home screen and it opens like any other app: full screen, and it works without internet. Your record is also much less likely to be cleared.',
    iosT:'iPhone or iPad', ios:['Open this page in Safari. It doesn’t work from Chrome on an iPhone.','Tap the Share button, the square with an arrow pointing up. If you don’t see it, tap the three dots first.','Scroll down and tap “Add to Home Screen”.','Tap “Add”. The icon appears on your home screen.','If you already used the app in Safari, the new app may start empty. Save a backup in Safari first, then restore it in the app.'],
    iconT:'Still see the old icon?', iconB:'An iPhone keeps the icon from the day you added the app. Your app is up to date even if the icon isn’t. To change it:', icon:['Save a backup first. Removing the app also erases what’s saved in it.','Check that the backup file is in Files.','Remove the app from your home screen.','Add it again with the steps above, then restore your backup.'],
    andT:'Android', and:['Open this page in Chrome.','Tap the three dots at the top right.','Tap “Add to Home screen” or “Install app”.','Tap “Install”. The icon appears with your other apps.'],
    pcT:'Computer', pc:['Open this page in Chrome or Edge.','Click the install icon at the right of the address bar, or open the menu and choose “Install Weeks & Leaps”.'],
    parentNote:'Written by a parent with Weeks & Leaps. These are a parent’s notes, not a medical assessment. Milestone lists are from the CDC.', share:'Share the report', copied:'Report copied', nothing:'No milestones ticked yet.', back:'Record',
  },
  es:{
    title:n=>n?`Registro de ${n}`:'Registro de tu bebé', babyN:i=>`Bebé ${i}`, add:'Añadir un bebé', nameL:'Nombre del bebé (opcional)', addT:'Añadir otro bebé', editT:'Editar datos',
    remove:'Quitar este bebé', removeSure:'Toca otra vez para quitar a este bebé y su registro',
    miles:'Hitos', milesB:'Toca un corazón cuando lo hayas visto. En edades anteriores, pon la fecha solo si la recuerdas.', seenOn:'Fecha en que lo viste', whenQ:'¿Cuándo? (opcional)', earlier:'Edades anteriores', earlierB:'¿Ya viste estos? Márcalos ahora, aunque no recuerdes la fecha.', next:'Lo que sigue', nextB:'Todavía faltan, así que no hay prisa. Si ya viste alguno, tócalo.', all:'Ya los he visto todos', tapB:'¿Ya viste alguno? Tócalo.', count:(n,t)=>`${n} de ${t}`,
    firsts:'Primeras veces y notas', firstsB:'El primer diente, la primera palabra, los primeros pasos, o lo que quieras recordar o preguntar.', what:'Qué pasó', whatPh:'Primer diente', when:'Fecha', noteL:'Nota (opcional)', addBtn:'Añadir', none:'Aún no hay nada.', del:'Quitar', delSure:'Toca otra vez para quitar',
    growth:'Crecimiento', growthB:'Apunta los números de cada revisión. Tu pediatra te dirá qué significan para tu bebé.', weight:'Peso', length:'Talla', head:'Cabeza', kg:'kg', cm:'cm', lb:'lb', oz:'oz', inch:'in', units:['kg y cm','lb e in'], unitsL:'Unidades', growthErr:'Añade al menos un número y revisa que esté bien.',
    openReport:'Abrir el informe para la visita', full:'Ver el registro completo',
    safe:'Guarda tus datos', safeB:'Todo lo que tocas o escribes se guarda al momento en este dispositivo. El navegador puede borrarlo, así que guarda una copia de vez en cuando. Usa ese mismo archivo para pasar a otro teléfono.', savedShare:'Copia lista. Guárdala donde puedas encontrarla.', backup:'Guardar una copia', restore:'Recuperar una copia', saved:'Copia guardada. Búscala en tus descargas.', bad:'Ese archivo no es una copia de Weeks & Leaps.', confirm:x=>`Esta copia tiene ${x}. Al recuperarla se reemplaza todo lo guardado en este dispositivo.`, babies:n=>n===1?'1 bebé':`${n} bebés`, doRestore:'Recuperar', cancel:'Cancelar', restored:'Copia recuperada.',
    report:'Informe para la visita', made:d=>`Preparado el ${d}`, born:d=>`Nació el ${d}`, dueOn:d=>`Fecha prevista de parto: ${d}`, seenT:'Hitos vistos', noDate:'sin fecha', notYet:'Aún no vistos', atAge:l=>`A los ${l}`, questions:'Preguntas', docNotes:'Notas del pediatra',
    help:'Ayuda', helpT:'Ponla en tu teléfono', helpB:'Añade Weeks & Leaps a tu pantalla de inicio y se abrirá como cualquier otra app: a pantalla completa y sin internet. Además, es mucho menos probable que se borre tu registro.',
    iosT:'iPhone o iPad', ios:['Abre esta página en Safari. Desde Chrome no funciona en un iPhone.','Toca el botón Compartir, el cuadrado con una flecha hacia arriba. Si no lo ves, toca antes los tres puntos.','Baja y toca “Añadir a pantalla de inicio”.','Toca “Añadir”. El icono aparece en tu pantalla de inicio.','Si ya usabas la app en Safari, la nueva puede empezar vacía. Guarda antes una copia en Safari y recupérala en la app.'],
    iconT:'¿Sigues viendo el icono antiguo?', iconB:'El iPhone conserva el icono del día en que añadiste la app. Tu app está al día aunque el icono no lo esté. Para cambiarlo:', icon:['Guarda antes una copia. Al quitar la app también se borra lo que tiene guardado.','Comprueba que el archivo de la copia está en Archivos.','Quita la app de tu pantalla de inicio.','Añádela otra vez con los pasos de arriba y recupera tu copia.'],
    andT:'Android', and:['Abre esta página en Chrome.','Toca los tres puntos de arriba a la derecha.','Toca “Añadir a pantalla de inicio” o “Instalar aplicación”.','Toca “Instalar”. El icono aparece con tus otras apps.'],
    pcT:'Computadora', pc:['Abre esta página en Chrome o Edge.','Haz clic en el icono de instalar, a la derecha de la barra de direcciones, o abre el menú y elige “Instalar Weeks & Leaps”.'],
    parentNote:'Escrito por una madre o un padre con Weeks & Leaps. Son notas de la familia, no una evaluación médica. Las listas de hitos son de los CDC.', share:'Compartir el informe', copied:'Informe copiado', nothing:'Aún no has marcado hitos.', back:'Registro',
  },
};
