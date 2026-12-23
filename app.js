{
// ---- Edit here: campaign settings ----
const CONFIG = {
  raised: 0,            // € collected so far
  donateUrl: 'https://www.fem.es/es/campana/fem/reto/fem-42-marato-barcelona/',  // FEM donation page; also encoded in donate-qr.svg
  donateUrlCa: 'https://www.fem.es/campanya/fem/repte/fem-42-marato-barcelona/',     // same page in Catalan
  linkedin: null,       // https://www.linkedin.com/in/...
  photo: 'philip.webp',          // portrait on Who am I
  avatar: 'philip-avatar.webp',  // round photo on the home page
  // Legal notice (Impressum) and privacy policy
  // street/city optional: leave empty to show only name and e-mail
  owner: { name: 'Philip Mader', street: '', city: '', country: ['Germany','Deutschland','Alemania'] },
  email: 'info@runsforpurpose.org'  // contact e-mail for the legal notice
};
const RACE = new Date('2027-03-14T08:30:00+01:00');
const PLAN_START = new Date(2026, 10, 30); // Monday of training week 1
const LANGS = ['en', 'de', 'es'];

// ---- Static text: German and Spanish (English lives in the HTML) ----
const D = {
 "n.home":["Start","Inicio"],
 "n.blog":["Blog","Blog"],
 "n.ai":["Wie KI mir hilft","Cómo me ayuda la IA"],
 "n.about":["Wer bin ich","Quién soy"],
 "n.don":["Spenden","Donar"],
 "h.sub":["Am 14. März 2027 laufe ich den Barcelona-Marathon, und ich habe beschlossen, aus diesen 42,195 km mehr zu machen: einen Spendenlauf für die Multiple-Sklerose-Forschung. Ein Läufer, 15 Wochen Training und ein bisschen Hilfe von KI auf dem Weg.","El 14 de marzo de 2027 corro la Maratón de Barcelona, y he decidido que esos 42,195 km sumen algo más: una carrera solidaria por la investigación de la esclerosis múltiple. Un corredor, 15 semanas de entrenamiento y un poco de ayuda de la IA por el camino."],
 "h.c1":["Lauf unterstützen","Apoya la carrera"],
 "h.c2":["Zum Blog","Leer el blog"],
 "cd.d":["Tage","días"],
 "cd.h":["Stunden","horas"],
 "cd.m":["Minuten","minutos"],
 "cd.tr":["Trainingsweg","Camino de entreno"],
 "cd.fu":["Finanziert für die MS-Forschung","Financiado para investigar la EM"],
 "cd.r":["Zurich Marató Barcelona · Sonntag, 14. März 2027 · Start 8:30 Uhr","Zurich Marató Barcelona · domingo, 14 de marzo de 2027 · salida a las 8:30"],
 "hi.h":["Hi, ich bin Philip","Hola, soy Philip"],
 "n.ms":["Über MS","Sobre la EM"],
 "hi.p":["Ich bin der Mensch hinter Runs for Purpose: Berater von Beruf, Läufer aus Leidenschaft und in mehr als einem Land zu Hause. Ich mag Ziele, die sich anfangs ein bisschen zu groß anfühlen, und gehe sie dann Schritt für Schritt an, Kilometer für Kilometer. Ein paar Dinge über mich:","Soy la persona detrás de Runs for Purpose: consultor de profesión, corredor por pasión y en casa en más de un país. Me gustan las metas que al principio parecen un poco demasiado grandes, y luego las afronto paso a paso, kilómetro a kilómetro. Algunas cosas sobre mí:"],
 "hf1.h":["Bei der Arbeit","En el trabajo"],
 "hf1.p":["Strategieberater für Data- und KI-Transformation. Ich helfe Organisationen, KI wirklich einzusetzen, und daher kommt die Idee, dieses Projekt KI-nativ aufzuziehen.","Consultor de estrategia en transformación de datos e IA. Ayudo a organizaciones a poner la IA a trabajar, y de ahí nace la idea de montar este proyecto de forma AI-native."],
 "hf2.h":["Auf der Strecke","En la carretera"],
 "hf2.p":["Seit zwei Jahren setze ich mir Läufe als persönliche strategische Ziele. Lange Läufe haben mich Geduld gelehrt, und dass Wachstum außerhalb der Komfortzone beginnt.","Desde hace dos años me pongo carreras como metas estratégicas personales. Las tiradas largas me han enseñado paciencia, y que el crecimiento empieza fuera de la zona de confort."],
 "hf3.h":["Im Leben","En la vida"],
 "hf3.p":["Zwischen Deutschland, Spanien und Portugal: der Master in Lissabon, meine Familie und mein Berufsleben in Deutschland, meine Partnerin und ihre Familie in Spanien. In Barcelona kommt alles zusammen.","Entre Alemania, España y Portugal: el máster en Lisboa, mi familia y mi vida laboral en Alemania, mi pareja y su familia en España. En Barcelona todo se junta."],
 "ms.more":["Mehr über MS und die FEM","Más sobre la EM y la FEM"],
 "mp.h":["Multiple Sklerose, erklärt","La esclerosis múltiple, explicada"],
 "mp.p":["MS ist die häufigste Ursache für nicht unfallbedingte Behinderungen bei jungen Erwachsenen und bis heute nicht vollständig verstanden. Hier steht, was sie ist, was wir bisher wissen und warum ich für die Forschung laufe.","La EM es la primera causa de discapacidad no traumática en personas jóvenes y todavía no se comprende del todo. Aquí cuento qué es, qué sabemos hasta ahora y por qué corro por la investigación."],
 "nv.my":["Myelin","Mielina"],
 "nv.dm":["Geschädigtes Myelin","Mielina dañada"],
 "nv.sg":["Signal","Señal"],
 "nv.nf":["Nervenfaser","Fibra nerviosa"],
 "wh.h":["Was im Körper passiert","Qué ocurre en el cuerpo"],
 "wh.p":["Unsere Nerven sind von Myelin umhüllt, einer Schutzschicht, durch die Signale schnell weitergeleitet werden. Bei MS greift das Immunsystem diese Schicht in Gehirn und Rückenmark fälschlicherweise an. Wo sie beschädigt ist, werden Signale langsamer oder gehen unterwegs verloren, und daraus entstehen die Symptome.","Nuestros nervios están recubiertos de mielina, una capa protectora que permite que las señales viajen rápido. En la EM, el sistema inmunitario ataca por error esta capa en el cerebro y la médula espinal. Donde se daña, las señales se ralentizan o se pierden por el camino, y de ahí vienen los síntomas."],
 "co.h":["Wie MS verläuft","Cómo evoluciona la EM"],
 "co.p":["Bei der Diagnose haben die meisten Menschen eine schubförmig-remittierende MS: Phasen mit neuen oder stärkeren Symptomen, sogenannten Schüben, danach Erholung. Bei anderen verläuft die Krankheit von Anfang an fortschreitend, und die Symptome nehmen langsam zu.","En el diagnóstico, la mayoría tiene EM remitente-recurrente: fases con síntomas nuevos o más intensos, llamadas brotes, seguidas de recuperación. Otras personas tienen desde el principio una forma progresiva, en la que los síntomas aumentan poco a poco."],
 "co.1":["Schubförmig-remittierend","Remitente-recurrente"],
 "co.2":["Von Beginn an fortschreitend","Progresiva desde el inicio"],
 "co.3":["Verlauf bei Diagnose unklar","Evolución incierta al diagnóstico"],
 "co.s":["Anteil der Menschen bei der ersten Diagnose. Quelle: Atlas of MS, 2020.","Proporción de personas en el primer diagnóstico. Fuente: Atlas of MS, 2020."],
 "tf.h":["Tausend Gesichter","Mil caras"],
 "tf.p":["Keine zwei Menschen mit MS haben dieselbe Krankheit. Welche Symptome auftreten, hängt davon ab, wo die Schäden liegen, und sie können sich mit der Zeit verändern. Viele sind unsichtbar: Jemand kann völlig gesund aussehen und trotzdem erschöpft sein, Schmerzen haben oder schlecht sehen. Menschen mit MS können bis zu 14 Symptome gleichzeitig haben; Fatigue, Empfindungsstörungen, Schlafprobleme, Stimmungsschwankungen und Schmerzen gehören zu den häufigsten.","No hay dos personas con EM que tengan la misma enfermedad. Los síntomas dependen de dónde esté el daño y pueden cambiar con el tiempo. Muchos son invisibles: alguien puede parecer perfectamente bien y estar agotado, tener dolor o ver mal. Las personas con EM pueden tener hasta 14 síntomas a la vez; la fatiga, los problemas sensoriales, los trastornos del sueño, los cambios de humor y el dolor están entre los más comunes."],
 "ca.h":["Warum? Das weiß niemand genau","¿Por qué? Nadie lo sabe con certeza"],
 "ca.p":["Die Ursache von MS ist bis heute unbekannt. Forschende gehen von einem Zusammenspiel aus Genen, Umwelt und Lebensstil aus, das bei manchen Menschen zusammenkommt.","La causa de la EM sigue siendo desconocida. Los investigadores creen que es una combinación de genes, entorno y estilo de vida que coincide en algunas personas."],
 "c1.h":["Gene","Genes"],
 "c1.p":["MS wird nicht direkt vererbt, aber über 100 Genvarianten sind mit einem höheren Risiko verbunden.","La EM no se hereda directamente, pero más de 100 variantes genéticas se asocian a un mayor riesgo."],
 "c2.h":["Epstein-Barr-Virus","Virus de Epstein-Barr"],
 "c2.p":["Ein sehr verbreitetes Virus. Eine große Studie in Science fand 2022, dass das MS-Risiko nach einer Infektion um das 32-Fache stieg.","Un virus muy común. Un gran estudio publicado en Science en 2022 halló que el riesgo de EM se multiplicaba por 32 tras la infección."],
 "c3.h":["Vitamin D und Sonnenlicht","Vitamina D y luz solar"],
 "c3.p":["MS ist weiter weg vom Äquator häufiger, und wenig Vitamin D in jungen Jahren könnte das Risiko erhöhen.","La EM es más frecuente lejos del ecuador, y tener poca vitamina D de joven podría aumentar el riesgo."],
 "c4.h":["Rauchen","Tabaco"],
 "c4.p":["Rauchen erhöht das Risiko, an MS zu erkranken.","Fumar aumenta el riesgo de desarrollar EM."],
 "re.h":["Was die Forschung schon verändert hat","Lo que la investigación ya ha cambiado"],
 "re.p":["Vor dreißig Jahren gab es keine Therapie, die den Verlauf von MS verändert hat. Heute gibt es viele. Das ist es, was Forschung bewirkt.","Hace treinta años no había ningún tratamiento que cambiara el curso de la EM. Hoy hay muchos. Eso es lo que consigue la investigación."],
 "t1.d":["1990er","Años 90"],
 "t1.p":["Die erste verlaufsmodifizierende Therapie, Interferon beta, wird zugelassen.","Se aprueba la primera terapia modificadora de la enfermedad, el interferón beta."],
 "t2.p":["Eine Studie mit mehr als 10 Millionen jungen Erwachsenen deutet auf das Epstein-Barr-Virus als wahrscheinlich wichtigste Ursache hin.","Un estudio con más de 10 millones de adultos jóvenes señala al virus de Epstein-Barr como probable causa principal."],
 "t3.d":["Heute","Hoy"],
 "t3.p":["Mehr als 18 Therapien sind für schubförmige MS zugelassen, und es gibt eine erste für primär progrediente MS.","Hay más de 18 terapias aprobadas para la EM recurrente y una primera para la EM primaria progresiva."],
 "t4.d":["Als Nächstes","Lo próximo"],
 "t4.p":["Noch keine Heilung. Die nächsten Durchbrüche, etwa den Verlauf dauerhaft zu stoppen, brauchen Forschung, und Forschung braucht Geld.","Todavía no hay cura. Los próximos avances, como frenar la progresión para siempre, necesitan investigación, y la investigación necesita fondos."],
 "fem.h":["Warum ich für die FEM laufe","Por qué corro por la FEM"],
 "fem.p":["Die Fundació Esclerosi Múltiple (FEM) wurde 1989 in Barcelona als gemeinnützige Stiftung gegründet, um das Leben von Menschen mit MS und ihren Familien zu verbessern und die Forschung voranzubringen. Sie ist Pionierin der Neurorehabilitation in Spanien und arbeitet seit über 35 Jahren mit MS.","La Fundació Esclerosi Múltiple (FEM) nació en Barcelona en 1989 como entidad sin ánimo de lucro, para mejorar la vida de las personas con EM y sus familias e impulsar la investigación. Es pionera en neurorrehabilitación en España y lleva más de 35 años trabajando con la EM."],
 "fg1.h":["Versorgung","Atención"],
 "fg1.p":["Neurorehabilitation, psychologische und soziale Unterstützung und Hilfe bei der Arbeitssuche.","Neurorrehabilitación, apoyo psicológico y social, y ayuda para encontrar trabajo."],
 "fg2.h":["Forschung","Investigación"],
 "fg2.p":["Die FEM hat das Cemcat mitgegründet, das MS-Zentrum Kataloniens am Vall d'Hebron, und ist mit der Fundació Cemcat verbunden, die dessen Forschung finanziert.","La FEM cofundó el Cemcat, el Centro de Esclerosis Múltiple de Cataluña en Vall d'Hebron, y está vinculada a la Fundació Cemcat, que financia su investigación."],
 "fg3.h":["Vertrauen","Confianza"],
 "fg3.p":["Von der Fundación Lealtad für Transparenz und gute Praxis akkreditiert.","Acreditada por la Fundación Lealtad por cumplir sus principios de transparencia y buenas prácticas."],
 "fg4.h":["Gemeinschaft","Comunidad"],
 "fg4.p":["Jedes Jahr organisiert sie „Mou-te per l'esclerosi múltiple“, den Lauf, mit dem meine Kampagne am 20. Dezember startet.","Cada año organiza el «Mou-te per l'esclerosi múltiple», la carrera con la que empieza mi campaña el 20 de diciembre."],
 "mi.h":["Mein Lauf, ihre Arbeit","Mi carrera, su trabajo"],
 "mi.p":["Die FEM und ich machen diese Kampagne gemeinsam. Mein Ziel sind 2.110 €, 50 € für jeden Kilometer des Marathons, für die MS-Forschung. Jede Spende geht direkt an die FEM, ich selbst komme mit dem Geld nie in Berührung.","La FEM y yo hacemos esta campaña juntos. Mi objetivo son 2.110 €, 50 € por cada kilómetro de la maratón, para la investigación de la EM. Cada donación va directamente a la FEM; yo nunca toco el dinero."],
 "mi.b":["Warum ich das mache: zum ersten Beitrag →","Por qué lo hago: lee la primera entrada →"],
 "mp.src":["Quellen: Atlas of MS, 3. Ausgabe (MSIF, 2020); Sociedad Española de Neurología; Esclerosis Múltiple España; MS Society UK; Bjornevik et al., Science (2022); Fundació Esclerosi Múltiple; Fundación Lealtad. Diese Seite dient der Aufklärung und ersetzt keinen ärztlichen Rat.","Fuentes: Atlas of MS, 3.ª edición (MSIF, 2020); Sociedad Española de Neurología; Esclerosis Múltiple España; MS Society UK; Bjornevik et al., Science (2022); Fundació Esclerosi Múltiple; Fundación Lealtad. Esta página sirve para informar y no sustituye el consejo médico."],
 "hi.k":["Lauf mit: Spende, teile oder begleite mich einfach auf dem Weg.","Corre conmigo: dona, compártelo o simplemente acompáñame en el camino."],
 "hi.m":["Meine Geschichte und warum ich laufe →","Mi historia y por qué corro →"],
 "bib.c":["50 € pro km · 2.110 € für die MS-Forschung","50 € por km · 2.110 € para investigar la EM"],
 "f.p":["Jeder Kilometer ist 50 € wert, und jeder Betrag zählt, schon ab 1 €. Alle Spenden gehen direkt an die Fundació Esclerosi Múltiple (FEM) in Barcelona.","Cada kilómetro vale 50 €, y cualquier cantidad cuenta, desde 1 €. Todas las donaciones van directamente a la Fundació Esclerosi Múltiple (FEM) de Barcelona."],
 "s.0":["Start","Salida"],
 "s.h":["Halbzeit","Media"],
 "s.f":["Ziel","Meta"],
 "w.h":["Ein Ziel, drei Wege hinein","Una meta, tres caminos"],
 "w.p":["Der Marathon ist die Ziellinie. Die Geschichte ist der Weg dorthin: mit einem Purpose, mit einem Plan und mit ein bisschen Hilfe von KI.","La maratón es la meta. La historia es el camino hasta ella: con un propósito, con un plan y con un poco de ayuda de la IA."],
 "w1.h":["Der Blog","El blog"],
 "w1.p":["Geschichten vom Weg nach Barcelona: Training, Purpose, MS und was ich unterwegs lerne.","Historias del camino a Barcelona: entrenamiento, propósito, EM y lo que aprendo por el camino."],
 "w1.m":["Zum Blog →","Leer el blog →"],
 "w2.p":["Die Hilfe im Hintergrund: wie KI es möglich gemacht hat, diese Kampagne neben Job und Training umzusetzen.","La ayuda en segundo plano: cómo la IA hizo posible sacar adelante esta campaña junto al trabajo y el entrenamiento."],
 "w2.m":["So hilft sie mir →","Así me ayuda →"],
 "w3.p":["Data- und KI-Berater, Läufer zwischen Deutschland, Spanien und Portugal, und jemand, der seine Komfortzone mit Absicht verlässt.","Consultor de datos e IA, corredor entre Alemania, España y Portugal, y alguien que sale de su zona de confort a propósito."],
 "w3.m":["Lern mich kennen →","Conóceme →"],
 "l.h":["Neu im Blog","Lo último del blog"],
 "l.a":["Alle Beiträge →","Todas las entradas →"],
 "ms.h":["Die Krankheit mit den 1000 Gesichtern","La enfermedad de las mil caras"],
 "ms.p1":["Multiple Sklerose ist eine chronische Erkrankung, bei der das Immunsystem Gehirn und Rückenmark angreift. Sie zeigt sich bei jedem Menschen anders, und viele Symptome sind unsichtbar. Ihre Ursache ist bis heute nicht vollständig geklärt, und ihre Folgen reichen von mild bis lebensverändernd. MS ist Teil der Geschichte meiner Familie, und sie verdient viel mehr Aufmerksamkeit, als sie bekommt.","La esclerosis múltiple es una enfermedad crónica en la que el sistema inmunitario ataca el cerebro y la médula espinal. Se manifiesta de forma distinta en cada persona y muchos de sus síntomas son invisibles. Su causa aún no se conoce del todo y sus efectos van de leves a cambiar una vida. La EM forma parte de la historia de mi familia y merece mucha más atención de la que recibe."],
 "f1.n":["2,8 Mio.","2,8 M"],
 "f1.t":["Menschen leben weltweit mit MS","personas viven con EM en el mundo"],
 "f2.t":["Durchschnittsalter bei der Diagnose","edad media al diagnóstico"],
 "f3.n":["2×","2:1"],
 "f3.t":["so viele Frauen wie Männer sind betroffen","mujeres por cada hombre con EM"],
 "f4.n":["55.000+","55.000+"],
 "f4.t":["Menschen mit MS in Spanien","personas con EM en España"],
 "ms.src":["Quellen: MS International Federation, Atlas of MS, 3. Ausgabe (2020); Sociedad Española de Neurología; Esclerosis Múltiple España.","Fuentes: MS International Federation, Atlas of MS, 3.ª edición (2020); Sociedad Española de Neurología; Esclerosis Múltiple España."],
 "sym.n":["Tippe auf ein Symptom. Jeder Punkt ist ein anderer Mensch, und keine zwei leuchten gleich auf. Zur Veranschaulichung, keine echten Daten.","Toca un síntoma. Cada punto es una persona distinta y no hay dos que se iluminen igual. Ilustrativo, no son datos reales."],
 "c.h":["Jeder Kilometer zählt","Cada kilómetro cuenta"],
 "c.p":["Spende, teile den Link oder begleite mich auf dem Weg.","Dona, comparte el enlace o sigue el camino."],
 "qr.m":["Mit dem Handy scannen oder antippen: Du landest direkt auf der Spendenseite.", "Escanea con el móvil o pulsa aquí para ir directamente a la página de donaciones."],
 "b.h":["Der Blog","El blog"],
 "b.p":["Fünfzehn Wochen, ein Marathon, ein Purpose. Geschichten, Zahlen und Erkenntnisse vom Weg nach Barcelona, geschrieben, während sie passieren.","Quince semanas, una maratón, un propósito. Historias, cifras y lecciones del camino a Barcelona, escritas mientras suceden."],
 "a.p1":["Bei Runs for Purpose geht es um die MS-Forschung und um die Menschen, die mit MS leben. KI ist nicht die Geschichte. Sie ist die Hilfe im Hintergrund, die es möglich macht, dass eine Person neben Vollzeitjob und fünfzehn Wochen Training eine ganze Spendenkampagne stemmt.","Runs for Purpose trata de la investigación de la EM y de las personas que viven con ella. La IA no es la historia. Es la ayuda en segundo plano que hace posible que una sola persona saque adelante toda una campaña solidaria junto a un trabajo a tiempo completo y quince semanas de entrenamiento."],
 "a.p2":["Ich bringe das Warum, die Menschen und die Kilometer. KI nimmt die Reibung aus allem drumherum.","Yo pongo el porqué, las personas y los kilómetros. La IA quita fricción a todo lo demás."],
 "r.a":["KI","IA"],
 "who.me":["Ich","Yo"],
 "gd.h":["KI als Enabler für das Gute","La IA como impulso para hacer el bien"],
 "gd.p1":["Wohltätigen und sozialen Projekten fehlt selten das Herz. Es fehlen Zeit, Hände und Budget. Genau da kann KI helfen.","A los proyectos solidarios y sociales rara vez les falta corazón. Les faltan tiempo, manos y presupuesto. Ahí es donde la IA puede ayudar."],
 "gd.p2":["Vor der ersten E-Mail habe ich mein Warum, meine Ziele und meine roten Linien aufgeschrieben. Alles andere ist darauf aufgebaut, mit KI an meiner Seite:","Antes del primer correo, escribí mi porqué, mis objetivos y mis líneas rojas. Todo lo demás se construyó sobre esa base, con la IA a mi lado:"],
 "gd.k":["Wenn es für einen Läufer funktioniert, kann es auch für einen kleinen Verein, ein Schulprojekt oder eine Initiative in der Nachbarschaft funktionieren.","Si funciona para un corredor, también puede funcionar para una pequeña ONG, un proyecto escolar o una iniciativa de barrio."],
 "gd.rh":["Wie ich KI verantwortungsvoll einsetze","Cómo la uso de forma responsable"],
 "gr1.h":["Ich entscheide","Decido yo"],
 "gr1.p":["Die KI schlägt vor, ich wähle aus. Nichts geht raus, ohne dass ich es geprüft habe.","La IA propone y yo elijo. Nada sale sin mi revisión."],
 "gr2.h":["Fakten mit Quellen","Datos con fuentes"],
 "gr2.p":["Jede Zahl zu MS ist mit einer genannten Quelle abgeglichen.","Cada cifra sobre la EM está contrastada con una fuente citada."],
 "gr3.h":["Offen mit KI","Transparencia con la IA"],
 "gr3.p":["Ich sage offen, wo KI geholfen hat, so wie auf dieser Seite.","Digo abiertamente dónde ha ayudado la IA, como en esta página."],
 "gr4.h":["Persönliches bleibt persönlich","Lo personal, personal"],
 "gr4.p":["Die Geschichte meiner Familie erzähle ich auf meine Art, mit nur dem, was ich teilen möchte.","La historia de mi familia la cuento a mi manera, solo con lo que quiero compartir."],
 "gs.h":["KI für dein eigenes soziales Projekt? So würde ich anfangen","¿IA para tu propio proyecto social? Así empezaría yo"],
 "gs1.h":["Beim Anliegen anfangen, nicht beim Tool","Empieza por la causa, no por la herramienta"],
 "gs1.p":["Das Warum trägt dich durch die harten Wochen, und es zeigt der KI, worauf es wirklich ankommt.","El porqué te sostiene en las semanas duras, y le dice a la IA lo que de verdad importa."],
 "gs2.h":["Schreib den Kontext einmal auf","Escribe el contexto una sola vez"],
 "gs2.p":["Dein Ziel, deine roten Linien, dein Ton. Jeder weitere Schritt baut darauf auf.","Tu meta, tus límites, tu tono. Cada paso posterior se apoya en ello."],
 "gs3.h":["Lass die KI recherchieren und entwerfen, dann entscheide","Deja que la IA investigue y proponga, y luego decide"],
 "gs3.p":["Nutze sie, um breiter und schneller zu denken, nicht weniger.","Úsala para llegar más lejos y más rápido, no para pensar menos."],
 "gs4.h":["Das Menschliche bleibt menschlich","Lo humano, que siga siendo humano"],
 "gs4.p":["Gespräche, Danke-Nachrichten und deine persönliche Geschichte machst du selbst. Darauf reagieren Menschen.","Las conversaciones, los agradecimientos y tu historia personal son tuyos. Eso es lo que conecta con la gente."],
 "gs.m":["Begleite die ganze Reise im Blog →","Sigue todo el camino en el blog →"],
 "lab.h":["Marathon Lab: meine eigene Trainings-App","Marathon Lab: mi propia app de entrenamiento"],
 "lab.p":["Angefangen habe ich mit einem 15-Wochen-Marathonplan von Laufcoach <a href=\"https://benparkes.com\" target=\"_blank\" rel=\"noopener\">Ben Parkes</a>. Darum herum habe ich meine eigene App gebaut, die über athletedata und den Claude Connector (MCP) mit meiner Garmin verbunden ist. Plan, Live-Daten und Coaching an einem Ort.","Empecé con un plan de maratón de 15 semanas del entrenador <a href=\"https://benparkes.com\" target=\"_blank\" rel=\"noopener\">Ben Parkes</a>. Después construí mi propia app a su alrededor, conectada a mi Garmin a través de athletedata y el conector de Claude (MCP). Plan, datos en vivo y coaching en un solo lugar."],
 "n1.s":["Der Plan","El plan"],
 "n1.p":["Ein gekaufter 15-Wochen-Marathonplan, jede Einheit in der App hinterlegt.","Un plan de maratón de 15 semanas, con cada sesión guardada en la app."],
 "n2.s":["Die Daten","Los datos"],
 "n2.p":["Läufe, Herzfrequenz und Pace von meiner Uhr, nahezu in Echtzeit.","Carreras, pulso y ritmo desde mi reloj, casi en tiempo real."],
 "n3.s":["Die Brücke","El puente"],
 "n3.p":["Verbindet die Uhrdaten mit Claude und der App.","Conecta los datos del reloj con Claude y la app."],
 "n4.s":["Die Zentrale","El centro"],
 "n4.p":["Soll gegen Ist, Dashboards und ein KI-Coach.","Plan frente a realidad, paneles y un coach de IA."],
 "n5.s":["Zurück am Handgelenk","De vuelta a la muñeca"],
 "n5.h":["Die Uhr","El reloj"],
 "n5.p":["Die Einheit des Tages landet auf der Uhr, die mich hindurchführt.","La sesión de cada día llega al reloj, que me guía durante ella."],
 "fe1.h":["Soll gegen Ist","Plan frente a realidad"],
 "fe1.p":["Jeder Lauf wird mit der geplanten Einheit verglichen, Tag für Tag.","Cada carrera comparada con la sesión prevista, día a día."],
 "fe2.h":["Zonen am Handgelenk","Zonas en la muñeca"],
 "fe2.p":["Pace-Zonen für Intervalle und Longruns, damit die Uhr mir sagt, wann ich bremsen oder Gas geben soll.","Zonas de ritmo para series y tiradas largas, para que el reloj me diga cuándo frenar o apretar."],
 "fe3.h":["Schneller bei gleichem Puls?","¿Más rápido con el mismo pulso?"],
 "fe3.p":["Analysen und Dashboards, die zeigen, ob meine Form wirklich besser wird.","Análisis y paneles que muestran si mi forma mejora de verdad."],
 "fe4.h":["Ein KI-Coach","Un coach de IA"],
 "fe4.p":["Liest meine letzten Einheiten und Trainingswochen, analysiert sie und schlägt vor, was ich verbessern kann.","Lee mis últimas sesiones y semanas, las analiza y me sugiere qué mejorar."],
 "fe5.h":["15 Wochen auf einen Blick","15 semanas de un vistazo"],
 "fe5.p":["Der ganze Plan in der App, von den Grundlagen bis zum Tapering.","Todo el plan en la app, desde la base hasta la puesta a punto."],
 "fe6.h":["Gebaut, nicht gekauft","Construida, no comprada"],
 "fe6.p":["Gemeinsam mit KI entworfen und programmiert. Die ganze Geschichte kommt als Blogbeitrag.","Diseñada y programada junto con la IA. La historia completa llegará en el blog."],
 "tri.h":["Drei Länder, eine Ziellinie","Tres países, una meta"],
 "pl.pt":["Portugal","Portugal"],
 "pl.ptp":["In Lissabon habe ich meinen Master gemacht.","En Lisboa hice mi máster."],
 "pl.de":["Deutschland","Alemania"],
 "pl.dep":["Hier lebt meine Familie, und hier habe ich den Großteil meines Berufslebens verbracht.","Donde vive mi familia y donde he pasado la mayor parte de mi vida laboral."],
 "pl.es":["Spanien","España"],
 "pl.esp":["Meine Partnerin ist Spanierin. Wir sind seit über fünf Jahren zusammen, und ihre Familie in Spanien ist längst auch Teil meines Lebens.","Mi pareja es española. Llevamos juntos más de cinco años, y su familia en España también forma parte de mi vida."],
 "pl.li":["Lissabon","Lisboa"],
 "tri.p":["Deshalb musste mein erster Marathon Barcelona sein. Die Stadt ist wunderschön, sie ist persönlich, und ich fühle mich dort einfach zu Hause.","Por eso mi primera maratón tenía que ser Barcelona. La ciudad es preciosa, es algo personal y allí me siento como en casa."],
 "tri.k":["Ich kann es kaum erwarten, mich von den Zuschauern an der Strecke bis ins Ziel anfeuern zu lassen.","Tengo muchísimas ganas de que el público de Barcelona me anime hasta la meta."],
 "me.b":["Am 14. März 2027 laufe ich in Barcelona meinen ersten Marathon. Und drumherum baue ich Runs for Purpose auf: meinen Spendenlauf für die MS-Forschung und für die Menschen, die mit MS leben.","El 14 de marzo de 2027 corro mi primera maratón en Barcelona. Y alrededor de ella estoy creando Runs for Purpose: mi carrera solidaria por la investigación de la EM y por las personas que viven con ella."],
 "me.p1":["Seit zwei Jahren setze ich mir Läufe als persönliche Ziele. Wenn sich etwas bequem anfühlt, suche ich den nächsten Schritt, und der Marathon war genau das. Auf den langen Läufen wurde mir dann klar: Diese Kilometer sollen für mehr da sein als nur für mich.","Desde hace dos años me pongo carreras como metas personales. Cuando algo se vuelve cómodo, busco el siguiente paso, y la maratón era justo eso. Luego, en las tiradas largas, lo tuve claro: estos kilómetros tenían que ser para algo más que para mí."],
 "rn1.h":["Viel Zeit zum Nachdenken","Mucho tiempo para pensar"],
 "rn1.p":["Meine langen Läufe am Wochenende gehen über anderthalb, manchmal zwei Stunden. Bei Wind und Regen, in der Sonne, manchmal ohne Kopfhörer. Kilometer für Kilometer wird klarer, warum ich das mache.","Mis tiradas largas del fin de semana pasan de hora y media, a veces de dos. Con viento y lluvia, con sol, a veces sin auriculares. Kilómetro tras kilómetro, voy teniendo más claro por qué lo hago."],
 "rn2.h":["Allein unterwegs, Teil von etwas Größerem","Corro solo, pero formo parte de algo más grande"],
 "rn2.p":["Morgens um sechs oder sieben, wenn die Sonne aufgeht, begegne ich Menschen, die alle ihren eigenen Purpose haben. Ihre Disziplin inspiriert mich. Ich laufe allein und bin doch Teil von etwas viel Größerem.","A las seis o las siete de la mañana, cuando sale el sol, me cruzo con personas que tienen cada una su propio propósito. Su disciplina me inspira. Corro solo y, sin embargo, formo parte de algo mucho más grande."],
 "rn3.h":["MS gehört zu meiner Familie","La EM forma parte de mi familia"],
 "rn3.p":["Sie ist da, seit ich denken kann. Ich bin selbst nicht betroffen, aber sie begleitet mich mein ganzes Leben. Deshalb will ich stark sein für die Menschen in meinem Leben, die zu kämpfen haben, ob körperlich oder mental.","Está ahí desde que tengo memoria. Yo no la padezco, pero me ha acompañado toda la vida. Por eso quiero ser fuerte por las personas de mi vida que lo están pasando mal, ya sea física o mentalmente."],
 "rn4.h":["Ich darf laufen, und dafür bin ich dankbar","Puedo correr, y lo agradezco"],
 "rn4.p":["Ich bin gesund. Ich kann mein Leben so gestalten, wie ich es möchte, mir Ziele setzen und darauf hintrainieren. Selbstverständlich ist das nicht, und ich will etwas Gutes daraus machen.","Estoy sano. Puedo construir mi vida como quiero, ponerme metas y entrenar para alcanzarlas. No lo doy por hecho, y quiero hacer algo bueno con ello."],
 "fb.t":["Mein Purpose","Mi propósito"],
 "fb.n":["<span>Stärke zeigen.</span><span>Mich herausfordern.</span><span>Etwas zurückgeben.</span>","<span>Mostrar fortaleza.</span><span>Retarme a mí mismo.</span><span>Devolver una parte.</span>"],
 "fb.q":["Das Laufen übernehme ich. Kommst du ein Stück mit?","De correr me encargo yo. ¿Me acompañas un trocito del camino?"],
 "jb.e":["Was es möglich macht","Lo que lo hace posible"],
 "jb.t":["Mein Grund ist persönlich. Das Werkzeug kommt aus meinem Job.","Mi motivo es personal. Las herramientas vienen de mi trabajo."],
 "jb.p":["Ich arbeite als Senior Strategy Consultant für Data- und KI-Transformation. Was ich sonst mit Kunden mache, nutze ich jetzt für etwas, das mir am Herzen liegt. Mit KI an meiner Seite kann ich neben Vollzeitjob und Marathontraining eine ganze Kampagne aufziehen.","Trabajo como Senior Strategy Consultant en transformación de datos e IA. Lo que normalmente hago con clientes, ahora lo uso para algo que me importa de verdad. Con la IA a mi lado puedo sacar adelante toda una campaña junto a un trabajo a tiempo completo y el entrenamiento para la maratón."],
 "jb.a":["In meinem Job","En mi trabajo"],
 "jb.b":["Für Runs for Purpose","Para Runs for Purpose"],
 "jb1.a":["Organisationen helfen, KI wirklich einzusetzen","Ayudar a organizaciones a usar la IA de verdad"],
 "jb1.b":["Eine Spendenkampagne, die ein Mensch mit KI stemmen kann","Una campaña solidaria que una persona puede sacar adelante con IA"],
 "jb2.a":["Dinge in der Praxis zum Laufen bringen, nicht nur auf Folien","Hacer que las cosas funcionen en la práctica, no solo en diapositivas"],
 "jb2.b":["Website, Blog und Trainings-App, selbst gebaut mit KI","Web, blog y app de entrenamiento, creados por mí con IA"],
 "jb3.a":["Mit Führungskräften an Agentic AI arbeiten","Trabajar con equipos directivos en IA agéntica"],
 "jb3.b":["Ein Projekt, an dem ich weiterlerne und von dem ich offen erzähle","Un proyecto del que sigo aprendiendo y que cuento abiertamente"],
 "jb.l":["So hilft mir KI dabei →","Así me ayuda la IA →"],
 "why.h":["Warum ich laufe","Por qué corro"],
 "pu.q":["Nach all den Kilometern weißt du, warum du das tust.","Después de todos los kilómetros, sabes por qué lo haces."],
 "g.h":["Was ich mir davon erhoffe","Lo que quiero conseguir"],
 "hd.h":["So spendest du", "Cómo donar"],
 "g1.h":["Das Ziel erreichen","Llegar a la meta"],
 "g1.p":["42,195 km in Barcelona finishen und alle 42 Kilometer für die MS-Forschung finanzieren.","Terminar los 42,195 km en Barcelona y financiar los 42 kilómetros para investigar la EM."],
 "g2.n":["KI","IA"],
 "g2.h":["Durch Machen lernen","Aprender haciendo"],
 "g2.p":["Echte Dinge mit KI bauen, von der Trainings-App bis zu dieser Seite, und meine eigenen KI-Fähigkeiten weiter ausbauen.","Construir cosas reales con IA, de una app de entrenamiento a esta web, y seguir mejorando mis habilidades en IA."],
 "g3.h":["Weitergeben","Compartirlo"],
 "g3.p":["Teilen, was funktioniert und was nicht, damit andere ihre eigenen Ziele neu angehen können.","Contar lo que funciona y lo que no, para que otros afronten sus propias metas de otra manera."],
 "ar.l":["Artikel auf LinkedIn","Artículos en LinkedIn"],
 "ft.1":["Runs for Purpose · ein privates, nicht-kommerzielles Projekt","Runs for Purpose · un proyecto personal sin ánimo de lucro"],
 "ft.2":["Spenden gehen direkt an die Fundació Esclerosi Múltiple","Las donaciones van directamente a la Fundació Esclerosi Múltiple"],
 "ft.3":["Impressum &amp; Datenschutz","Aviso legal y privacidad"],
 "cp.e":["Die Kampagne","La campaña"],
 "cp.h":["Was Runs for Purpose ist","Qué es Runs for Purpose"],
 "cp.p":["Schön, dass du hier bist! Am 14. März 2027 laufe ich den Zurich Marató Barcelona, und ich möchte, dass diese 42,195 km etwas Gutes bewirken. Gemeinsam mit der Fundació Esclerosi Múltiple (FEM) mache ich aus meinem Marathon einen Spendenlauf für Menschen, die mit MS leben. Mein persönlicher Grund ist einfach: MS begleitet meine Familie, seit ich denken kann, und ich will stark sein für die Menschen um mich herum, die damit leben.","¡Qué bien que estés aquí! El 14 de marzo de 2027 correré la Zurich Marató Barcelona, y me encantaría que esos 42,195 km hicieran algo bueno. Junto con la Fundació Esclerosi Múltiple (FEM), convierto mi maratón en una carrera solidaria por las personas que viven con EM. Mi motivo personal es sencillo: la EM forma parte de la vida de mi familia desde que tengo memoria, y quiero ser fuerte por las personas de mi entorno que conviven con ella."],
 "pc1.h":["Der Lauf","La carrera"],
 "pc1.p":["42,195 km durch Barcelona am 14. März 2027. Ein persönliches Ziel, das ich mir gesetzt habe, dazu 15 Wochen Training, die ich unterwegs dokumentiere.","42,195 km por Barcelona el 14 de marzo de 2027. Una meta personal que me he propuesto, y 15 semanas de entrenamiento que voy documentando."],
 "pc1.m":["Zum Renntag →","Día de carrera →"],
 "pc2.h":["Warum ein Spendenlauf","Por qué una carrera solidaria"],
 "pc2.p":["Der Marathon war mein Ziel, und mir wurde klar: Diese Kilometer können mehr bedeuten. MS begleitet meine Familie, solange ich denken kann, und ich will helfen, eine Krankheit sichtbar zu machen, die viel zu oft unsichtbar bleibt.","La maratón era mi meta, y me di cuenta de que estos kilómetros podían significar algo más. La EM forma parte de la historia de mi familia desde que tengo memoria, y quiero ayudar a hacer visible una enfermedad que demasiadas veces queda oculta."],
 "pc2.m":["Warum ich laufe →","Por qué corro →"],
 "pc3.h":["Der Partner","El socio"],
 "pc3.p":["Ich laufe gemeinsam mit der Fundació Esclerosi Múltiple (FEM) in Barcelona. Jede Spende geht direkt an sie, für die Forschung und für Menschen, die mit MS leben.","Corro junto con la Fundació Esclerosi Múltiple (FEM) de Barcelona. Cada donación va directamente a ella, para la investigación y para las personas que viven con EM."],
 "pc3.m":["Über die FEM →","Sobre la FEM →"],
 "pc4.h":["So kannst du helfen","Cómo puedes ayudar"],
 "pc4.p":["Spende einen beliebigen Betrag, schon ab 1 €. 50 € finanzieren einen Kilometer, mein Ziel sind alle 42: 2.110 €. Oder teile die Seite einfach mit jemandem, der mitmachen möchte.","Dona la cantidad que quieras, desde 1 €. 50 € cubren un kilómetro y mi objetivo son los 42: 2.110 €. O simplemente comparte la página con alguien que quiera sumarse."],
 "pc4.m":["Zur Spende →","Donar →"],
 "ft.h":["Gemeinsam mit der FEM","Junto con la FEM"],
 "ft.p":["Die Fundació Esclerosi Múltiple arbeitet seit 1989 in Barcelona mit MS. Sie fördert Forschung, betreibt Neuroreha-Zentren in ganz Katalonien und unterstützt Menschen, die aus ihrer eigenen sportlichen Challenge Hilfe machen, so wie diesen Marathon.","La Fundació Esclerosi Múltiple trabaja con la EM en Barcelona desde 1989. Impulsa la investigación, gestiona centros de neurorrehabilitación en toda Cataluña y apoya a quienes convierten su propio reto deportivo en ayuda, como esta maratón."],
 "ft.b":["Meinen Partner kennenlernen","Conoce a mi socio"],
 "fl1.h":["Forschung","Investigación"],
 "fl1.p":["Mitgründerin des Cemcat, des MS-Zentrums Kataloniens am Vall d'Hebron.","Cofundadora del Cemcat, el Centro de Esclerosis Múltiple de Cataluña en el Vall d'Hebron."],
 "fl2.h":["Behandlung und Betreuung","Tratamiento y atención"],
 "fl2.p":["Neurorehabilitation sowie psychologische und soziale Unterstützung für Betroffene und ihre Familien.","Neurorrehabilitación y apoyo psicológico y social para las personas con EM y sus familias."],
 "fl3.h":["Aufklärung","Sensibilización"],
 "fl3.p":["Webinare, Kampagnen und Benefiz-Events, die MS sichtbar machen.","Webinars, campañas y eventos solidarios que hacen visible la EM."],
 "n.fem":["Partner","Socio"],
 "mi.f":["Mehr über meine Partnerschaft mit der FEM →","Más sobre mi alianza con la FEM →"],
 "rc.e":["Renntag","Día de carrera"],
 "rc.p":["Am 14. März 2027 laufe ich den Barcelona-Marathon: 42,195 km auf einer flachen, schnellen Strecke von den modernistischen Boulevards des Eixample bis ans Meer. Einer der größten Marathons Europas und der Lauf, aus dem ich mehr machen will.","El 14 de marzo de 2027 correré la Maratón de Barcelona: 42,195 km por un recorrido llano y rápido, desde las avenidas modernistas del Eixample hasta el frente marítimo. Una de las maratones más grandes de Europa, y la carrera a la que quiero darle un sentido más."],
 "rf1.n":["14.03.2027","14.03.2027"],
 "rf1.t":["Sonntag, Start 8:30 Uhr am Passeig de Gràcia","Domingo, salida a las 8:30 en el Passeig de Gràcia"],
 "rf2.n":["42,195 km","42,195 km"],
 "rf2.t":["mitten durch Barcelona","por el corazón de Barcelona"],
 "rf3.t":["unter den Marathons Europas","entre las maratones de Europa"],
 "rf4.n":["32.000","32.000"],
 "rf4.t":["Läufer:innen bei der Rekordausgabe 2026","corredores en la edición récord de 2026"],
 "rc.l":["Offizielle Website des Rennens →","Web oficial de la carrera →"],
 "rr.h":["Der Weg zur Startlinie","El camino a la línea de salida"],
 "rr1.d":["20.12.<small>2026</small>","20.12.<small>2026</small>"],
 "rr1.h":["10 km beim „Mou-te per l'esclerosi múltiple“","10 km en el «Mou-te per l'esclerosi múltiple»"],
 "rr1.p":["Der Benefizlauf der FEM auf dem Circuit de Barcelona-Catalunya in Montmeló. Der Auftakt meiner Kampagne.","La carrera solidaria de la FEM en el Circuit de Barcelona-Catalunya, en Montmeló. El arranque de mi campaña."],
 "rr2.d":["15 <small>Wochen</small>","15 <small>semanas</small>"],
 "rr2.h":["Trainingsblock","Bloque de entrenamiento"],
 "rr2.p":["Lange Läufe, Intervalle und Erholung, dokumentiert im Blog.","Tiradas largas, series y recuperación, todo documentado en el blog."],
 "rr3.d":["14.03.<small>2027</small>","14.03.<small>2027</small>"],
 "rr3.h":["Zurich Marató Barcelona","Zurich Marató Barcelona"],
 "rr3.p":["42,195 km für MS. Jeder Kilometer zählt.","42,195 km por la EM. Cada kilómetro cuenta."],
 "rr.l":["Lerne meinen Partner kennen, die FEM →","Conoce a mi socio, la FEM →"],
 "fp.e":["Mein Partner","Mi socio"],
 "fp.p":["Ich laufe nicht allein. Die Fundació Esclerosi Múltiple (FEM) in Barcelona und ich machen diese Kampagne gemeinsam: Sie bringt über 35 Jahre Erfahrung mit MS mit, ich 42,195 km und eine Geschichte, die es wert ist, erzählt zu werden.","No corro solo. La Fundació Esclerosi Múltiple (FEM) de Barcelona y yo hacemos esta campaña juntos: ella aporta más de 35 años de experiencia con la EM, y yo 42,195 km y una historia que merece la pena contar."],
 "fw.h":["Wer die FEM ist","Quién es la FEM"],
 "fw.p":["Die FEM wurde 1989 in Barcelona als gemeinnützige Stiftung gegründet. Ihr Ziel: die Auswirkungen von MS auf das Leben der Betroffenen zu stoppen und das körperliche, seelische und soziale Wohlbefinden aller zu verbessern, die mit der Krankheit leben, und ihrer Familien. In Katalonien leben rund 12.000 Menschen mit MS.","La FEM nació en Barcelona en 1989 como entidad sin ánimo de lucro. Su misión es detener el impacto de la EM en la vida de las personas y mejorar el bienestar físico, psicológico y social de quienes conviven con la enfermedad y de sus familias. En Cataluña viven unas 12.000 personas con EM."],
 "pl1.h":["Forschung","Investigación"],
 "pl1.p":["Gemeinsam mit dem katalanischen Gesundheitsdienst hat die FEM das Cemcat gegründet, das MS-Zentrum Kataloniens am Vall d'Hebron. Heute ist es ein international anerkanntes Referenzzentrum, das Diagnose, Behandlung und Forschung unter einem Dach vereint.","Junto con el servicio catalán de salud, la FEM creó el Cemcat, el Centro de Esclerosis Múltiple de Cataluña en el Vall d'Hebron. Hoy es un centro de referencia internacional que reúne diagnóstico, tratamiento e investigación bajo un mismo techo."],
 "pl2.h":["Behandlung und Betreuung","Tratamiento y atención"],
 "pl2.p":["Ein Netz von Neuroreha-Zentren in ganz Katalonien, mit Physiotherapie, psychologischer und sozialer Unterstützung, Betreuung zu Hause und Hilfe bei der Jobsuche.","Una red de centros de neurorrehabilitación en toda Cataluña, con fisioterapia, apoyo psicológico y social, atención a domicilio y ayuda para encontrar trabajo."],
 "pl3.h":["Aufklärung","Sensibilización"],
 "pl3.p":["Die FEM hat die erste spanischsprachige Online-Community zu MS aufgebaut, mit Kursen, Webinaren und Workshops für Betroffene, Angehörige und alle, die die Krankheit verstehen wollen.","La FEM creó la primera comunidad online sobre EM en español, con cursos, webinars y talleres para personas con EM, sus familias y cualquiera que quiera entender la enfermedad."],
 "pl4.h":["Sport und Solidarität","Deporte y solidaridad"],
 "pl4.p":["Vom „Mou-te“-Lauf auf dem Circuit de Barcelona-Catalunya bis zu „Mulla't“, wenn über 100.000 Menschen in Schwimmbädern in ganz Katalonien für MS schwimmen: Die FEM macht aus Sport Unterstützung.","Desde la carrera «Mou-te» en el Circuit de Barcelona-Catalunya hasta el «Mulla't», cuando más de 100.000 personas nadan por la EM en piscinas de toda Cataluña: la FEM convierte el deporte en apoyo."],
 "wy.h":["Warum ich das mit der FEM mache","Por qué lo hago con la FEM"],
 "wy1.h":["Sie unterstützt sportliche Challenges","Apoya los retos deportivos"],
 "wy1.p":["Mit „La meva iniciativa“ begleitet die FEM Menschen, die aus ihrer eigenen Challenge eine Spendenaktion machen, zum Beispiel aus einem Marathon.","Con «La meva iniciativa», la FEM acompaña a quienes convierten su propio reto en una campaña solidaria, como una maratón."],
 "wy2.h":["Forschung und Behandlung","Investigación y tratamiento"],
 "wy2.p":["Das Geld hilft an beiden Fronten: Antworten im Labor finden und den Alltag von Menschen mit MS schon heute verbessern.","El dinero ayuda en los dos frentes: encontrar respuestas en el laboratorio y mejorar ya hoy el día a día de las personas con EM."],
 "wy3.h":["Aufklärung","Sensibilización"],
 "wy3.p":["Webinare, Kampagnen und Events machen MS sichtbar, und genau das will auch dieses Projekt.","Webinars, campañas y eventos hacen visible la EM, y eso es justo lo que quiere también este proyecto."],
 "wy4.h":["Professionell und transparent","Profesional y transparente"],
 "wy4.p":["Die FEM ist von der Fundación Lealtad für Transparenz und gute Praxis akkreditiert. Ich weiß, wohin jeder Euro geht.","La FEM está acreditada por la Fundación Lealtad por su transparencia y buenas prácticas. Sé adónde va cada euro."],
 "mt.h":["Erster Halt: Mou-te","Primera parada: Mou-te"],
 "mt.p":["Am 20. Dezember bin ich die 10 km beim „Mou-te per l'esclerosi múltiple“ gelaufen, dem Benefiztag der FEM auf dem Circuit de Barcelona-Catalunya in Montmeló. Der Erlös geht an Neurorehabilitation und Forschung. Das war der offizielle Start meiner Kampagne, 12 Wochen vor dem Marathon.", "El 20 de diciembre corrí los 10 km del «Mou-te per l'esclerosi múltiple», la jornada solidaria de la FEM en el Circuit de Barcelona-Catalunya, en Montmeló. Lo recaudado va a neurorrehabilitación e investigación. Fue el inicio oficial de mi campaña, 12 semanas antes de la maratón."],
 "mt.b":["Zum Blogbeitrag →","Leer la entrada del blog →"],
 "mt.l":["Zu fem.es →","Visita fem.es →"],
 "r.back":["Zurück zum Blog","Volver al blog"],
 "rc.src":["Quellen: <a href=\"https://zurichmaratobarcelona.es/en\" target=\"_blank\" rel=\"noopener\">Zurich Marató Barcelona</a> (Top 4 in Europa, Anmeldung 2027) · <a href=\"https://www.barcelona.cat/infobarcelona/en/all-bibs-for-the-zurich-marato-barcelona-have-now-sold-out-with-32000-registered-participants-for-the-2026-edition_1588947.html\" target=\"_blank\" rel=\"noopener\">Stadt Barcelona</a> (32.000 Läufer:innen, 2026).","Fuentes: <a href=\"https://zurichmaratobarcelona.es/en\" target=\"_blank\" rel=\"noopener\">Zurich Marató Barcelona</a> (top 4 de Europa, inscripción 2027) · <a href=\"https://www.barcelona.cat/infobarcelona/es/la-zurich-marato-barcelona-agota-todos-los-dorsales-y-cuelga-el-cartel-de-sold-out-con-32-000-inscritos-para-2026_1588788.html\" target=\"_blank\" rel=\"noopener\">Ayuntamiento de Barcelona</a> (32.000 corredores, 2026)."],
 "dm.e":["Spenden über die FEM","Donar a través de la FEM"],
 "dm.h":["Danke, dass du die MS-Forschung unterstützt","Gracias por apoyar la investigación de la EM"],
 "dm.p":["Du wirst jetzt zur Spendenseite der Fundació Esclerosi Múltiple (FEM) in Barcelona weitergeleitet. Deine Spende geht direkt an die Stiftung; ich komme mit dem Geld nie in Berührung.","Ahora irás a la página de donaciones de la Fundació Esclerosi Múltiple (FEM) de Barcelona. Tu donación va directamente a la fundación; yo nunca toco el dinero."],
 "dm.s1":["Wähle einen beliebigen Betrag, schon ab 1 €. 50 € finanzieren einen Kilometer.","Elige la cantidad que quieras, desde 1 €. 50 € financian un kilómetro."],
 "dm.s2":["Halte deine spanische NIF oder NIE bereit. Das Formular verlangt sie, dazu Name, Telefonnummer und E-Mail.", "Ten a mano tu NIF o NIE. El formulario lo pide, junto con tu nombre, teléfono y correo."],
 "dm.s3":["Auf der Seite der FEM mit Karte oder PayPal bezahlen. Das dauert nur wenige Minuten.", "Paga con tarjeta o PayPal en la página de la FEM. Solo son unos minutos."],
 "hd.lk":["So spendest du, Schritt für Schritt →", "Cómo donar, paso a paso →"],
 "hd.ft":["So spendest du", "Cómo donar"],
 "hd.e":["Für Spender:innen aus Spanien und Katalonien", "Para donantes de España y Cataluña"],
 "hd.p":["Du spendest direkt auf der Seite der FEM. Das dauert nur wenige Minuten. Hier siehst du, was du brauchst und worauf du tippst.", "Donas directamente en la página de la FEM. Solo son unos minutos, y aquí ves qué necesitas y dónde pulsar."],
 "hd.b1":["Spendenseite auf Spanisch", "Página en castellano"],
 "hd.b2":["Spendenseite auf Katalanisch", "Página en catalán"],
 "hd.rh":["Das brauchst du", "Ten esto a mano"],
 "hd.r1":["Deine NIF (die Nummer auf dem DNI) oder deine NIE", "Tu NIF (el número del DNI) o tu NIE"],
 "hd.r2":["Deine Telefonnummer und E-Mail-Adresse", "Tu teléfono y tu correo electrónico"],
 "hd.r3":["Eine Bankkarte oder dein PayPal-Konto", "Una tarjeta bancaria o tu cuenta de PayPal"],
 "hd.sh":["Fünf Schritte", "Cinco pasos"],
 "hd.s1h":["Seite öffnen", "Abre la página"],
 "hd.s1":["Scanne den QR-Code oder nutze den Button oben. Tippe auf der Seite „FEM 42 Zurich Marató Barcelona“ auf den roten Button <b>Colabora</b> (Katalanisch: <b>Col·labora</b>) unter dem Spendenstand. Der gelbe im Menü führt zur allgemeinen Seite der FEM, nicht zu diesem Lauf.", "Escanea el código QR o usa el botón de arriba. En la página «FEM 42 Zurich Marató Barcelona», pulsa el botón rojo <b>Colabora</b> (en catalán, <b>Col·labora</b>), debajo de lo recaudado. El amarillo del menú lleva a la página general de la FEM, no a esta carrera."],
 "hd.s2h":["Betrag wählen", "Elige la cantidad"],
 "hd.s2":["Wähle 30 €, 50 € oder 100 €, oder <b>Una altra quantitat</b> für jeden anderen Betrag. 50 € sind ein Kilometer, 5 € sind 100 Meter. Tippe dann auf <b>Donar</b>.", "Elige 30 €, 50 € o 100 €, o <b>Una altra quantitat</b> para cualquier otro importe. 50 € son un kilómetro, 5 € son 100 metros. Después pulsa <b>Donar</b>."],
 "hd.s3h":["Betrag prüfen", "Revisa el importe"],
 "hd.s3":["Unter <b>Tu donación</b> steht dein Betrag. Beim Öffnen der Seite können im Warenkorb schon 20 € liegen. Das ist nur eine Voreinstellung: Es zählt der Betrag, den du hier siehst.", "En <b>Tu donación</b> aparece tu importe. Al abrir la página, la cesta puede mostrar 20 €. Es solo un valor predeterminado: cuenta el importe que ves aquí."],
 "hd.s4h":["Daten eintragen", "Rellena tus datos"],
 "hd.s4":["Alle Felder mit * sind Pflicht. Die Tabelle auf dieser Seite zeigt, was wohin gehört.", "Todos los campos con * son obligatorios. En la tabla de esta página ves qué poner en cada uno."],
 "hd.s5h":["Bezahlen", "Paga"],
 "hd.s5":["Wähle <b>Tarjeta bancaria</b> (Karte) oder <b>PayPal</b>, akzeptiere rechtliche Hinweise und Datenschutz und tippe auf <b>Finalizar</b>.", "Elige <b>Tarjeta bancaria</b> o <b>PayPal</b>, acepta el aviso legal y la política de privacidad y pulsa <b>Finalizar</b>."],
 "hd.th":["Was das Formular abfragt", "Qué pide el formulario"],
 "hd.c1":["Feld auf der Seite", "Campo"],
 "hd.c2":["Was du einträgst", "Qué poner"],
 "hd.f1":["Dein Vorname und Nachname", "Tu nombre y tus apellidos"],
 "hd.f2":["„Personal“ für Privatpersonen, „Empresa“ für Firmen", "«Personal» si donas a título particular, «Empresa» si dona una empresa"],
 "hd.f3":["DNI: 8 Ziffern und ein Buchstabe. NIE: ein Buchstabe, 7 Ziffern und ein Buchstabe", "DNI: 8 cifras y una letra. NIE: una letra, 7 cifras y una letra"],
 "hd.f4":["„España“ ist schon ausgewählt", "«España» ya está seleccionado"],
 "hd.f5":["Deine Provinz. Girona steht als „Gerona“ in der Liste, Lleida als „Lérida“", "Tu provincia. Girona aparece como «Gerona» y Lleida como «Lérida»"],
 "hd.f6":["Deine Telefonnummer", "Tu número de teléfono"],
 "hd.f7":["Deine E-Mail-Adresse", "Tu dirección de correo"],
 "hd.xh":["Steuervorteil in Spanien", "Desgravación en España"],
 "hd.x":["Laut FEM können Privatpersonen 80 % der ersten 250 € absetzen, die sie pro Jahr spenden, und 40 % von allem darüber. Das ist eine allgemeine Information, keine Steuerberatung. Fragen zur Spendenbescheinigung beantwortet die FEM.", "Según la FEM, los particulares pueden desgravar el 80 % de los primeros 250 € que donan al año y el 40 % de lo que pase de ahí. Es información general, no asesoramiento fiscal. Para el certificado de donación, consulta a la FEM."],
 "hd.nh":["Keine NIF oder NIE?", "¿No tienes NIF ni NIE?"],
 "hd.n":["Das Formular fragt diese Nummer auch ab, wenn du ein anderes Land wie Deutschland auswählst. Ich kläre mit der FEM, wie du aus dem Ausland spenden kannst, und aktualisiere dann diese Seite. Bitte trage keine erfundene Nummer ein. Bis dahin hilft es auch, die Seite zu teilen.", "El formulario pide este número aunque elijas otro país, como Alemania. Estoy aclarando con la FEM cómo donar desde el extranjero y actualizaré esta página. Por favor, no pongas un número inventado. Mientras tanto, compartir la página también ayuda."],
 "hd.qh":["Brauchst du Hilfe?", "¿Necesitas ayuda?"],
 "hd.q":["Die FEM hilft dir auf Spanisch und Katalanisch:", "La FEM te ayuda en castellano y catalán:"],
 "dm.qr":["Lieber am Handy? Scanne den Code und spende dort.", "¿Prefieres el móvil? Escanea el código y dona desde allí."],
 "dm.nif":["Keine NIF oder NIE, zum Beispiel weil du in Deutschland lebst? Das kläre ich gerade mit der FEM.", "¿No tienes NIF ni NIE, por ejemplo porque vives en Alemania? Lo estoy aclarando con la FEM."],
 "qr.s":["Scannen und spenden", "Escanea y dona"],
 "dm.back":["Zurück zur Seite","Volver a la página"],
 "dm.soon":["Die Spendenseite mit der FEM öffnet im Januar. Bis dahin hilft es genauso, diese Seite zu teilen.","La página de donaciones con la FEM abre en enero. Hasta entonces, compartir esta página ayuda igual."],
 "dm.or":["Oder weitergeben:","O compártela:"],
 "rc2.h":["Jeder Kilometer zählt","Cada kilómetro cuenta"],
 "rc2.p":["50 € finanzieren einen Kilometer, und jeder Betrag ab 1 € hilft der MS-Forschung. Oder gib diese Seite an jemanden weiter, der vielleicht mitmachen möchte.","50 € financian un kilómetro, y cualquier cantidad desde 1 € ayuda a la investigación de la EM. O pasa esta página a alguien que quiera sumarse."],
 "ai.e":["Hinter den Kulissen","Entre bastidores"],
 "mk.e":["KI zuerst, Mensch immer","IA primero, siempre con personas"],
 "mk.h":["Was KI möglich gemacht hat","Lo que la IA hizo posible"],
 "mk.p":["Fünf Dinge, die ich neben Job und Training allein nicht hätte bauen können, und wer was gemacht hat.","Cinco cosas que no habría podido construir solo junto al trabajo y el entrenamiento, y quién hizo qué."],
 "mk1.s":["Partner, Spenden, Launch","Socio, donaciones, lanzamiento"],
 "mk1.h":["Die Kampagne","La campaña"],
 "mk1.p":["Den richtigen Partner für die MS-Forschung in Barcelona finden, ein einfaches Spendenmodell und ein Launch-Plan für jeden Kanal.","Encontrar el socio adecuado para la investigación de la EM en Barcelona, un modelo de donación sencillo y un plan de lanzamiento para cada canal."],
 "mk1.m":["Das Anliegen, jede Entscheidung und jedes Gespräch mit der FEM.","La causa, cada decisión y cada conversación con la FEM."],
 "mk1.a":["Recherche zu Stiftungen und Plattformen, ein erster Pitch auf Spanisch und Post-Entwürfe in drei Sprachen.","Investigación sobre fundaciones y plataformas, una primera propuesta en castellano y borradores de publicaciones en tres idiomas."],
 "mk2.s":["Marathon Lab","Marathon Lab"],
 "mk2.h":["Mein Training","Mi entrenamiento"],
 "mk2.p":["Meine eigene Trainings-App rund um einen 15-Wochen-Plan, verbunden mit meiner Garmin-Uhr.","Mi propia app de entrenamiento en torno a un plan de 15 semanas, conectada a mi reloj Garmin."],
 "mk2.m":["Der Plan, die Läufe und ehrliches Feedback nach jedem einzelnen.","El plan, las carreras y un feedback sincero después de cada una."],
 "mk2.a":["Hat die App mit mir gebaut, vergleicht Plan und Realität und schlägt vor, wie ich den nächsten Lauf angehe.","Construyó la app conmigo, compara plan y realidad y sugiere cómo afrontar la siguiente carrera."],
 "mk3.s":["Runs-for-Purpose-Trikot","Camiseta Runs for Purpose"],
 "mk3.h":["Das Trikot","La camiseta"],
 "mk3.p":["Ein Trikot mit QR-Code, der direkt zur Spendenseite führt, getragen am Renntag.","Una camiseta con código QR que lleva directamente a la página de donaciones, para el día de la carrera."],
 "mk3.m":["Die Idee, der Look und jemanden finden, der genau eins herstellt.","La idea, el diseño y encontrar a alguien que haga solo una."],
 "mk3.a":["Design-Entwürfe, druckfertige Dateien und Recherche, wer ein einzelnes Trikot fertigen kann.","Bocetos de diseño, archivos listos para imprimir e investigación sobre quién puede hacer una sola camiseta."],
 "mk4.s":["Alles im Blick","Todo bajo control"],
 "mk4.h":["Das Projekt-Cockpit","El cockpit del proyecto"],
 "mk4.p":["Mein eigenes Projektmanagement-Tool: acht Workstreams, von der FEM-Partnerschaft bis zum Training, in einer Ansicht bis zum Renntag.","Mi propia herramienta de gestión de proyectos: ocho líneas de trabajo, de la colaboración con la FEM al entrenamiento, en una sola vista hasta el día de la carrera."],
 "mk4.m":["Prioritäten und der wöchentliche Check: Was ist erledigt, was kommt als Nächstes?","Prioridades y la revisión semanal: qué está hecho y qué viene después."],
 "mk4.a":["Hat das Cockpit mit mir gebaut und hält Status, Links und Spendenstand aktuell.","Construyó el cockpit conmigo y mantiene al día el estado, los enlaces y lo recaudado."],
 "mk5.s":["Die Geschichte erzählen","Contar la historia"],
 "mk5.h":["Diese Website","Esta web"],
 "mk5.p":["Diese Website und der Blog, auf Englisch, Deutsch und Spanisch.","Esta web y el blog, en inglés, alemán y castellano."],
 "mk5.m":["Meine Geschichte, meine Worte und das letzte Wort bei jedem Satz.","Mi historia, mis palabras y la última palabra en cada frase."],
 "mk5.a":["Design, Code und Übersetzungen, dazu ein zweiter Blick auf Fakten und Quellen.","Diseño, código y traducciones, y un segundo par de ojos para datos y fuentes."],
 "gd.e":["Warum das wichtig ist","Por qué importa"],
 "gg.l":["Fehlt oft","Suele faltar"],
 "gg1.h":["Zeit","Tiempo"],
 "gg1.p":["KI recherchiert und entwirft an einem Abend, was sonst Wochen dauern würde.","La IA investiga y redacta en una tarde lo que llevaría semanas."],
 "gg2.h":["Hände","Manos"],
 "gg2.p":["KI übersetzt, gestaltet und schreibt Code, ohne dass es ein ganzes Team braucht.","La IA traduce, diseña y programa sin necesitar todo un equipo."],
 "gg3.h":["Budget","Presupuesto"],
 "gg3.p":["KI baut die Tools, für die ein kleines Projekt nie eine Agentur bezahlen könnte.","La IA construye las herramientas que un proyecto pequeño nunca podría pagarle a una agencia."],
 "gd.c":["Damit die Menschen ihre Energie in das stecken können, was nur sie können.","Para que las personas puedan dedicar su energía a lo que solo ellas pueden hacer."],
 "gd.dh":["KI-first vom ersten Tag an","Con IA desde el primer día"],
 "mk5.l":["So habe ich sie gebaut →","Así la construí →"],
 "lab.e":["Mein Training","Mi entrenamiento"]
};

// ---- Text built by the script: [en, de, es] ----
const T = {
 wkN:["Week {n}","Woche {n}","Semana {n}"], race:["Race day","Renntag","Día de carrera"],
 wkOf:["Week {w} of 15","Woche {w} von 15","Semana {w} de 15"], fk:["{k} of 42 km · {r}","{k} von 42 km · {r}","{k} de 42 km · {r}"],
 me:["Me · week {w}","Ich · Woche {w}","Yo · semana {w}"],
 fund:["{r} raised · {k} of 42 km funded","{r} gesammelt · {k} von 42 km finanziert","{r} recaudados · {k} de 42 km financiados"],
 soon:["Donation page opens soon","Spendenseite folgt in Kürze","Las donaciones abren pronto"],
 now:["Donate now","Jetzt spenden","Dona ahora"], donate:["Donate","Spenden","Donar"],
 soonShort:["Donation page soon","Spendenseite folgt","Donaciones pronto"],
 follow:["Follow on LinkedIn","Auf LinkedIn folgen","Sígueme en LinkedIn"],
 coming:["coming soon","demnächst","próximamente"],
 toFem:["Continue to the FEM donation page","Weiter zur Spendenseite der FEM","Ir a la página de donación de la FEM"],
 soonJan:["Opens in January","Öffnet im Januar","Abre en enero"],
 shareL:["Share the page","Seite teilen","Compartir la página"], copied:["Link copied","Link kopiert","Enlace copiado"],
 shareTxt:["Philip is running the Barcelona Marathon for MS research. €50 funds one kilometre:","Philip läuft den Barcelona-Marathon für die MS-Forschung. 50 € finanzieren einen Kilometer:","Philip corre la Maratón de Barcelona por la investigación de la esclerosis múltiple. 50 € financian un kilómetro:"],
 upNext:["Coming up on the blog","Demnächst im Blog","Próximamente en el blog"],
 upd:["updated {d}","aktualisiert am {d}","actualizado el {d}"], min:["{n} min read","{n} Min. Lesezeit","{n} min de lectura"]
};
const FACETS = [
 {id:'all', n:['All','Alle','Todo']}, {id:'purpose', n:['Purpose','Purpose','Propósito']},
 {id:'training', n:['Training','Training','Entrenamiento']}, {id:'ai', n:['With AI','Mit KI','Con IA']},
 {id:'impact', n:['Impact','Impact','Impacto']}
];
const SYMPTOMS = [
 ['Fatigue','Tingling','Blurred vision','Dizziness','Pain','Sleep problems','Mood changes'],
 ['Fatigue','Kribbeln','Sehstörungen','Schwindel','Schmerzen','Schlafprobleme','Stimmungsschwankungen'],
 ['Fatiga','Hormigueo','Visión borrosa','Mareos','Dolor','Problemas de sueño','Cambios de humor']
];
const POSTS = [
 {id:'why-i-run', facet:'purpose', min:4, feat:true,
  upd:['23 Dec 2026','23. Dez. 2026','23 dic. 2026'],
  date:['14 Dec 2026','14. Dez. 2026','14 dic. 2026'],
  title:['Why I am running 42.195 km for MS research','Warum ich 42,195 km für die MS-Forschung laufe','Por qué corro 42,195 km por la investigación de la EM'],
  teaser:['The first post: what this project is, why it matters to me, my partnership with the FEM and what comes next.','Der erste Beitrag: worum es in diesem Projekt geht, warum es mir wichtig ist, die Partnerschaft mit der FEM und wie es weitergeht.','La primera entrada: de qué va este proyecto, por qué me importa, la colaboración con la FEM y lo que viene.'],
  body:[
   [['p',"In three months I will stand at the start of the Zurich Marató Barcelona. 42.195 kilometres, my first marathon with a purpose that is bigger than my finishing time."],
    ['h',"Why MS"],
    ['p',"Multiple sclerosis has been real in my family for as long as I can remember. It is often called the disease with a thousand faces, because it looks different in every person, and so many of its symptoms are invisible. Its cause is still not fully understood. Over the years I have learned a lot about it, and I keep learning. What I have also learned: it gets far too little attention."],
    ['p',"So I want to use this marathon for three things. Explain what MS is, from my own perspective. Raise money for research, together with the Fundació Esclerosi Múltiple in Barcelona. And send a positive signal."],
    ['h',"€50 for every kilometre"],
    ['p',"My goal is €2,110: €50 for each kilometre of the marathon. Every amount counts, from €1. I will show the progress in kilometres, so you can watch the race get funded, metre by metre."],
    ['h',"Together with the FEM"],
    ['p',"I'm running together with the Fundació Esclerosi Múltiple (FEM) in Barcelona. The foundation has supported people with MS since 1989: it co-founded the Cemcat, the MS Centre of Catalonia, offers neurorehabilitation and psychological support, and helps people like me turn a sporting challenge into support. After a really good conversation with the team, it's official: my donation page will be set up together with the FEM, and every euro goes straight to the foundation."],
    ['h',"Why AI is part of the story"],
    ['p',"My job is helping organisations work with data and AI. So I did what I would recommend to any client: I treated this as a real initiative and set it up AI-native from the start. One project with Claude, the context written down once, then research, partner outreach, the donation model, the design of my race shirt and the communication plan, all built step by step with AI as my companion. Even this website, and my own training app."],
    ['p',"AI will not run a single kilometre for me. But it takes the friction out of everything around the running, so I can spend my time on training and on the people. In this blog I will share exactly how, including what does not work."],
    ['h',"Out of the comfort zone"],
    ['p',"For two years I have used races as my personal strategic goals. Comfort is where growth quietly stops, so when something starts feeling easy, I look for the next step. Right now that step is 42.195 km."],
    ['h',"What happens next"],
    ['p',"On 20 December I run my first race for MS: the 10K at “Mou-te per l'esclerosi múltiple”, the FEM's own charity run at the Circuit de Barcelona-Catalunya. It's week 3 of my training and the official start of the campaign. The donation page is now live, with a link and QR code on this website and later on my race shirt."],
    ['p',"Until then, the best way to help is to share this page with someone who might want to join in. Thank you for following along."]],
   [['p',"In drei Monaten stehe ich an der Startlinie des Zurich Marató Barcelona. 42,195 Kilometer, mein erster Marathon mit einem Purpose, der größer ist als meine Zielzeit."],
    ['h',"Warum MS"],
    ['p',"Multiple Sklerose ist in meiner Familie Realität, seit ich denken kann. Man nennt sie die Krankheit mit den 1000 Gesichtern, weil sie bei jedem Menschen anders aussieht und so viele Symptome unsichtbar sind. Ihre Ursache ist bis heute nicht vollständig geklärt. Über die Jahre habe ich viel über sie gelernt, und ich lerne weiter. Was ich auch gelernt habe: Sie bekommt viel zu wenig Aufmerksamkeit."],
    ['p',"Deshalb will ich diesen Marathon für drei Dinge nutzen. Erklären, was MS ist, aus meiner eigenen Sicht. Geld für die Forschung sammeln, gemeinsam mit der Fundació Esclerosi Múltiple in Barcelona. Und ein positives Zeichen setzen."],
    ['h',"50 € für jeden Kilometer"],
    ['p',"Mein Ziel sind 2.110 €: 50 € für jeden Kilometer des Marathons. Jeder Betrag zählt, schon ab 1 €. Den Fortschritt zeige ich in Kilometern, damit ihr seht, wie der Lauf Meter für Meter finanziert wird."],
    ['h',"Gemeinsam mit der FEM"],
    ['p',"Ich laufe gemeinsam mit der Fundació Esclerosi Múltiple (FEM) in Barcelona. Die Stiftung unterstützt Menschen mit MS seit 1989: Sie hat das Cemcat, das MS-Zentrum Kataloniens, mitgegründet, bietet Neuroreha und psychologische Begleitung an und hilft Menschen wie mir, aus einer sportlichen Herausforderung Unterstützung zu machen. Nach einem richtig guten Gespräch mit dem Team ist es offiziell: Meine Spendenseite entsteht gemeinsam mit der FEM, und jeder Euro geht direkt an die Stiftung."],
    ['h',"Warum KI Teil der Geschichte ist"],
    ['p',"In meinem Job helfe ich Organisationen, mit Daten und KI zu arbeiten. Also habe ich gemacht, was ich jedem Kunden empfehlen würde: Ich habe das hier wie eine echte Initiative behandelt und von Anfang an KI-nativ aufgesetzt. Ein Projekt mit Claude, der Kontext einmal aufgeschrieben, dann Recherche, Partnersuche, Spendenmodell, das Design meines Trikots und der Kommunikationsplan, Schritt für Schritt mit KI als Begleiter gebaut. Sogar diese Website und meine eigene Trainings-App."],
    ['p',"KI wird keinen einzigen Kilometer für mich laufen. Aber sie nimmt die Reibung aus allem, was rund ums Laufen passiert, damit ich meine Zeit ins Training und in die Menschen stecken kann. In diesem Blog zeige ich genau, wie, auch das, was nicht funktioniert."],
    ['h',"Raus aus der Komfortzone"],
    ['p',"Seit zwei Jahren nutze ich Läufe als meine persönlichen strategischen Ziele. In der Komfortzone hört Wachstum leise auf. Wenn sich also etwas leicht anfühlt, suche ich den nächsten Schritt. Gerade ist dieser Schritt 42,195 km lang."],
    ['h',"Wie es weitergeht"],
    ['p',"Am 20. Dezember laufe ich mein erstes Rennen für MS: die 10 km beim „Mou-te per l'esclerosi múltiple“, dem Spendenlauf der FEM auf dem Circuit de Barcelona-Catalunya. Es ist meine dritte Trainingswoche und der offizielle Start der Kampagne. Die Spendenseite ist jetzt online, mit Link und QR-Code auf dieser Website und später auf meinem Trikot."],
    ['p',"Bis dahin hilft es am meisten, diese Seite mit jemandem zu teilen, der vielleicht mitmachen möchte. Danke, dass ihr dabei seid."]],
   [['p',"Dentro de tres meses estaré en la salida de la Zurich Marató Barcelona. 42,195 kilómetros, mi primera maratón con un propósito más grande que mi tiempo final."],
    ['h',"Por qué la EM"],
    ['p',"La esclerosis múltiple es una realidad en mi familia desde que tengo memoria. La llaman la enfermedad de las mil caras, porque es distinta en cada persona y muchos de sus síntomas no se ven. Su causa aún no se conoce del todo. Con los años he aprendido mucho sobre ella y sigo aprendiendo. Y también he aprendido esto: recibe muy poca atención."],
    ['p',"Por eso quiero usar esta maratón para tres cosas. Explicar qué es la EM, desde mi propia perspectiva. Recaudar fondos para la investigación, junto con la Fundació Esclerosi Múltiple de Barcelona. Y lanzar un mensaje positivo."],
    ['h',"50 € por cada kilómetro"],
    ['p',"Mi objetivo son 2.110 €: 50 € por cada kilómetro de la maratón. Cualquier cantidad cuenta, desde 1 €. Mostraré el progreso en kilómetros, para que veáis cómo se financia la carrera metro a metro."],
    ['h',"Junto con la FEM"],
    ['p',"Corro junto con la Fundació Esclerosi Múltiple (FEM) de Barcelona. La fundación acompaña a las personas con EM desde 1989: es cofundadora del Cemcat, el Centro de Esclerosis Múltiple de Cataluña, ofrece neurorrehabilitación y apoyo psicológico, y ayuda a personas como yo a convertir un reto deportivo en apoyo. Después de una conversación estupenda con el equipo, ya es oficial: mi página de donaciones se crea junto con la FEM y cada euro va directamente a la fundación."],
    ['h',"Por qué la IA forma parte de la historia"],
    ['p',"En mi trabajo ayudo a organizaciones a trabajar con datos e IA. Así que hice lo que le recomendaría a cualquier cliente: tratar esto como una iniciativa real y montarlo de forma AI-native desde el principio. Un proyecto con Claude, el contexto escrito una sola vez y, después, la investigación, el contacto con la FEM, el modelo de donación, el diseño de mi camiseta y el plan de comunicación, todo construido paso a paso con la IA como compañera. Incluso esta web y mi propia app de entrenamiento."],
    ['p',"La IA no va a correr ni un solo kilómetro por mí. Pero quita fricción a todo lo que rodea a la carrera, para que yo pueda dedicar mi tiempo al entrenamiento y a las personas. En este blog contaré exactamente cómo, también lo que no funciona."],
    ['h',"Fuera de la zona de confort"],
    ['p',"Desde hace dos años uso las carreras como mis metas estratégicas personales. En la comodidad, el crecimiento se detiene sin hacer ruido; así que, cuando algo empieza a resultar fácil, busco el siguiente paso. Ahora mismo, ese paso mide 42,195 km."],
    ['h',"Lo que viene"],
    ['p',"El 20 de diciembre corro mi primera carrera por la EM: los 10 km de «Mou-te per l'esclerosi múltiple», la carrera solidaria de la FEM en el Circuit de Barcelona-Catalunya. Es mi tercera semana de entrenamiento y el inicio oficial de la campaña. La página de donaciones ya está abierta, con enlace y código QR en esta web y más adelante en mi camiseta."],
    ['p',"Hasta entonces, la mejor forma de ayudar es compartir esta página con alguien que quiera sumarse. Gracias por acompañarme."]]
  ]},
 {id:'kick-off-10k', facet:'training', min:4,
  date:['21 Dec 2026','21. Dez. 2026','21 dic. 2026'],
  title:["Mou-te: 10K for MS on a Formula 1 track","Mou-te: 10 km für MS auf der Formel-1-Strecke","Mou-te: 10 km por la EM en un circuito de Fórmula 1"],
  teaser:["Around 3,000 people, one Formula 1 track and one idea: move, however you like. My first race for MS and the start of the campaign.","Rund 3.000 Menschen, eine Formel-1-Strecke und eine Idee: Beweg dich, egal wie. Mein erster Lauf für MS und der Start der Kampagne.","Unas 3.000 personas, un circuito de Fórmula 1 y una idea: muévete, como quieras. Mi primera carrera por la EM y el inicio de la campaña."],
  body:[
   [["p", "Where Formula 1 cars usually line up, around 3,000 people stood on Sunday, most of them in red T-shirts and many in Santa hats. And right in the middle: us. My partner with 5 kilometres ahead of her, me with 10."],
    ["img", "The start line at the Circuit de Barcelona-Catalunya", "mou-te-start.webp", 1330, 887],
    ["p", "“Mou-te per l'esclerosi múltiple” is the charity run of the Fundació Esclerosi Múltiple (FEM) at the Circuit de Barcelona-Catalunya, just before Christmas. This was its 26th edition. For us it was the first, and for Runs for Purpose it was the starting signal. I could hardly have wished for a nicer one."],
    ["h", "Mou-te means: move"],
    ["p", "The name is Catalan and pretty much says it all: move yourself. Don't stand still, however you do it. You can run, walk, cycle, skate or dance. The youngest even had their own 200-metre race. Your time is secondary."],
    ["p", "That's what I liked most. You don't have to be especially fast or especially fit to belong. There were so many families, and everyone joined in their own way."],
    ["h", "Ten kilometres on the Formula 1 track"],
    ["img", "Number 170, ready to go", "mou-te-philip.webp", 1200, 1500, "small"],
    ["p", "One lap is just under 5 kilometres. For my partner that meant once around. For me: the whole thing again."],
    ["p", "On TV the track looks fairly flat. On foot you soon notice that it isn't. You're almost always going up or down, and by the end my watch showed more than 100 metres of climbing. Formula 1 cars probably mind that less than my legs did."],
    ["p", "Still, running where the races are driven, past the grandstands and down the home straight, is just really cool."],
    ["p", "And when it gets tough, you're not alone. Everyone supports each other and keeps each other going, even if they've never met. That's how a lot of individual runners become a community. It carries you up the next climb."],
    ["h", "Much more than a run"],
    ["p", "There was plenty going on beside the track too: wheelchair basketball, Zumba, bouncy castles for the kids, partner stands and, of course, food and drinks."],
    ["p", "And then there was the Caga Tió. In case you haven't met him: he's a log with a face and a red hat, and in Catalonia he brings the presents. Children feed him in the days before Christmas, then tap him with sticks and sing until he gives something up. It sounds crazy, but it's one of the loveliest traditions here. At Mou-te, too, the kids could pick up a present from him."],
    ["p", "It was all really well organised: a T-shirt, our own race number, a bag drop, and bananas, drinks and vitamins after the run. A big thank you to the FEM team and to everyone who lent a hand. Moltes gràcies!"],
    ["h", "What we ran for"],
    ["p", "According to the FEM, around 12,000 people in Catalonia live with multiple sclerosis. They are who we ran for: all proceeds go to neurorehabilitation and research. And the best part: the fundraising goal was reached."],
    ["p", "What I take away from the day is the solidarity. MS often isn't talked about enough. On Sunday, for a few hours, it was what brought 3,000 people together. That gives me hope."],
    ["a", "More about Mou-te on the FEM website →", "https://www.fem.es/campanya/mou-te/"],
    ["h", "42.195 kilometres to go"],
    ["p", "For me, the road now leads to 14 March and the Zurich Marató Barcelona. My donation page with the FEM is now live. My goal: €50 for every kilometre. I'm happy about everyone who joins me on the way there."],
    ["p", "And if you're near Barcelona next December, come along to Mou-te! Run, walk or dance, it really doesn't matter."],
    ["p", "Until then, I wish you a merry Christmas. And don't forget: mou-te. Move!"]],
   [["p", "Wo sonst Formel-1-Autos starten, standen am Sonntag rund 3.000 Menschen, die meisten in roten T-Shirts und viele mit Weihnachtsmütze. Und mittendrin wir: meine Partnerin mit 5 Kilometern vor sich, ich mit 10."],
    ["img", "An der Startlinie auf dem Circuit de Barcelona-Catalunya", "mou-te-start.webp", 1330, 887],
    ["p", "„Mou-te per l'esclerosi múltiple“ ist der Spendenlauf der Fundació Esclerosi Múltiple (FEM) auf dem Circuit de Barcelona-Catalunya, kurz vor Weihnachten. Es war schon die 26. Ausgabe. Für uns war es die erste, und für Runs for Purpose der Startschuss. Einen schöneren hätte ich mir kaum wünschen können."],
    ["h", "Mou-te heißt: Beweg dich"],
    ["p", "Der Name ist Katalanisch und sagt eigentlich alles: Beweg dich. Nicht stehen bleiben, egal wie. Du kannst laufen, gehen, Rad fahren, inlineskaten oder tanzen. Für die Kleinsten gab es sogar einen eigenen Lauf über 200 Meter. Die Zeit ist dabei Nebensache."],
    ["p", "Genau das hat mir am besten gefallen. Du musst nicht besonders schnell oder besonders fit sein, um dazuzugehören. Es waren unglaublich viele Familien da, und alle haben auf ihre eigene Art mitgemacht."],
    ["h", "Zehn Kilometer auf der Formel-1-Strecke"],
    ["img", "Nummer 170, startklar", "mou-te-philip.webp", 1200, 1500, "small"],
    ["p", "Eine Runde ist knapp 5 Kilometer lang. Für meine Partnerin hieß das: einmal herum. Für mich: das Ganze noch mal."],
    ["p", "Im Fernsehen sieht die Strecke ziemlich flach aus. Zu Fuß merkst du schnell, dass sie das nicht ist. Es geht fast ständig rauf oder runter, und am Ende standen über 100 Höhenmeter auf meiner Uhr. Formel-1-Autos stört das vermutlich weniger als meine Beine."],
    ["p", "Trotzdem: da zu laufen, wo sonst Rennen gefahren werden, vorbei an den Tribünen und über die Zielgerade, das ist einfach richtig cool."],
    ["p", "Und wenn es schwer wird, bist du nicht allein. Alle unterstützen sich gegenseitig und sprechen sich Mut zu, auch wenn man sich noch nie gesehen hat. Aus vielen einzelnen Läuferinnen und Läufern wird so eine Community. Das trägt einen den nächsten Anstieg hoch."],
    ["h", "Viel mehr als ein Lauf"],
    ["p", "Auch neben der Strecke war richtig was los. Es gab Rollstuhlbasketball, Zumba, Hüpfburgen für die Kinder, Stände der Partner und natürlich Essen und Getränke."],
    ["p", "Und dann war da noch der Caga Tió. Falls ihr ihn nicht kennt: Das ist ein Baumstamm mit Gesicht und roter Mütze, und in Katalonien bringt er die Geschenke. Die Kinder füttern ihn in den Tagen vor Weihnachten, dann klopfen sie mit Stöcken auf ihn und singen, bis er etwas hergibt. Klingt verrückt, ist aber eine der schönsten Traditionen hier. Auch beim Mou-te konnten sich die Kinder bei ihm ein Geschenk abholen."],
    ["p", "Organisiert war das alles super: T-Shirt, eigene Startnummer, Gepäckabgabe und nach dem Lauf Bananen, Getränke und Vitamine. Ein großes Dankeschön an das Team der FEM und an alle, die mit angepackt haben. Moltes gràcies!"],
    ["h", "Wofür wir gelaufen sind"],
    ["p", "Rund 12.000 Menschen in Katalonien leben laut FEM mit Multipler Sklerose. Für sie sind wir gelaufen: Der gesamte Erlös fließt in Neurorehabilitation und Forschung. Und das Schönste: Das Spendenziel wurde erreicht."],
    ["p", "Ich nehme von diesem Tag vor allem die Solidarität mit. Über MS wird oft zu wenig gesprochen. Am Sonntag war sie für ein paar Stunden das, was 3.000 Menschen zusammengebracht hat. Das macht Mut."],
    ["a", "Mehr über den Mou-te bei der FEM →", "https://www.fem.es/campanya/mou-te/"],
    ["h", "Noch 42,195 Kilometer"],
    ["p", "Für mich geht es jetzt weiter Richtung 14. März, zum Zurich Marató Barcelona. Meine Spendenseite mit der FEM ist jetzt online. Mein Ziel: 50 € für jeden Kilometer. Ich freue mich über alle, die mich auf dem Weg dorthin begleiten."],
    ["p", "Und falls ihr nächstes Jahr im Dezember in der Nähe von Barcelona seid: Kommt mit zum Mou-te! Ob ihr lauft, geht oder tanzt, ist ganz egal."],
    ["p", "Bis dahin wünsche ich euch schöne Weihnachten. Und nicht vergessen: Mou-te. Beweg dich!"]],
   [["p", "Donde normalmente salen los coches de Fórmula 1, el domingo había unas 3.000 personas, la mayoría con camiseta roja y muchas con gorro de Papá Noel. Y allí en medio, nosotros: mi pareja con 5 kilómetros por delante y yo con 10."],
    ["img", "En la línea de salida del Circuit de Barcelona-Catalunya", "mou-te-start.webp", 1330, 887],
    ["p", "«Mou-te per l'esclerosi múltiple» es la carrera solidaria de la Fundació Esclerosi Múltiple (FEM) en el Circuit de Barcelona-Catalunya, justo antes de Navidad. Ya va por la 26.ª edición. Para nosotros fue la primera, y para Runs for Purpose, el pistoletazo de salida. No podría haber deseado uno más bonito."],
    ["h", "Mou-te significa: muévete"],
    ["p", "El nombre es catalán y lo dice casi todo: muévete. No te quedes quieto, da igual cómo. Puedes correr, caminar, ir en bici, patinar o bailar. Los más pequeños tenían incluso su propia carrera de 200 metros. El tiempo es lo de menos."],
    ["p", "Eso fue lo que más me gustó. No hace falta ser especialmente rápido ni estar especialmente en forma para formar parte de ello. Había muchísimas familias, y cada cual participaba a su manera."],
    ["h", "Diez kilómetros en el circuito de Fórmula 1"],
    ["img", "Dorsal 170, listo para salir", "mou-te-philip.webp", 1200, 1500, "small"],
    ["p", "Una vuelta mide casi 5 kilómetros. Para mi pareja eso significaba una vuelta. Para mí, repetirlo todo otra vez."],
    ["p", "Por la tele, el circuito parece bastante llano. A pie notas enseguida que no lo es. Casi siempre subes o bajas, y al final mi reloj marcaba más de 100 metros de desnivel positivo. Supongo que a los Fórmula 1 les importa menos que a mis piernas."],
    ["p", "Aun así, correr por donde se disputan las carreras, junto a las gradas y por la recta de meta, es una pasada."],
    ["p", "Y cuando cuesta, no estás solo. Todo el mundo se apoya y se da ánimos, aunque no se conozca de nada. Así, muchos corredores sueltos se convierten en una comunidad. Y eso te ayuda a subir la siguiente cuesta."],
    ["h", "Mucho más que una carrera"],
    ["p", "Fuera de la pista también había mucho ambiente: baloncesto en silla de ruedas, zumba, castillos hinchables para los niños, estands de los colaboradores y, por supuesto, comida y bebida."],
    ["p", "Y también estaba el Caga Tió. Por si no lo conocéis: es un tronco con cara y gorro rojo que en Cataluña trae los regalos. Los niños le dan de comer los días antes de Navidad y luego le dan golpes con palos y cantan hasta que suelta algo. Suena a locura, pero es una de las tradiciones más bonitas de aquí. En el Mou-te, los niños también podían recoger un regalo."],
    ["p", "Todo estuvo muy bien organizado: camiseta, dorsal propio, guardarropa y, después de correr, plátanos, bebidas y vitaminas. Muchísimas gracias al equipo de la FEM y a todas las personas que echaron una mano. Moltes gràcies!"],
    ["h", "Por qué corrimos"],
    ["p", "Según la FEM, unas 12.000 personas viven con esclerosis múltiple en Cataluña. Corrimos por ellas: todo lo recaudado se destina a neurorrehabilitación e investigación. Y lo mejor: se alcanzó el objetivo de recaudación."],
    ["p", "De ese día me llevo sobre todo la solidaridad. De la EM se habla muchas veces demasiado poco. El domingo, durante unas horas, fue lo que unió a 3.000 personas. Eso da esperanza."],
    ["a", "Más sobre el Mou-te en la web de la FEM →", "https://www.fem.es/campanya/mou-te/"],
    ["h", "Quedan 42,195 kilómetros"],
    ["p", "Ahora mi camino sigue hacia el 14 de marzo, hacia la Zurich Marató Barcelona. Mi página de donaciones con la FEM ya está abierta. Mi objetivo: 50 € por cada kilómetro. Me alegra cada persona que me acompañe hasta allí."],
    ["p", "Y si el próximo diciembre estáis cerca de Barcelona, ¡venid al Mou-te! Corriendo, caminando o bailando, da igual."],
    ["p", "Hasta entonces, os deseo una feliz Navidad. Y no lo olvidéis: mou-te. ¡Muévete!"]]
  ]},
 {id:'how-i-built-this-website', facet:'ai', min:5,
  date:['18 Dec 2026','18. Dez. 2026','18 dic. 2026'],
  title:["How I built this website with Claude, GitHub and Cloudflare", "Wie ich diese Website mit Claude, GitHub und Cloudflare gebaut habe", "Cómo construí esta web con Claude, GitHub y Cloudflare"],
  teaser:["No agency, no web developer: how this site went from a chat to its own domain, with a preview for every change and security built in from day one.", "Ohne Agentur, ohne Webentwickler: wie diese Seite vom Chat zur eigenen Domain kam, mit einer Vorschau für jede Änderung und Sicherheit vom ersten Tag an.", "Sin agencia ni desarrollador web: cómo esta página pasó de un chat a su propio dominio, con vista previa para cada cambio y seguridad desde el primer día."],
  body:[
   [["p","When I started Runs for Purpose, I wanted one place that tells the whole story: in three languages, with the countdown, the kilometres and the blog. I'm not a web developer. I'm a consultant who likes building things. So I built it the way I build everything in this project: together with Claude."],
    ["h","From a chat to a real website"],
    ["p","It started as a page inside Claude: the design, the texts in English, German and Spanish, Barcelona at sunrise. But a campaign with a QR code on a race shirt needs a proper home: its own domain, reliable hosting and a safe way to change things, even in the middle of marathon training."],
    ["h","The setup: GitHub and Cloudflare, connected to Claude"],
    ["p","All the code lives in a GitHub repository. The website is hosted on Cloudflare, and the domain runsforpurpose.org is registered there too. Both are connected to Claude through connectors. Claude works directly in the repository and guided me through the Cloudflare setup step by step: hosting, domain, my email address and the security settings. Claude explained what each setting does and why it matters. I checked, clicked and decided."],
    ["h","My workflow: preview first, then live"],
    ["p","This is the part I like most, because it is exactly how professional teams work. Claude never changes the live website directly. Every change goes to a staging branch first, and Cloudflare automatically builds a preview of it on its own address. Claude then opens a pull request on GitHub and sends me the preview link."],
    ["p","I look at the preview on my laptop and on my phone. If something is off, I say so in the chat and we fix it. Only when I'm happy do I merge the pull request with one click on GitHub, and shortly after the change is live on runsforpurpose.org. These rules are written into the repository itself, so they apply every time: nothing goes straight to the live site, and I decide what goes live."],
    ["h","Security from day one"],
    ["p","A small website still deserves the basics. With Claude's help I set up two-factor authentication for GitHub, Cloudflare and my email; protection for the live branch, so nothing can be deleted or overwritten; secret scanning, which stops passwords or keys from ending up in the code; DNSSEC and email protection for the domain; and strict security headers that only allow the website's own scripts. The preview is hidden from search engines."],
    ["p","Privacy matters too: no cookies, no tracking, and the fonts are delivered with the website instead of being loaded from Google. Once everything was set up, I disconnected the Cloudflare connector again. Access only when it is needed."],
    ["h","What I learned"],
    ["p","AI didn't replace knowing what I want. It replaced the hours of searching for how to do it. I set the goals and the red lines, Claude did the heavy lifting and explained every step, and every decision stayed with me. The result is a website I understand and can change myself, with a process I would recommend to any small charity or social project."],
    ["p","And if you're reading this, it worked. Thank you for being here. If you'd like to support the run: every kilometre counts."]],
   [["p","Als ich mit Runs for Purpose angefangen habe, wollte ich einen Ort, der die ganze Geschichte erzählt: in drei Sprachen, mit Countdown, Kilometern und Blog. Ich bin kein Webentwickler. Ich bin Berater und baue gern Dinge. Also habe ich die Website so gebaut wie alles in diesem Projekt: zusammen mit Claude."],
    ["h","Vom Chat zur echten Website"],
    ["p","Angefangen hat es als Seite direkt in Claude: das Design, die Texte auf Englisch, Deutsch und Spanisch, Barcelona im Sonnenaufgang. Aber eine Kampagne mit QR-Code auf dem Trikot braucht ein richtiges Zuhause: eine eigene Domain, verlässliches Hosting und einen sicheren Weg, Dinge zu ändern, auch mitten im Marathontraining."],
    ["h","Das Setup: GitHub und Cloudflare, verbunden mit Claude"],
    ["p","Der gesamte Code liegt in einem GitHub-Repository. Gehostet wird die Website bei Cloudflare, und auch die Domain runsforpurpose.org ist dort registriert. Beides ist über Konnektoren mit Claude verbunden. Claude arbeitet direkt im Repository und hat mich Schritt für Schritt durch die Einrichtung bei Cloudflare geführt: Hosting, Domain, meine E-Mail-Adresse und die Sicherheitseinstellungen. Claude hat erklärt, was jede Einstellung macht und warum sie wichtig ist. Ich habe geprüft, geklickt und entschieden."],
    ["h","Mein Workflow: erst die Vorschau, dann live"],
    ["p","Das ist der Teil, den ich am meisten mag, weil er genau so funktioniert wie in professionellen Teams. Claude ändert nie direkt die Live-Website. Jede Änderung landet zuerst auf einem Staging-Branch, und Cloudflare baut daraus automatisch eine Vorschau unter einer eigenen Adresse. Danach legt Claude einen Pull Request auf GitHub an und schickt mir den Link zur Vorschau."],
    ["p","Ich schaue mir die Vorschau auf dem Laptop und auf dem Handy an. Wenn etwas nicht passt, sage ich es im Chat, und wir ändern es. Erst wenn ich zufrieden bin, merge ich den Pull Request mit einem Klick auf GitHub, und kurz darauf ist die Änderung auf runsforpurpose.org live. Diese Regeln stehen im Repository selbst und gelten deshalb jedes Mal: Nichts geht direkt auf die Live-Seite, und was live geht, entscheide ich."],
    ["h","Sicherheit von Anfang an"],
    ["p","Auch eine kleine Website verdient die Grundlagen. Mit Claudes Hilfe habe ich eingerichtet: Zwei-Faktor-Authentifizierung für GitHub, Cloudflare und meine E-Mail; einen Schutz für den Live-Branch, damit nichts gelöscht oder überschrieben werden kann; Secret Scanning, das verhindert, dass Passwörter oder Schlüssel im Code landen; DNSSEC und E-Mail-Schutz für die Domain; und strenge Sicherheits-Header, die nur die eigenen Skripte der Website zulassen. Die Vorschau ist für Suchmaschinen unsichtbar."],
    ["p","Auch Datenschutz gehört dazu: keine Cookies, kein Tracking, und die Schriften werden mit der Website ausgeliefert, statt von Google geladen zu werden. Als alles eingerichtet war, habe ich den Cloudflare-Konnektor wieder getrennt. Zugriff nur, wenn er gebraucht wird."],
    ["h","Was ich gelernt habe"],
    ["p","KI hat nicht ersetzt, dass ich weiß, was ich will. Sie hat die Stunden ersetzt, in denen ich gesucht hätte, wie es geht. Ich habe die Ziele und die roten Linien gesetzt, Claude hat die schwere Arbeit gemacht und jeden Schritt erklärt, und jede Entscheidung lag bei mir. Herausgekommen ist eine Website, die ich verstehe und selbst ändern kann, mit einem Ablauf, den ich jedem kleinen Verein und jedem sozialen Projekt empfehlen würde."],
    ["p","Und wenn du das hier liest, hat es funktioniert. Danke, dass du da bist. Wenn du den Lauf unterstützen möchtest: Jeder Kilometer zählt."]],
   [["p","Cuando empecé Runs for Purpose, quería un lugar que contara toda la historia: en tres idiomas, con la cuenta atrás, los kilómetros y el blog. No soy desarrollador web. Soy consultor y me gusta construir cosas. Así que construí la web como todo en este proyecto: junto con Claude."],
    ["h","De un chat a una web de verdad"],
    ["p","Empezó como una página dentro de Claude: el diseño, los textos en inglés, alemán y castellano, Barcelona al amanecer. Pero una campaña con un código QR en la camiseta necesita una casa de verdad: su propio dominio, un alojamiento fiable y una forma segura de hacer cambios, incluso en plena preparación de la maratón."],
    ["h","La configuración: GitHub y Cloudflare, conectados a Claude"],
    ["p","Todo el código está en un repositorio de GitHub. La web está alojada en Cloudflare, y el dominio runsforpurpose.org también está registrado allí. Ambos están conectados a Claude mediante conectores. Claude trabaja directamente en el repositorio y me guio paso a paso en la configuración de Cloudflare: el alojamiento, el dominio, mi dirección de correo y los ajustes de seguridad. Claude me explicó qué hace cada ajuste y por qué importa. Yo revisé, hice clic y decidí."],
    ["h","Mi flujo de trabajo: primero la vista previa, después en vivo"],
    ["p","Es la parte que más me gusta, porque funciona exactamente como en los equipos profesionales. Claude nunca cambia directamente la web en vivo. Cada cambio va primero a una rama de staging, y Cloudflare crea automáticamente una vista previa en su propia dirección. Después, Claude abre un pull request en GitHub y me envía el enlace a la vista previa."],
    ["p","Miro la vista previa en el portátil y en el móvil. Si algo no encaja, lo digo en el chat y lo cambiamos. Solo cuando estoy contento hago merge del pull request con un clic en GitHub, y poco después el cambio está en vivo en runsforpurpose.org. Estas reglas están escritas en el propio repositorio, así que se aplican siempre: nada va directamente a la web en vivo, y yo decido qué se publica."],
    ["h","Seguridad desde el primer día"],
    ["p","Una web pequeña también merece lo básico. Con la ayuda de Claude configuré la verificación en dos pasos para GitHub, Cloudflare y mi correo; una protección para la rama en vivo, para que nada se pueda borrar ni sobrescribir; el escaneo de secretos, que evita que contraseñas o claves acaben en el código; DNSSEC y protección del correo para el dominio; y cabeceras de seguridad estrictas que solo permiten los scripts propios de la web. La vista previa no aparece en los buscadores."],
    ["p","La privacidad también cuenta: sin cookies, sin seguimiento, y las fuentes se sirven con la propia web en lugar de cargarse desde Google. Cuando todo estuvo configurado, desconecté de nuevo el conector de Cloudflare. Acceso solo cuando hace falta."],
    ["h","Lo que he aprendido"],
    ["p","La IA no sustituyó saber lo que quiero. Sustituyó las horas buscando cómo hacerlo. Yo puse los objetivos y las líneas rojas, Claude hizo el trabajo pesado y me explicó cada paso, y todas las decisiones fueron mías. El resultado es una web que entiendo y que puedo cambiar yo mismo, con un proceso que recomendaría a cualquier pequeña ONG o proyecto social."],
    ["p","Y si estás leyendo esto, ha funcionado. Gracias por estar aquí. Si quieres apoyar la carrera: cada kilómetro cuenta."]]
  ]},
 {id:'why-barcelona', facet:'purpose', soon:true, date:['December','Dezember','Diciembre'],
  title:['Why my first marathon is Barcelona','Warum mein erster Marathon Barcelona ist','Por qué mi primera maratón es Barcelona'],
  teaser:['Germany, Portugal, Spain, and the city that feels like home.','Deutschland, Portugal, Spanien und die Stadt, in der ich mich zu Hause fühle.','Alemania, Portugal, España y la ciudad donde me siento en casa.']},
 {id:'ai-native-setup', facet:'ai', soon:true, date:['December','Dezember','Diciembre'],
  title:['How I set up a charity campaign AI-native','Wie ich eine Spendenkampagne KI-nativ aufgesetzt habe','Cómo monté una campaña solidaria de forma AI-native'],
  teaser:['Context first, then research, outreach and design. The playbook, step by step.','Erst der Kontext, dann Recherche, Partnersuche und Design. Das Playbook, Schritt für Schritt.','Primero el contexto; después la investigación, el contacto con la FEM y el diseño. El método, paso a paso.']},
 {id:'marathon-lab', facet:'ai', soon:true, date:['January','Januar','Enero'],
  title:['Marathon Lab: how I built my own training app','Marathon Lab: wie ich meine eigene Trainings-App gebaut habe','Marathon Lab: cómo construí mi propia app de entrenamiento'],
  teaser:['A Ben Parkes plan, Garmin data via athletedata and MCP, dashboards and an AI coach. The full build story.','Ein Plan von Ben Parkes, Garmin-Daten über athletedata und MCP, Dashboards und ein KI-Coach. Die ganze Geschichte.','Un plan de Ben Parkes, datos de Garmin vía athletedata y MCP, paneles y un coach de IA. Toda la historia.']},
 {id:'project-cockpit', facet:'ai', soon:true, date:['January','Januar','Enero'],
  title:['Claude as my project companion: the cockpit we built','Claude als mein Projekt-Companion: das Cockpit, das wir gebaut haben','Claude como compañero de proyecto: el cockpit que construimos'],
  teaser:['Eight workstreams, three months, one shared plan. How I manage the whole campaign together with Claude, and why we built our own project management app for it.','Acht Workstreams, drei Monate, ein gemeinsamer Plan. Wie ich die ganze Kampagne zusammen mit Claude manage und warum wir dafür eine eigene Projektmanagement-App gebaut haben.','Ocho líneas de trabajo, tres meses, un plan compartido. Cómo gestiono toda la campaña junto con Claude y por qué construimos nuestra propia app de gestión de proyectos.']},
 {id:'thousand-faces', facet:'impact', soon:true, date:['January','Januar','Enero'],
  title:['MS explained: why a thousand faces?','MS erklärt: Warum 1000 Gesichter?','La EM explicada: ¿por qué mil caras?'],
  teaser:['What happens in the body, why every course is different, and what research has already changed.','Was im Körper passiert, warum jeder Verlauf anders ist und was die Forschung schon verändert hat.','Qué ocurre en el cuerpo, por qué cada caso es distinto y qué ha cambiado ya la investigación.']},
 {id:'race-shirt', facet:'purpose', soon:true, date:['February','Februar','Febrero'],
  title:['From prompt to fabric: the race shirt','Vom Prompt zum Stoff: das Trikot','Del prompt a la tela: la camiseta'],
  teaser:['Designing a race shirt with a QR code, and finding someone to make a single one.','Ein Lauftrikot mit QR-Code entwerfen und jemanden finden, der genau eins herstellt.','Diseñar una camiseta de carrera con código QR y encontrar a alguien que haga solo una.']}
];
const ARTS = [
 {t:['I built my charity campaign AI-native','Wie ich meine Spendenkampagne KI-nativ aufgebaut habe','Cómo monté mi campaña solidaria de forma AI-native'], url:null}
];

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const okUrl = u => typeof u === 'string' && u.startsWith('https://');
let lang = 'en', L = 0;
const t = (k, v = {}) => T[k][L].replace(/\{(\w)\}/g, (_, x) => v[x]);
const eur = n => new Intl.NumberFormat(['en-GB','de-DE','es-ES'][L], {style:'currency', currency:'EUR', maximumFractionDigits:0}).format(n);

// photo
$$('.ph').forEach(el => {
  const src = el.classList.contains('avatar') ? CONFIG.avatar : CONFIG.photo;
  if (!src) return;
  const img = new Image(); img.alt = 'Philip in Barcelona, in front of the Arc de Triomf';
  img.onload = () => { el.textContent = ''; el.appendChild(img); };
  img.src = src;
});

// countdown + week
const week = Math.min(15, Math.max(1, Math.floor((Date.now() - PLAN_START) / 864e5 / 7) + 1));
function tick(){
  const s = Math.max(0, (RACE - Date.now()) / 1000);
  $('#cd-d').textContent = Math.floor(s / 86400);
  $('#cd-h').textContent = Math.floor(s % 86400 / 3600);
  $('#cd-m').textContent = Math.floor(s % 3600 / 60);
}
const DAYS = Math.round((new Date(2027, 2, 14) - PLAN_START) / 864e5);
const dayNow = Math.min(DAYS, Math.max(0, Math.floor((Date.now() - PLAN_START) / 864e5)));
$('#sg-t').innerHTML = Array.from({length:15}, (_, i) => `<i class="${i + 1 < week ? 'd' : i + 1 === week ? 'n' : ''}"></i>`).join('');
tick(); setInterval(tick, 30000);

// scene geometry
const blocks = [];
for (let x = 300, i = 0; x < 1200; x += 26, i++) {
  if ((x > 380 && x < 456) || (x > 500 && x < 636) || (x > 690 && x < 780) || (x > 950 && x < 1060)) continue;
  const h = 16 + ((i * 37) % 44);
  blocks.push(`<rect x="${x}" y="${362 - h}" width="22" height="${h}" rx="2"/>`);
}
$('#blocks').innerHTML = blocks.join('');
$('#glories').innerHTML = Array.from({length: 24}, (_, i) => `<circle cx="${710 + (i % 4) * 17}" cy="${222 + Math.floor(i / 4) * 22}" r="3" fill="${i % 3 ? '#ff9a5a' : '#6fb0ff'}"/>`).join('');
$('#hotelarts').innerHTML = Array.from({length: 4}, (_, i) => `<path d="M958 ${210 + i * 38}L996 ${248 + i * 38}M996 ${210 + i * 38}L958 ${248 + i * 38}"/>`).join('');
const route = $('#route'), RL = route.getTotalLength();
const at = f => route.getPointAtLength(Math.min(RL - 40, Math.max(40, RL * f)));
const MARKS = [[0,1],[28,5],[63,10],[DAYS,0]].map(([d, w]) => ({d, w, p: at(d / DAYS)}));
const mp = at(Math.max(.05, dayNow / DAYS));
$('#others').innerHTML = [[.5,'#fff'],[.66,'#0b5cad'],[.8,'#ffc37a']].map(([f, c]) => { const q = at(f); return `<g transform="translate(${q.x} ${q.y}) scale(.8)"><use href="#rn" style="color:${c}"/></g>`; }).join('');
$('#me').setAttribute('transform', `translate(${mp.x} ${mp.y})`);
$('#me-tag').setAttribute('x', mp.x); $('#me-tag').setAttribute('y', mp.y - 82);

// dark pill behind the "Me · week n" label so it stays readable over sea and boats
function fitTag(){
  try {
    const bb = $('#me-tag').getBBox(), px = bb.height * .45, py = bb.height * .12, r = $('#me-bg');
    r.setAttribute('x', bb.x - px); r.setAttribute('y', bb.y - py);
    r.setAttribute('width', bb.width + 2 * px); r.setAttribute('height', bb.height + 2 * py); r.setAttribute('rx', (bb.height + 2 * py) / 2);
  } catch (e) {}
}
window.addEventListener('resize', fitTag);
if (document.fonts) document.fonts.ready.then(fitTag);


// 1000 faces
$('#dots').innerHTML = '<i></i>'.repeat(1000);
const dotEls = $$('#dots i');
let sym = -1;
const hash = n => { n = (n ^ 61) ^ (n >>> 16); n = Math.imul(n, 9); n ^= n >>> 4; n = Math.imul(n, 0x27d4eb2d); return (n ^ (n >>> 15)) >>> 0; };
function paint(){
  dotEls.forEach((d, i) => d.classList.toggle('o', sym < 0 ? hash(i * 7 + 3) % 100 < 7 : hash(i * 31 + sym * 997 + 11) % 100 < 22));
  $('#sym').innerHTML = SYMPTOMS[L].map((s, i) => `<button type="button" aria-pressed="${i === sym}" data-i="${i}">${esc(s)}</button>`).join('');
}
$('#sym').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; sym = sym === i ? -1 : i; paint(); });

// posts
const PAL = {purpose:['#ff6a13','#fff','#1d1515'], training:['#0b5cad','#fff','#ff6a13'], ai:['#fdeee0','#ff6a13','#0b5cad'], impact:['#ffc37a','#1d1515','#ff6a13']};
const art = (p, big) => {
  const [bg, ln, dt] = PAL[p.facet]; const Hh = big ? 240 : 160, seed = p.id.length;
  const dots = Array.from({length: 11}, (_, i) => `<circle cx="${50 + i * 56}" cy="${Hh * .42 + Math.sin(i * 1.3 + seed) * Hh * .2}" r="${5 + (i * seed) % 10}" fill="${dt}" opacity="${i % 3 ? .35 : 1}"/>`).join('');
  return `<svg class="art" viewBox="0 0 640 ${Hh}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="640" height="${Hh}" fill="${bg}"/><circle cx="${480 + seed * 6}" cy="${Hh * .3}" r="${Hh * .32}" fill="#fff" opacity=".18"/>${dots}<path d="M-10 ${Hh * .8}C150 ${Hh * .5} 300 ${Hh * .95} 650 ${Hh * .55}" fill="none" stroke="${ln}" stroke-width="7" stroke-dasharray="1 16" stroke-linecap="round"/></svg>`;
};
const facetName = id => FACETS.find(f => f.id === id).n[L];
const card = (p, feat) => {
  const inner = `${art(p, feat)}<div><span class="meta">${esc(facetName(p.facet))} · ${esc(p.date[L])} · ${p.soon ? t('coming') : t('min', {n: p.min})}</span><h3>${esc(p.title[L])}</h3><p>${esc(p.teaser[L])}</p></div>`;
  return p.soon ? `<div class="post soon">${inner}</div>` : `<a class="post${feat ? ' feat' : ''}" href="#post-${esc(p.id)}">${inner}</a>`;
};
// upcoming posts as a short list instead of full cards, so the blog does not look empty
const upNext = (list) => `<div class="upnext"><h3>${esc(t('upNext'))}</h3><ul>${list.map(p => `<li><span class="meta">${esc(facetName(p.facet))} · ${esc(p.date[L])}</span><b>${esc(p.title[L])}</b></li>`).join('')}</ul></div>`;
let filter = 'all';
function renderBlog(){
  const live = POSTS.filter(p => !p.soon), soon = POSTS.filter(p => p.soon);
  // the pinned post (feat) leads; on the home page the next published post sits beside it, else the outlook
  const pin = live.find(p => p.feat) || live[0], rest = live.filter(p => p !== pin);
  $('#latest').innerHTML = card(pin, true) + (rest.length ? card(rest[0], false) : upNext(soon.slice(0, 4)));
  // filter chips only make sense once there are a few published posts
  const chips = live.length >= 3;
  $('#chips').hidden = !chips;
  $('#chips').innerHTML = chips ? FACETS.map(f => `<button type="button" aria-pressed="${f.id === filter}" data-f="${f.id}">${esc(f.n[L])}</button>`).join('') : '';
  const match = p => !chips || filter === 'all' || p.facet === filter;
  const shown = [pin, ...rest].filter(match), up = soon.filter(match);
  $('#posts').innerHTML = shown.map((p, i) => card(p, i === 0 && p === pin)).join('') + (up.length ? upNext(up).replace('class="upnext"', 'class="upnext wide"') : '');
}
$('#chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { filter = b.dataset.f; renderBlog(); } });


// ---- Legal notice and privacy policy: [en, de, es] ----
const LEGAL_UPDATED = ['18 December 2026', '18. Dezember 2026', '18 de diciembre de 2026'];
function legalHtml(){
  const o = CONFIG.owner;
  const adr = `<address>${esc(o.name)}${o.street ? `<br>${esc(o.street)}<br>${esc(o.city)}<br>${esc(o.country[L])}` : ''}${CONFIG.email ? `<br>${['E-mail','E-Mail','Correo electrónico'][L]}: <a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>` : ''}</address>`;
  const X = [
// ---------- EN ----------
`<h1 id="legal-h">Legal notice &amp; privacy</h1>
<h2>Legal notice</h2>
<p>Contact:</p>${adr}
<p>Responsible for the content: ${esc(o.name)}, contact as above.</p>
<p>Runs for Purpose is a private, non-commercial project. I do not receive any money through this website. Donations are made directly on the donation page of the Fundació Esclerosi Múltiple (FEM) and go entirely to the foundation.</p>
<h3>Liability for links</h3>
<p>This website links to external websites, for example the donation page and social networks. I have no influence on their content; the respective provider is responsible for it. If I become aware of unlawful content, I will remove the link.</p>
<h2>Privacy policy</h2>
<h3>Controller</h3><p>The controller within the meaning of the General Data Protection Regulation (GDPR) is:</p>${adr}
<h3>In short</h3>
<ul><li>No cookies, no tracking, no analytics tools.</li><li>No contact forms, no comments, no newsletter.</li><li>Fonts are hosted on this server; no requests are sent to Google or other font services.</li></ul>
<h3>Hosting and server data</h3>
<p>This website is hosted by Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA. When you open the website, your browser automatically transmits technical data, in particular your IP address, the date and time of the request, the page requested and information about your browser and operating system. This data is needed to deliver the website securely and to protect it against attacks. The legal basis is Art. 6 (1) (f) GDPR; my legitimate interest is the secure and reliable operation of the website. Data may be processed in the USA. Cloudflare is certified under the EU-U.S. Data Privacy Framework. More information: <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">cloudflare.com/privacypolicy</a>.</p>
<h3>Language setting</h3>
<p>When you choose a language, it is saved in your browser’s local storage so the website opens in that language next time. This information stays on your device and is not sent to me. You can delete it at any time in your browser settings.</p>
<h3>Donations and external links</h3>
<p>Donations are not made on this website but on the page of the Fundació Esclerosi Múltiple. If you follow a link to the donation page or to social networks such as LinkedIn or Instagram, the privacy policy of the respective provider applies there.</p>
<h3>Your rights</h3>
<p>You have the right to access, rectification, erasure and restriction of processing of your personal data, the right to data portability and the right to object to processing based on Art. 6 (1) (f) GDPR. You also have the right to lodge a complaint with a data protection supervisory authority.</p>`,
// ---------- DE ----------
`<h1 id="legal-h">Impressum &amp; Datenschutz</h1>
<h2>Impressum</h2>
<p>Kontakt:</p>${adr}
<p>Verantwortlich für den Inhalt: ${esc(o.name)}, Kontakt wie oben.</p>
<p>Runs for Purpose ist ein privates, nicht-kommerzielles Projekt. Über diese Website erhalte ich kein Geld. Spenden erfolgen direkt auf der Spendenseite der Fundació Esclerosi Múltiple (FEM) und gehen vollständig an die Stiftung.</p>
<h3>Haftung für Links</h3>
<p>Diese Website verlinkt auf externe Seiten, zum Beispiel die Spendenseite und soziale Netzwerke. Auf deren Inhalte habe ich keinen Einfluss; verantwortlich ist der jeweilige Anbieter. Werden mir rechtswidrige Inhalte bekannt, entferne ich den Link.</p>
<h2>Datenschutzerklärung</h2>
<h3>Verantwortlicher</h3><p>Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:</p>${adr}
<h3>Kurz gesagt</h3>
<ul><li>Keine Cookies, kein Tracking, keine Analyse-Tools.</li><li>Keine Kontaktformulare, keine Kommentare, kein Newsletter.</li><li>Die Schriften liegen auf diesem Server; es werden keine Anfragen an Google oder andere Schriften-Dienste gesendet.</li></ul>
<h3>Hosting und Server-Daten</h3>
<p>Diese Website wird von Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA, bereitgestellt. Beim Aufruf übermittelt dein Browser automatisch technische Daten, insbesondere deine IP-Adresse, Datum und Uhrzeit des Abrufs, die aufgerufene Seite sowie Informationen zu Browser und Betriebssystem. Diese Daten sind nötig, um die Website sicher auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse ist ein sicherer und zuverlässiger Betrieb der Website. Die Daten können in den USA verarbeitet werden. Cloudflare ist nach dem EU-US Data Privacy Framework zertifiziert. Mehr dazu: <a href="https://www.cloudflare.com/de-de/privacypolicy/" target="_blank" rel="noopener">cloudflare.com/privacypolicy</a>.</p>
<h3>Spracheinstellung</h3>
<p>Wenn du eine Sprache auswählst, wird sie im lokalen Speicher deines Browsers gespeichert, damit die Seite beim nächsten Besuch in dieser Sprache öffnet. Diese Information bleibt auf deinem Gerät und wird nicht an mich übertragen. Du kannst sie jederzeit in den Browser-Einstellungen löschen.</p>
<h3>Spenden und externe Links</h3>
<p>Gespendet wird nicht auf dieser Website, sondern auf der Seite der Fundació Esclerosi Múltiple. Folgst du einem Link zur Spendenseite oder zu sozialen Netzwerken wie LinkedIn oder Instagram, gilt dort die Datenschutzerklärung des jeweiligen Anbieters.</p>
<h3>Deine Rechte</h3>
<p>Du hast das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung deiner personenbezogenen Daten, auf Datenübertragbarkeit sowie das Recht, einer Verarbeitung nach Art. 6 Abs. 1 lit. f DSGVO zu widersprechen. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren.</p>`,
// ---------- ES ----------
`<h1 id="legal-h">Aviso legal y privacidad</h1>
<h2>Aviso legal</h2>
<p>Contacto:</p>${adr}
<p>Responsable del contenido: ${esc(o.name)}, contacto indicado arriba.</p>
<p>Runs for Purpose es un proyecto personal sin ánimo de lucro. No recibo dinero a través de esta web. Las donaciones se realizan directamente en la página de donaciones de la Fundació Esclerosi Múltiple (FEM) y van íntegramente a la fundación.</p>
<h3>Responsabilidad por los enlaces</h3>
<p>Esta web enlaza a sitios externos, por ejemplo la página de donaciones y redes sociales. No tengo influencia sobre su contenido; el responsable es cada proveedor. Si tengo conocimiento de contenidos ilícitos, eliminaré el enlace.</p>
<h2>Política de privacidad</h2>
<h3>Responsable del tratamiento</h3><p>El responsable del tratamiento en el sentido del Reglamento General de Protección de Datos (RGPD) es:</p>${adr}
<h3>En resumen</h3>
<ul><li>Sin cookies, sin seguimiento, sin herramientas de analítica.</li><li>Sin formularios de contacto, comentarios ni boletines.</li><li>Las fuentes tipográficas se alojan en este servidor; no se envían solicitudes a Google ni a otros servicios de fuentes.</li></ul>
<h3>Alojamiento y datos del servidor</h3>
<p>Esta web está alojada por Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, EE. UU. Al abrirla, tu navegador transmite automáticamente datos técnicos, en particular tu dirección IP, la fecha y hora de la solicitud, la página solicitada e información sobre el navegador y el sistema operativo. Estos datos son necesarios para mostrar la web de forma segura y protegerla frente a ataques. La base jurídica es el art. 6.1.f) RGPD; mi interés legítimo es el funcionamiento seguro y fiable de la web. Los datos pueden tratarse en EE. UU. Cloudflare está certificada en el Marco de Privacidad de Datos UE-EE. UU. Más información: <a href="https://www.cloudflare.com/es-es/privacypolicy/" target="_blank" rel="noopener">cloudflare.com/privacypolicy</a>.</p>
<h3>Idioma</h3>
<p>Cuando eliges un idioma, se guarda en el almacenamiento local de tu navegador para que la web se abra en ese idioma la próxima vez. Esta información se queda en tu dispositivo y no se me envía. Puedes borrarla en cualquier momento desde la configuración del navegador.</p>
<h3>Donaciones y enlaces externos</h3>
<p>Las donaciones no se hacen en esta web, sino en la página de la Fundació Esclerosi Múltiple. Si sigues un enlace a la página de donaciones o a redes sociales como LinkedIn o Instagram, allí se aplica la política de privacidad de cada proveedor.</p>
<h3>Tus derechos</h3>
<p>Tienes derecho de acceso, rectificación, supresión y limitación del tratamiento de tus datos personales, derecho a la portabilidad y derecho a oponerte a un tratamiento basado en el art. 6.1.f) RGPD. También puedes presentar una reclamación ante una autoridad de protección de datos.</p>`
  ];
  return X[L] + `<p class="upd">${['Last updated','Stand','Última actualización'][L]}: ${LEGAL_UPDATED[L]}</p>`;
}
// everything that depends on language
const EN = {};
function render(){
  $$('[data-t]').forEach(el => {
    const k = el.dataset.t;
    if (!(k in EN)) EN[k] = el.innerHTML;
    el.innerHTML = L === 0 ? EN[k] : (D[k] ? D[k][L - 1] : EN[k]);
  });
  document.documentElement.lang = lang;
  $$('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang));
  $('#marks').innerHTML = MARKS.map(({d, w, p}) => `<circle cx="${p.x}" cy="${p.y}" r="7" fill="${w ? '#fff' : '#ff6a13'}" stroke="#1d1515" stroke-width="3"/><text class="km" x="${p.x}" y="${p.y + 34}" text-anchor="${d === 0 ? 'start' : w ? 'middle' : 'end'}">${esc(w ? t('wkN', {n: w}) : t('race'))}</text>`).join('');
  $('#pr-t').textContent = t('wkOf', {w: week});
  $('#me-tag').textContent = t('me', {w: week});
  fitTag();
  const km = Math.min(42, Math.floor(CONFIG.raised / 50));
  $('#fund-h').textContent = t('fund', {r: eur(CONFIG.raised), k: km});
  $('#pr-f').textContent = t('fk', {k: km, r: eur(CONFIG.raised)});
  $('#sg-f').innerHTML = Array.from({length:42}, (_, i) => `<i class="${i < km ? 'on' : ''}"></i>`).join('');
  $('#kms').innerHTML = Array.from({length:42}, (_, i) => `<i class="${i < km ? 'on' : ''}"></i>`).join('');
  const live = okUrl(CONFIG.donateUrl);
  $$('.donate-btn').forEach(b => { b.removeAttribute('aria-disabled'); b.textContent = live ? t('now') : t('donate'); });
  const cl = [`<a class="btn or" href="#donate">${live ? t('now') : t('donate')}</a>`, `<button type="button" class="btn ghost share-btn">${t('shareL')}</button>`];
  if (okUrl(CONFIG.linkedin)) cl.push(`<a class="btn ghost" href="${esc(CONFIG.linkedin)}" target="_blank" rel="noopener">${t('follow')}</a>`);
  $$('.cl-links').forEach(el => el.innerHTML = cl.join(''));
  $('#arts').innerHTML = ARTS.map(a => {
    const inner = `<span>${esc(a.t[L])}</span><small>${esc(a.url ? '' : T.coming[L])}</small>`;
    return okUrl(a.url) ? `<a class="art-row" href="${esc(a.url)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="art-row">${inner}</div>`;
  }).join('');
  $$('.share-btn').forEach(b => b.textContent = t('shareL'));
  if (live) $$('.fem-link').forEach(x => { x.href = CONFIG.donateUrl; });
  if (okUrl(CONFIG.donateUrlCa)) $$('.fem-link-ca').forEach(x => { x.href = CONFIG.donateUrlCa; });
  renderDon();
  $('#legal-body').innerHTML = legalHtml();
  paint(); renderBlog();
  if ($('#reader').classList.contains('open')) go();
}
function setLang(l){
  lang = LANGS.includes(l) ? l : 'en'; L = LANGS.indexOf(lang);
  try { localStorage.setItem('rfp-lang', lang); } catch (e) {}
  render();
}
$('#lang').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setLang(b.dataset.l); });

// mobile menu
const navEl = $('nav'), burger = $('#burger');
const closeMenu = () => { navEl.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', navEl.classList.toggle('open')));
$('#menu').addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
document.addEventListener('click', e => { if (navEl.classList.contains('open') && !navEl.contains(e.target)) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

// donate dialog: explains the hand-over to the FEM before leaving the site
const SITE = 'https://runsforpurpose.org/';
const dlg = $('#don');
function renderDon(){
  const g = $('#don-go'), live = okUrl(CONFIG.donateUrl);
  if (live) g.href = CONFIG.donateUrl;
  g.textContent = t('toFem');
  g.hidden = !live; $('#don-sh').hidden = live; $('#don-sh2').hidden = !live;
  $('#don-soon').hidden = live; $('#don-qr').hidden = !live;
  $('#don-wa').href = 'https://wa.me/?text=' + encodeURIComponent(t('shareTxt') + ' ' + SITE);
}
function openDon(){
  closeMenu(); renderDon();
  if (dlg.open) return;
  if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
}
const closeDon = () => { if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open'); };
$('#don-x').addEventListener('click', closeDon);
$('#don-back').addEventListener('click', closeDon);
$('#don-guide').addEventListener('click', closeDon);
dlg.addEventListener('click', e => { if (e.target === dlg) closeDon(); });
$('#don-go').addEventListener('click', e => { if (!okUrl(CONFIG.donateUrl)) { e.preventDefault(); return; } setTimeout(closeDon, 150); });
document.addEventListener('click', e => {
  const a = e.target.closest('a[href="#donate"]');
  if (a) { e.preventDefault(); openDon(); }
});
async function share(b){
  try {
    if (navigator.share) { await navigator.share({title: 'Runs for Purpose', text: t('shareTxt'), url: SITE}); return; }
    await navigator.clipboard.writeText(SITE);
    b.textContent = t('copied'); setTimeout(() => { b.textContent = t('shareL'); }, 2200);
  } catch (e) {}
}
document.addEventListener('click', e => { const b = e.target.closest('.share-btn'); if (b) share(b); });

// routing
const VIEWS = ['home', 'blog', 'ms', 'fem', 'ai', 'about', 'how-to-donate', 'legal'];
let last = null;
function show(v){
  $$('main').forEach(m => m.hidden = m.dataset.view !== v);
  $$('#links a[data-v]').forEach(a => { if (a.dataset.v === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
}
function go(){
  const h = location.hash.slice(1);
  const r = $('#reader');
  const m = h.match(/^post-([a-z0-9-]+)$/);
  const p = m && POSTS.find(x => x.id === m[1] && !x.soon);
  if (p) {
    show('blog');
    $('#r-art').innerHTML = art(p, true);
    $('#r-meta').textContent = `${facetName(p.facet)} · ${p.date[L]}${p.upd ? ' · ' + t('upd', {d: p.upd[L]}) : ''} · ${t('min', {n: p.min})}`;
    $('#r-title').textContent = p.title[L];
    $('#r-body').innerHTML = p.body[L].map(([k, s, src, w, h, size]) => k === 'img' ? `<figure${size === 'small' ? ' class="small"' : ''}><img src="${esc(src)}" width="${w}" height="${h}" alt="${esc(s)}" loading="lazy"><figcaption>${esc(s)}</figcaption></figure>` : k === 'a' ? `<p><a class="more" href="${okUrl(src) ? esc(src) : '#'}" target="_blank" rel="noopener">${esc(s)}</a></p>` : k === 'h' ? `<h3>${esc(s)}</h3>` : `<p>${esc(s)}</p>`).join('');
    if (!r.classList.contains('open')) { r.classList.add('open'); r.scrollTop = 0; document.body.style.overflow = 'hidden'; $('#r-close').focus(); }
    last = 'post'; return;
  }
  r.classList.remove('open'); document.body.style.overflow = '';
  if (h === 'donate' || h === 'race') { show('home'); $(h === 'race' ? '#race' : '#fund').scrollIntoView({block:'start'}); last = 'home'; if (h === 'donate') openDon(); return; }
  if (h === 'why') { show('about'); $('#why').scrollIntoView({block:'start'}); last = 'about'; return; }
  const v = VIEWS.includes(h) ? h : h === 'human-ai' ? 'ai' : 'home';
  const wasPost = last === 'post';
  show(v);
  if (!(wasPost && v === 'blog')) window.scrollTo(0, 0);
  last = v;
}
$('#r-close').addEventListener('click', () => { location.hash = 'blog'; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#reader').classList.contains('open')) location.hash = 'blog'; });
window.addEventListener('hashchange', go);

// start
let saved = null;
try { saved = localStorage.getItem('rfp-lang'); } catch (e) {}
const nav = (navigator.language || 'en').toLowerCase();
setLang(saved || (nav.startsWith('de') ? 'de' : nav.startsWith('es') || nav.startsWith('ca') ? 'es' : 'en'));
go();
}
