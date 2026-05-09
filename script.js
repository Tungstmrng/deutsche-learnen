// ========================
// COURSE DATA
// ========================

const courseData = {
  1: {
    id: 1,
    title: "Urlaub und Reisen",
    subtitle: "Meine Reiseerlebnisse",
    level: "A2",
    lesson: {
      sections: [
        {
          title: "Grammatik: Partizip II",
          content: `
            <p>Das Partizip II brauchen wir für die Zeitform Perfekt (Vergangenheit). Die meisten Verben bilden das Partizip II mit ge- am Anfang.</p>
            </p>ge + Verb-stamm + -t / -en</p>
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>Jerman</th>
                  <th>Indonesia</th>
                  <th>Beispiel</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>gemacht</td><td>melakukan/membuat</td><td>Ich habe Urlaub <strong>gemacht</strong>.</td></tr>
                <tr><td>gegangen</td><td>pergi (jalan kaki)</td><td>Du bist nach Hause <strong>gegangen</strong>.</td></tr>
                <tr><td>geflogen</td><td>terbang (pesawat)</td><td>Er ist nach Berlin <strong>geflogen</strong>.</td></tr>
                <tr><td>gegessen</td><td>makan</td><td>Sie hat Pizza <strong>gegessen</strong>.</td></tr>
                <tr><td>getrunken</td><td>minum</td><td>Es hat Wasser <strong>getrunken</strong>.</td></tr>
                <tr><td>besucht</td><td>mengunjungi</td><td>Wir haben Museen <strong>besucht</strong>.</td></tr>
                <tr><td>gespielt</td><td>bermain</td><td>Ihr habt Fußball <strong>gespielt</strong>.</td></tr>
                <tr><td>gelernt</td><td>belajar</td><td>Sie haben Deutsch <strong>gelernt</strong>.</td></tr>
                <tr><td>gereist</td><td>bepergian</td><td>Sie sind viel <strong>gereist</strong>.</td></tr>
              </tbody>
            </table>
          `
        },
        {
          title: "Verb 'sein' und 'haben' konjugation",
          content: `
            <p>Im Perfekt brauchen wir immer ein Hilfsverb: haben oder sein.</p>
            <p>Das Hilfsverb steht auf Position 2 im Satz. Das Partizip II steht ganz am Ende.</p>
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>Pronomen</th>
                  <th>sein / haben</th>
                  <th>Beispiel</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>ich</td><td>bin / habe</td><td>Ich <strong>bin</strong> müde. / Ich <strong>habe</strong> Pizza gegessen.</td></tr>
                <tr><td>du</td><td>bist / hast</td><td>Du <strong>bist</strong> schön. / Du <strong>hast</strong> Fotos gemacht.</td></tr>
                <tr><td>er/sie/es</td><td>ist / hat</td><td>Er <strong>ist</strong> groß. / Er <strong>hat</strong> ein Buch gelesen.</td></tr>
                <tr><td>wir</td><td>sind / haben</td><td>Wir <strong>sind</strong> glücklich. / Wir <strong>haben</strong> Museen besucht.</td></tr>
                <tr><td>ihr</td><td>seid / habt</td><td>Ihr <strong>seid</strong> fleißig. / Ihr <strong>habt</strong> Fußball gespielt.</td></tr>
                <tr><td>sie/Sie</td><td>sind / haben</td><td>Sie <strong>sind</strong> nett. / Sie <strong>haben</strong> viel gelacht.</td></tr>
              </tbody>
            </table>
          `
        },
        {
          title: "Wichtige Sätze im Urlaub",
          content: `
            <h3>Nach Informationen fragen</h3>
            <div class="example-box">
              <p class="example-german">Wo warst du?</p>
              <p class="example-indo">Ich bin nach...</p>
            </div>
            <div class="example-box">
              <p class="example-german">Wie war das Wetter?</p>
              <p class="example-indo">Das Wetter war...</p>
            </div>
            <div class="example-box">
              <p class="example-german">Mit wem?</p>
              <p class="example-indo">Ich bin mit...</p>
            </div>
            <div class="example-box">
              <p class="example-german">Wie lange?</p>
              <p class="example-indo">Ich war... Tage dort.</p>
            </div>
            
            <h3>Dialogbeispiel</h3>
            <div class="example-box">
              <p class="example-german">Lukas: Hallo Sarah! Wo warst du im Urlaub?</p>
              <p class="example-german">Sarah: Hallo Lukas! Ich bin nach Deutschland geflogen. Ich war in Berlin.</p>
              <p class="example-german">Lukas: Toll! Mit wem bist du gereist?</p>
              <p class="example-german">Sarah: Ich bin mit meiner Familie gereist. Wir hatten viel Spaß.</p>
              <p class="example-german">Lukas: Was hast du dort gemacht?</p>
              <p class="example-german">Sarah: Ich habe viele Museen besucht und Currywurst gegessen.</p>
              <p class="example-german">Lukas: Wie lange bist du dort geblieben?</p>
              <p class="example-german">Sarah: Ich bin eine Woche dort geblieben. Das Wetter war super!</p>
            </div>
          `
        }
      ],
      vocabulary: [
        { german: "der Urlaub, die Urlaube", indonesian: "Liburan" },
        { german: "die Reise, die Reisen", indonesian: "Perjalanan" },
        { german: "das Reiseziel, die Reiseziele", indonesian: "Tujuan Wisata" },
        { german: "die Fahrkarte, die Fahrkarten", indonesian: "Tiket (Kereta/Bus)" },
        { german: "der Reisepass, die Reisepässe", indonesian: "Paspor" },
        { german: "das Hotel, die Hotels", indonesian: "Hotel" },
        { german: "der Strand, die Strände", indonesian: "Pantai" },
        { german: "die Sehenswürdigkeit, die Sehenswürdigkeiten", indonesian: "Objek Wisata" },
        { german: "der Koffer, die Koffer", indonesian: "Koper" },
        { german: "das Flugzeug, die Flugzeuge", indonesian: "Pesawat" },
        { german: "die Postkarte, die Postkarten", indonesian: "Kartu Pos" },
        { german: "das Souvenir, die Souvenirs", indonesian: "Oleh-Oleh" }
      ]
    },
    practice: [
      {
        question: "Letzten Sommer ____ ich nach Deutschland gereist.",
        options: ["habe", "bin", "bist", "sind"],
        correct: 1,
        explanation: "reisen ist eine Ortsveränderung (A → B). Deshalb nutzt man sein."
      },
      {
        question: "Wir sind eine Woche in Berlin ____.",
        options: ["geblieben", "gebleibt", "bleiben", "bliebt"],
        correct: 0,
        explanation: "bleiben ist eine Ausnahme. Es ist keine Bewegung, aber nutzt immer sein."
      },
      {
        question: "Ich ____ dort viele Fotos gemacht.",
        options: ["bin", "bist", "habe", "hat"],
        correct: 2,
        explanation: "machen ist eine normale Aktivität ohne Bewegung. Deshalb nutzt man haben."
      },
      {
        question: "Wir ____ viele Sehenswürdigkeiten besucht.",
        options: ["haben", "sind", "seid", "habt"],
        correct: 0,
        explanation: "besuchen hat keine Ortsveränderung des Subjekts. Man nutzt immer haben."
      },
      {
        question: "Wie ____ das Wetter in Deutschland?",
        options: ["ist", "war", "hat", "bin"],
        correct: 1,
        explanation: "Für das Wetter in der Vergangenheit nutzt man meistens war (Präteritum von sein)."
      }
    ],
    video: {
      youtubeId: "p8nJSKWnmxY?si=vsmRRyCm_HewyY0K",
      title: "Deutsch Lernen - Urlaub und Reisen",
      description: "Lernvideo: Urlaub und Reisen für Anfänger"
    }
  },
  2: {
    id: 2,
    title: "Mein Traumzimmer",
    subtitle: "Wo ist mein Laptop?",
    level: "A2",
    lesson: {
      sections: [
        {
          title: "Wichtige Grammatik: Wechselpräpositionen (Wo? + Dativ)",
          content: `
            <p>Wenn wir die Position von Möbeln beschreiben, benutzen wir den Dativ.</p>
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>Präpositionen</th>
                  <th>Bedeutung</th>
                  <th>Beispiel</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>an</td><td>Pada/Di (nempel vertikal)</td><td>Das Poster hängt <strong>an</strong> der Wand.</td>
                <tr><td>auf</td><td>Di atas (nempel horizontal)</td><td>Das Buch liegt <strong>auf</strong> dem Tisch.</td>
                <tr><td>hinter</td><td>Di belakang</td><td>Der Stuhl steht <strong>hinter</strong> dem Schreibtisch.</td>
                <tr><td>in</td><td>Di dalam</td><td>Die Kleidung ist <strong>im (in dem)</strong> Schrank.</td>
                <tr><td>neben</td><td>Di samping</td><td>Die Lampe steht <strong>neben</strong> dem Bett.</td>
                <tr><td>über</td><td>Di atas (menggantung)</td><td>Die Lampe hängt <strong>über</strong> dem Tisch.</td>
                <tr><td>unter</td><td>Di bawah</td><td>Der Teppich liegt <strong>unter</strong> dem Bett.</td>
                <tr><td>vor</td><td>Di depan</td><td>Ein Sessel steht <strong>vor</strong> dem Fernseher.</td>
                <tr><td>zwischen</td><td>Di antara</td><td>Das Regal steht <strong>zwischen</strong> der Tür und dem Fenster.</td>
              </tbody>
            </table>
          `
        },
        {
          title: "Wichtig: Artikel im Dativ",
          content: `
            <p>Um die Frage "Wo?" zu beantworten, ändern sich die Artikel so:</p>
            <div class="example-box">
              <p class="example-german">der (maskulin) & das (netral) -> dem</p>
              <p class="example-german">die (feminin) -> der</p>
              <p class="example-german">die (plural) -> den</p>
              <p class="example-german">Im Dativ Plural bekommt das Nomen zusätzlich die Endung "-n".</p>
            </div>
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>Genus</th>
                  <th>Nominativ</th>
                  <th>Dativ</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>maskulin</td><td><strong>der</strong> Schrank</td><td><strong>dem</strong> Schrank</td></tr>
                <tr><td>feminin</td><td><strong>das</strong> Bett</td><td><strong>dem</strong> Bett</td></tr>
                <tr><td>neutral</td><td><strong>die</strong> Lampe</td><td><strong>der</strong> Lampe</td></tr>
                <tr><td>plural</td><td><strong>die</strong> Bücher</td><td><strong>den</strong> Büchern</td></tr>
              </tbody>
            </table>
          `
        },
        {
          title: "Wichtige Tipps: Positionsverben",
          content: `
            <h3></h3>
            <div class="example-box">
              <p class="example-german">Benutze "stehen" für Möbelstücke, die auf Füßen stehen oder vertikal sind.</p>
              <p class="example-indo">Beispiel: Der Schrank steht neben der Tür.</p>
            </div>
            <div class="example-box">
              <p class="example-german">Benutze "liegen" für flache Dinge und "hängen" für Dinge an der Wand.</p>
              <p class="example-indo">Beispiel: Der Teppich liegt auf dem Boden & das Bild hängt an der Wand.</p>
            </div>
            
            <h3>Möbel im Zimmer</h3>
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>Möbelstück</th>
                  <th>Position</th>
                  <th>Beispiel</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Bett</td><td>in der Ecke</td><td>Das <strong>Bett</strong> steht <strong>in der Ecke.</strong></td></tr>
                <tr><td>Schreibtisch</td><td>an der Wand</td><td><strong>Der Schreibtisch</strong> steht <strong>an der Wand.</strong></td></tr>
                <tr><td>Poster</td><td>über dem Bett</td><td><strong>Das Poster</strong> hängt <strong>über dem Bett.</strong></td></tr>
                <tr><td>Teppich</td><td>unter dem Tisch</td><td><strong>Der Teppich</strong> liegt <strong>unter dem Tisch.</strong></td></tr>
              </tbody>
            </table> 
          `   
        }
      ],
      vocabulary: [
        { german: "das Bett, die Betten", indonesian: "Tempat Tidur" },
        { german: "der Schrank, die Schränke", indonesian: "Lemari" },
        { german: "der Schreibtisch, die Schreibtische", indonesian: "Meja Tulis" },
        { german: "der Stuhl, die Stühle", indonesian: "Kursi" },
        { german: "das Regal, die Regale", indonesian: "Rak" },
        { german: "der Sessel, die Sessel", indonesian: "Kursi Lengan" },
        { german: "die Lampe, die Lampen", indonesian: "Lampu" },
        { german: "der Teppich, die Teppiche", indonesian: "Karpet" },
        { german: "das Bild, die Bilder", indonesian: "Gambar/Foto" },
        { german: "der Spiegel, die Spiegel", indonesian: "Cermin" },
        { german: "die Pflanze, die Pflanzen", indonesian: "Tanaman" },
        { german: "das Fenster, die Fenster", indonesian: "Jendela" }
      ]
    },
    practice: [
      {
        question: "Wo ist das Kopfkissen? Es ________ auf dem Bett.",
        options: ["steht", "liegt", "hängt", "sitzt"],
        correct: 1,
        explanation: "Ein Kissen ist flach und hat eine horizontale Position. Deshalb benutzt man 'liegen'."
      },
      {
        question: "Die Lampe ist an. Sie steht auf ________ Nachttisch.",
        options: ["der", "den", "dem", "die"],
        correct: 2,
        explanation: "'Nachttisch' ist maskulin (der). Nach der Präposition 'auf' (Wo?) folgt der Dativ, also wird 'der' zu 'dem'."
      },
      {
        question: "Ich habe viele Kleider. Sie sind ________ Kleiderschrank.",
        options: ["auf dem", "im", "an dem", "über dem"],
        correct: 1,
        explanation: "Kleidung befindet sich im Inneren (in + dem = im) des Schrankes."
      },
      {
        question: "An der Wand ________ ein großes Poster.",
        options: ["hängt", "liegt", "steht", "ist"],
        correct: 0,
        explanation: "Ein Poster ist an einer vertikalen Fläche befestigt. Dafür verwendet man das Verb 'hängen'."
      },
      {
        question: "Das Regal steht zwischen ________ Tür und dem Fenster.",
        options: ["dem", "den", "der", "die"],
        correct: 2,
        explanation: "'Tür' ist feminin (die). Im Dativ (nach 'zwischen') verändert sich der Artikel 'die' zu 'der'."
      }
    ],
    video: {
      youtubeId: "2ok24MpdIks?si=w1dDDD-4FrqbxLsQ",
      title: "Belajar Angka dalam Bahasa Jerman",
      description: "Video tutorial lengkap tentang angka dan cara menyatakan waktu dalam Bahasa Jerman."
    }
  },
  3: {
    id: 3,
    title: "Berufe und Zukunft",
    subtitle: "Was willst du werden?",
    level: "A2",
    lesson: {
      sections: [
        {
          title: "Verben: Berufe und Zukunft",
          content: `
            <p>Hier sind Verben, die oft im Zusammenhang mit Berufen und der Zukunft benutzt werden:</p>
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>Infinitiv</th>
                  <th>Bedeutung</th>
                  <th>Beispiel</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>arbeiten</td><td>Bekerja</td><td>Ich <strong>arbeite</strong> als Lehrer.</td></tr>
                <tr><td>werden</td><td>Menjadi</td><td>Ich <strong>werde</strong> Ingenieur.</td></tr>
                <tr><td>planen</td><td>Merencanakan</td><td>Ich <strong>plane</strong> meine Zukunft.</td></tr>
                <tr><td>studieren</td><td>Kuliah / Belajar</td><td>Er <strong>studiert</strong> Medizin.</td></tr>
                <tr><td>lernen</td><td>belajar (keahlian)</td><td>Sie <strong>lernt</strong> Deutsch für den Job..</td></tr>
                <tr><td>helfen</td><td>Membantu</td><td>Ärzte <strong>helfen</strong> kranken Menschen.</td></tr>
                <tr><td>verdienen</td><td>Menghasilkan (Uang)</td><td>Er <strong>verdient</strong> viel Geld.</td></tr>
                <tr><td>suchen</td><td>Mencari</td><td>Ich <strong>suche</strong> eine Stelle als Koch.</td></tr>
              </tbody>
            </table>
          `
        },
        {
          title: "Modalverben: müssen & wollen",
          content: `
            <p>Modalverben verändern die Bedeutung des Satzes. 
            In einem Satz mit Modalverben steht das Modalverb auf Position 2 und das Hauptverb im Infinitiv am Satzende.</p>
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>Personalpronomen</th>
                  <th>müssen (Notwendigkeit)</th>
                  <th>wollen (Absicht/Plan)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>ich</td><td>muss</td><td>will</td></tr>
                <tr><td>du</td><td>musst</td><td>willst</td></tr>
                <tr><td>er/sie/es</td><td>muss</td><td>will</td></tr>
                <tr><td>wir</td><td>müssen</td><td>wollen</td></tr>
                <tr><td>ihr</td><td>müsst</td><td>wollt</td></tr>
                <tr><td>Sie / sie</td><td>müssen</td><td>wollen</td></tr>
              </tbody>
            </table>
            <p><strong>Merke:</strong> Bei Modalverben sind die Formen für „ich“ und „er/sie/es“ immer identisch.</p>
            <div class="example-box">
              <p><strong>Wichtige Tipps:</strong> </p>
              <p><strong>wollen:</strong> Benutzen Sie „wollen“ für feste Pläne oder einen starken Willen.</p>
              <p><strong>müssen</strong>: Benutzen Sie „müssen“, wenn etwas obligatorisch oder eine Pflicht ist.</p>
            </div>
          `
        },
        {
          title: "Satzstruktur (Satzbau)",
          content: `
            <p>Das Modalverb wird konjugiert, das zweite Verb bleibt unverändert am Ende.</p>
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>Position 1</th>
                  <th>Position 2 (Modalverb)</th>
                  <th>Mittelfeld</th>
                  <th>Satzende (Infinitiv)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>ich</td><td>will</td><td>später als Arzt</td><td>arbeiten.</td></tr>
                <tr><td>wir</td><td>wollen</td><td>das Formular</td><td>ausfüllen.</td></tr>
                <tr><td>Sie</td><td>müssen</td><td>Informatik</td><td>studieren.</td></tr>
              </tbody>
            </table>
          `
        },
        {
          title: "Trennbare Verben (Berufskontext)",
          content: `
            <p>Im Deutschen haben einige Verben Vorsilben, die am Ende des Satzes stehen:</p>
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>Infinitiv</th>
                  <th>Bedeutung</th>
                  <th>konjugation</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>ausfüllen</td><td>mengisi (formulir)</td><td>Ich <strong>fülle</strong> das Formular <strong>aus</strong>.</td></tr>
                <tr><td>vorstellen</td><td>memperkenalkan</td><td>Ich <strong>stelle</strong> mich im Interview <strong>vor</strong>.</td></tr>
                <tr><td>anfangen</td><td>mulai (kerja)</td><td>Die Arbeit <strong>fängt</strong> um 8 Uhr <strong>an</strong>.</td></tr>
                <tr><td>aufhören</td><td>berhenti/selesai</td><td>Er <strong>hört</strong> um 17 Uhr mit der Arbeit <strong>auf</strong>.</td></tr>
                <tr><td>vorbereiten</td><td>mempersiapkan</td><td>Sie <strong>bereitet</strong> die Präsentation <strong>vor</strong>.</td></tr>
              </tbody>
            </table>
            <div class="example-box">
              <p><strong>Merke:</strong> Das Präfix (<strong>aus, vor, an, auf</strong>) steht am Ende des Satzes!</p>
            </div>
          `
        },
        {
          title: "Beispiele für Zukunftspläne",
          content: `
            <h3>Meine Zukunftspläne</h3>
            <div class="example-box">
              <p class="example-german">Nach dem Abitur studiere ich Medizin.</p>
            </div>
            <div class="example-box">
              <p class="example-german">Ich möchte als Architekt bei einer Firma arbeiten.</p>
            </div>
            <div class="example-box">
              <p class="example-german">Morgen stelle ich mich bei der Firma vor.</p>
            </div>
            <div class="example-box">
              <p class="example-german">Ich bereite meine Bewerbung sorgfältig vor.</p>
            </div>
            <div class="example-box">
              <p class="example-german">Mein Traumberuf ist Programmierer bei Google.</p>
            </div>
            <div class="example-box">
              <p class="example-german">Ich verdiene später mein eigenes Geld.</p>
            </div>
          `
        }
      ],
      vocabulary: [
        { german: "der Arzt / die Ärztin", indonesian: "Dokter" },
        { german: "der Lehrer / die Lehrerin", indonesian: "Guru" },
        { german: "der Programmierer / die Programmiererin", indonesian: "Programmer" },
        { german: "der Ingenieur / die Ingenieurin", indonesian: "Insinyur" },
        { german: "der Koch / die Köchin", indonesian: "Koki" },
        { german: "der Polizist / die Polizistin", indonesian: "Polisi" },
        { german: "der Friseur / die Friseurin", indonesian: "Tukang Cukur" },
        { german: "der Pilot / die Pilotin", indonesian: "Pilot" },
        { german: "der Verkäufer / die Verkäuferin", indonesian: "Penjual" },
        { german: "der Künstler / die Künstlerin", indonesian: "Seniman" },
        { german: "der Architekt / die Architektin", indonesian: "Arsitek" },
        { german: "der Tierarzt / die Tierarztin", indonesian: "Dokter Hewan" }
      ]
    },
    practice: [
      {
        question: "Mein Bruder interessiert sich für Technik. Er möchte später ________ werden.",
        options: ["Arzt", "Lehrer", "Ingenieur", "Friseur"],
        correct: 2,
        explanation: "Ein Ingenieur arbeitet mit Technik. Ein Arzt hilft kranken Menschen und ein Lehrer arbeitet in der Schule."
      },
      {
        question: "Ein Programmierer arbeitet meistens ________.",
        options: ["im Krankenhaus", "im Büro oder im Home-Office", "in der Schule", "in der Werkstatt"],
        correct: 1,
        explanation: "Das ist der normale Arbeitsplatz für diesen Beruf. Programmierer brauchen nur einen Computer und einen Schreibtisch."
      },
      {
        question: "Ich habe morgen ein Vorstellungsgespräch. Ich ________ mich heute intensiv darauf ________.",
        options: ["stelle ... vor", "fange ... an", "bereite ... vor", "setze ... fort"],
        correct: 2,
        explanation: "„Vorbereiten“ ist ein trennbares Verb. Man muss vor einem Interview lernen und planen, das ist eine Vorbereitung."
      },
      {
        question: "Der Bewerber nimmt einen Stift und ________ das Formular ________.",
        options: ["stellt ... vor", "bereitet ... vor", "hört ... auf", "füllt ... aus"],
        correct: 3,
        explanation: "Man benutzt einen Stift, um Informationen in ein Dokument zu schreiben. Das nennt man „ausfüllen“."
      },
      {
        question: "Ich brauche einen Job. Deshalb ________ ich jetzt eine Stelle als Programmierer.",
        options: ["werde", "suche", "helfe", "studiere"],
        correct: 1,
        explanation: "Wenn man einen Job braucht, dann „sucht“ man eine Stelle. „Werden“ oder „studieren“ passt hier grammatikalisch nicht zum Kontext."
      }
    ],
    video: {
      youtubeId: "Bmr2IuKZ_Pk?si=6IKWkVY2cKPSh8Z1",
      title: "Tagesablauf - Rutinitas Harian dalam Bahasa Jerman",
      description: "Video pembelajaran tentang cara mendeskripsikan aktivitas sehari-hari dalam Bahasa Jerman."
    }
  },
  4: {
    id: 4,
    title: "Digitales Lebens",
    subtitle: "Technik im Alltag",
    level: "A2",
    lesson: {
      sections: [
        {
          title: "Verben: Digitales Leben",
          content: `
            <p>Hier sind Verben, die wir jeden Tag im Internet und mit dem Smartphone benutzen:</p>
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>Infinitiv</th>
                  <th>Bedeutung</th>
                  <th>Beispiel</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>nutzen</td><td>menggunakan</td><td>Ich nutze soziale Medien jeden Tag.</td></tr>
                <tr><td>hochladen</td><td>mengunggah (upload)</td><td>Sie lädt ein Foto auf Instagram hoch.</td></tr>
                <tr><td>teilen</td><td>berbagi (share)</td><td>Er teilt ein interessantes Video.</td></tr>
                <tr><td>löschen</td><td>menghapus</td><td>Ich lösche alte Nachrichten.</td></tr>
                <tr><td>speichern</td><td>menyimpan (save)</td><td>Bitte speichern Sie das Dokument.</td></tr>
                <tr><td>surfen</td><td>berselancar</td><td>Ich surfe oft im Internet.</td></tr>
                <tr><td>posten</td><td>memposting</td><td>Er postet ein Bild von seinem Urlaub.</td></tr>
                <tr><td>chatten</td><td>mengobrol (chat)</td><td>Wir chatten oft über WhatsApp.</td></tr>
              </tbody>
            </table>
          `
        },
        {
          title: "Digitales Leben (Ekspresi Digital)",
          content: `
            <h3>Online-Ausdrücke</h3>
            <div class="example-box">
              <p class="example-german">Wie ist das WLAN-Passwort??</p>
              <p class="example-indo">Apa kata sandi Wi-Fi-nya?</p>
            </div>
            <div class="example-box">
              <p class="example-german">Ich schicke dir den Link.</p>
              <p class="example-indo">Saya kirimkan tautannya ke kamu.</p>
            </div>
            <div class="example-box">
              <p class="example-german">Kannst du das Dokument hochladen?</p>
              <p class="example-indo">Bisa tolong unggah dokumennya?</p>
            </div>
            <div class="example-box">
              <p class="example-german">Ich habe die App schon heruntergeladen.</p>
              <p class="example-indo">Saya sudah mengunduh aplikasinya.</p>
            </div>
            <div class="example-box">
              <p class="example-german">Folge mir auf Instagram!</p>
              <p class="example-indo">Ikuti (follow) saya di Instagram!</p>
            </div>
            <div class="example-box">
              <p class="example-german">Schreib mir eine WhatsApp-Nachricht.</p>
              <p class="example-indo">Tulis/kirim saya pesan WhatsApp.</p>
            </div>
          `
        },
        {
          title: "Nebensätze: weil & dass",
          content: `
            <p>In Nebensätzen mit „weil“ und „dass“ steht das konjugierte Verb immer am Satzende.</p>
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>Konjunktion</th>
                  <th>Funktion</th>
                  <th>Beispiel (Sie-Form)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>weil</td><td>Drückt einen Grund aus (Kausal) / Menyatakan alasan (karena)</td><td>Ich nutze Google, <strong>weil</strong> Informationen <strong>brauchen.</strong></td></tr>
                <tr><td>dass</td><td>Leitet eine Aussage oder Ergänzung ein / Menyatakan pernyataan/berita (bahwa)</td><td>Ich glaube, <strong>dass</strong> Technik unser Leben <strong>verbessert.</strong></td></tr>
              </tbody>
            </table>
          `
        },
        {
          title: "Vergleich: Hauptsatz vs. Nebensatz",
          content: `
            <p>Achten Sie auf die Position des Verbs:</p>
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>Satztyp</th>
                  <th>Struktur</th>
                  <th>Verbposition</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Hauptsatz</td><td>Ich <strong>suche</strong> Informationen im Internet.</td><td>Position 2</td></tr>
                <tr><td>Nebensatz mit „weil“</td><td>..., weil ich Informationen im Internet <strong>suche</strong>.</td><td><strong>Satzende</strong></td></tr>
                <tr><td>Nebensatz mit „dass“</td><td>..., dass ich Informationen im Internet <strong>suche</strong>.</td><td><strong>Satzende</strong></td></tr>
              </tbody>
            </table>
            <p><strong>Merke:</strong> Wenn es <strong>ein Modalverb</strong> gibt (z. B. müssen, möchten, können), steht das Modalverb ganz <strong>am Ende</strong>, direkt nach dem Infinitiv.</p>
          `
        },
         {
          title: "Beispielsätze im digitalen Kontext",
          content: `
            <h3>Weitere Beispiele für die Verwendung in der Sie-Form:</h3>
            <div class="example-box">
              <p class="example-german">weil: „Sie lernen Deutsch online, weil Sie in Deutschland arbeiten möchten.“</p>
            </div>
            <div class="example-box">
              <p class="example-german">weil: „Ich lösche die App, weil ich sie nicht mehr nutze.“</p>
            </div>
            <div class="example-box">
              <p class="example-german">dass: „Glauben Sie, dass soziale Medien gefährlich sind?“</p>
            </div>
            <div class="example-box">
              <p class="example-german">dass: „Ich finde es gut, dass wir fast überall WLAN haben.“</p>
            </div>
          `
        },
        {
          title: "Trennbare Verben (Digitaler Kontext)",
          content: `
            <p>Viele Verben im digitalen Leben haben Präfixe, die am Ende des Satzes stehen:</p>
            <table class="grammar-table">
              <thead>
                <tr>
                  <th>Infinitiv</th>
                  <th>Bedeutung</th>
                  <th>Beispiel</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>anmelden</td><td>masuk/log in</td><td>Ich <strong>melde</strong> mich bei Facebook <strong>an.</strong></td></tr>
                <tr><td>abmelden</td><td>keluar/log out</td><td>Vergiss nicht, dich <strong>ab</strong>zu<strong>melden.</strong></td></tr>
                <tr><td>herunterladen</td><td>mengunduh (download)</td><td>Ich <strong>lade</strong> eine App <strong>herunter.</strong></td></tr>
                <tr><td>einschalten</td><td>menyalakan (device)</td><td>Er <strong>schaltet</strong> den Computer <strong>ein.</strong></td></tr>
                <tr><td>ausschalten</td><td>mematikan</td><td>Wir <strong>schalten</strong> nachts das WLAN <strong>aus.</strong></td></tr>
                <tr><td>ausmachen</td><td>mematikan (device)</td><td>Ich <strong>mache</strong> das Handy vor dem Schlafen <strong>aus.</strong></td></tr>
                <tr><td>ausfüllen</td><td>mengisi (online form)</td><td>Der Nutzer <strong>füllt</strong> das Profil online <strong>aus.</strong></td></tr>
                <tr><td>anklicken</td><td>mengklik</td><td><strong>Klicken</strong> Sie den Link in der E-Mail <strong>an.</strong></td></tr>
              </tbody>
            </table>
            <p><strong>Merke:</strong> Das Präfix (<strong>an, ab, herunter, ein, aus</strong>) steht am Ende des Satzes!</p>
          `
        }
      ],
      vocabulary: [
        { german: "der Supermarkt", indonesian: "supermarket" },
        { german: "die Bäckerei", indonesian: "toko roti" },
        { german: "die Metzgerei", indonesian: "toko daging" },
        { german: "kaufen", indonesian: "membeli" },
        { german: "bezahlen", indonesian: "membayar" },
        { german: "der Preis", indonesian: "harga" },
        { german: "billig", indonesian: "murah" },
        { german: "teuer", indonesian: "mahal" },
        { german: "das Geld", indonesian: "uang" },
        { german: "die Kasse", indonesian: "kasir" },
        { german: "der Einkaufswagen", indonesian: "troli belanja" },
        { german: "die Tüte", indonesian: "kantong" }
      ]
    },
    practice: [
      {
        question: "Ich nutze das Internet jeden Tag, weil ich viele Informationen für die Arbeit ____.",
        options: ["brauche", "brauchen", "brauche ich", " ich brauche"],
        correct: 0,
        explanation: "In einem Nebensatz mit „weil“ steht das konjugierte Verb ganz am Ende."
      },
      {
        question: "Glauben Sie, ____ man im Internet vorsichtig sein muss?",
        options: ["weil", "denn", "dass", "aber"],
        correct: 2,
        explanation: "„Dass“ wird verwendet, um eine Aussage oder Meinung einzuleiten."
      },
      {
        question: "Können Sie bitte die Datei auf Ihrem Computer ____?",
        options: ["hochladen", "laden hoch", "hochgeladen", "laden"],
        correct: 0,
        explanation: "Nach dem Modalverb „können“ steht der Infinitiv am Satzende. Bei trennbaren Verben bleibt das Wort im Infinitiv zusammen."
      },
      {
        question: "Ich denke, dass Sie das Passwort sofort ____.",
        options: ["ändern müssen", "müssen ändern", "ändern", "geändert müssen"],
        correct: 0,
        explanation: "In einem „dass“-Satz mit Modalverb steht das Modalverb (müssen) ganz am Ende, hinter dem Infinitiv (ändern).."
      },
      {
        question: "Melden Sie sich bitte nach der Sitzung ____, damit Ihr Konto sicher bleibt.",
        options: ["an", "aus", "auf", "ab"],
        correct: 3,
        explanation: "Das Verb ist „abmelden“ (log out), was wichtig für die Sicherheit des Kontos ist."
      }
    ],
    video: {
      youtubeId: "yNM8-Fq0xaM?si=cS8G0xye2Nkj1eEb",
      title: "Einkaufen - Berbelanja dalam Bahasa Jerman",
      description: "Video tutorial tentang percakapan dan kosakata berbelanja dalam Bahasa Jerman."
    }
  }
};

// ========================
// GLOBAL STATE
// ========================

let currentChapter = null;
let quizState = {
  currentQuestion: 0,
  score: 0,
  answered: false,
  selectedOption: null,
  completed: false
};

// ========================
// UTILITY FUNCTIONS
// ========================

function getUrlParameter(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

function speakGerman(text) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = 0.9;
    speechSynthesis.speak(utterance);
  } else {
    alert('Text-to-speech tidak didukung di browser ini.');
  }
}

// ========================
// NAVIGATION
// ========================

function initNavigation() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
}

// ========================
// TABS
// ========================

function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;

      // Update active button
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update active content
      tabContents.forEach(content => {
        content.classList.remove('active');
        if (content.id === `${targetTab}-tab`) {
          content.classList.add('active');
        }
      });
    });
  });
}

// ========================
// CHAPTER PAGE
// ========================

function loadChapter() {
  const chapterId = parseInt(getUrlParameter('id')) || 1;
  currentChapter = courseData[chapterId];

  if (!currentChapter) {
    window.location.href = 'index.html';
    return;
  }

  // Update page title
  document.title = `${currentChapter.title} - Deutsch Lernen`;

  // Update hero
  document.getElementById('chapterBadge').textContent = `Kapitel ${currentChapter.id}`;
  document.getElementById('chapterTitle').textContent = currentChapter.title;
  document.getElementById('chapterSubtitle').textContent = currentChapter.subtitle;

  // Setup navigation buttons
  setupChapterNavigation(chapterId);

  // Load content
  loadLessonContent();
  loadQuiz();
  loadVideo();
}

function setupChapterNavigation(chapterId) {
  const prevBtn = document.getElementById('prevChapterBtn');
  const nextBtn = document.getElementById('nextChapterBtn');

  if (chapterId > 1) {
    prevBtn.href = `chapter.html?id=${chapterId - 1}`;
    prevBtn.style.opacity = '1';
    prevBtn.style.pointerEvents = 'auto';
  } else {
    prevBtn.style.opacity = '0.5';
    prevBtn.style.pointerEvents = 'none';
  }

  if (chapterId < 4) {
    nextBtn.href = `chapter.html?id=${chapterId + 1}`;
    nextBtn.style.opacity = '1';
    nextBtn.style.pointerEvents = 'auto';
  } else {
    nextBtn.style.opacity = '0.5';
    nextBtn.style.pointerEvents = 'none';
  }
}

// ========================
// LESSON CONTENT
// ========================

function loadLessonContent() {
  const container = document.getElementById('lessonContent');
  if (!container || !currentChapter) return;

  let html = '';

  // Add lesson sections
  currentChapter.lesson.sections.forEach(section => {
    html += `
      <div class="lesson-section">
        <h2>${section.title}</h2>
        ${section.content}
      </div>
    `;
  });

  // Add vocabulary section
  html += `
    <div class="lesson-section">
      <h2>Wortschatz</h2>
      <p>Klicke auf das Lautsprecher-Symbol, um die Aussprache zu hören.</p>
      <div class="vocab-grid">
        ${currentChapter.lesson.vocabulary.map(item => `
          <div class="vocab-item">
            <div class="vocab-text">
              <span class="vocab-german">${item.german}</span>
              <span class="vocab-indo">${item.indonesian}</span>
            </div>
            <button class="vocab-speak-btn" onclick="speakGerman('${item.german.replace(/'/g, "\\'")}')" aria-label="Aussprache anhören.">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
              </svg>
            </button>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  container.innerHTML = html;
}

// ========================
// QUIZ
// ========================

function loadQuiz() {
  // Reset quiz state
  quizState = {
    currentQuestion: 0,
    score: 0,
    answered: false,
    selectedOption: null,
    completed: false
  };

  renderQuiz();
}

function renderQuiz() {
  const container = document.getElementById('quizContainer');
  if (!container || !currentChapter) return;

  if (quizState.completed) {
    renderQuizResults();
    return;
  }

  const questions = currentChapter.practice;
  const current = questions[quizState.currentQuestion];
  const progress = ((quizState.currentQuestion) / questions.length) * 100;

  let html = `
    <div class="quiz-header">
      <span class="quiz-progress">Soal ${quizState.currentQuestion + 1} dari ${questions.length}</span>
      <span class="quiz-score">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
        ${quizState.score} poin
      </span>
    </div>
    <div class="progress-bar">
      <div class="progress-fill" style="width: ${progress}%"></div>
    </div>
    <div class="quiz-question">
      <h3>${current.question}</h3>
      <div class="quiz-options">
        ${current.options.map((option, index) => {
          let classes = 'quiz-option';
          if (quizState.answered) {
            classes += ' disabled';
            if (index === current.correct) {
              classes += ' correct';
            } else if (index === quizState.selectedOption) {
              classes += ' incorrect';
            }
          } else if (index === quizState.selectedOption) {
            classes += ' selected';
          }
          
          return `
            <div class="${classes}" onclick="selectOption(${index})" data-index="${index}">
              <span class="option-letter">${String.fromCharCode(65 + index)}</span>
              <span class="option-text">${option}</span>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  if (quizState.answered) {
    html += `
      <div class="quiz-explanation">
        <h4>die Erklärung</h4>
        <p>${current.explanation}</p>
      </div>
    `;
  }

  html += `
    <div class="quiz-actions">
      ${!quizState.answered ? `
        <button class="btn btn-secondary" onclick="selectOption(null)" disabled>Antwort wählen</button>
        <button class="btn btn-primary" onclick="submitAnswer()" ${quizState.selectedOption === null ? 'disabled' : ''}>
          Antworten
        </button>
      ` : `
        <button class="btn btn-secondary" onclick="loadQuiz()">Übung wiederholen</button>
        <button class="btn btn-primary" onclick="nextQuestion()">
          ${quizState.currentQuestion < questions.length - 1 ? 'Weiter' : 'das Ergebnis'}
        </button>
      `}
    </div>
  `;

  container.innerHTML = html;
}

function selectOption(index) {
  if (quizState.answered) return;
  quizState.selectedOption = index;
  renderQuiz();
}

function submitAnswer() {
  if (quizState.selectedOption === null || quizState.answered) return;

  const current = currentChapter.practice[quizState.currentQuestion];
  if (quizState.selectedOption === current.correct) {
    quizState.score += 20;
  }
  quizState.answered = true;
  renderQuiz();
}

function nextQuestion() {
  const questions = currentChapter.practice;
  
  if (quizState.currentQuestion < questions.length - 1) {
    quizState.currentQuestion++;
    quizState.answered = false;
    quizState.selectedOption = null;
    renderQuiz();
  } else {
    quizState.completed = true;
    renderQuizResults();
  }
}

function renderQuizResults() {
  const container = document.getElementById('quizContainer');
  if (!container) return;

  const totalQuestions = currentChapter.practice.length;
  const maxScore = totalQuestions * 20;
  const percentage = Math.round((quizState.score / maxScore) * 100);

  let message = '';
  let icon = '';

  if (percentage >= 80) {
    message = 'Ausgezeichnet! Du beherrschst dieses Thema schon sehr gut!';
    icon = '🎉';
  } else if (percentage >= 60) {
    message = 'Gut gemacht! Dein Verständnis ist schon ganz gut.';
    icon = '👍';
  } else {
    message = 'Mach weiter! Versuch bitte, das Thema noch einmal zu lernen und wiederhole diese Übung.';
    icon = '💪';
  }

  container.innerHTML = `
    <div class="quiz-results">
      <div class="results-icon">${icon}</div>
      <h2>Übung abgeschlossen!</h2>
      <div class="results-score">${quizState.score}/${maxScore}</div>
      <p class="results-message">${message}</p>
      <div class="quiz-actions" style="justify-content: center;">
        <button class="btn btn-secondary" onclick="loadQuiz()">Übung wiederholen<button>
        <a href="index.html#chapters" class="btn btn-primary">Zurück zur Startseite</a>
      </div>
    </div>
  `;
}

// ========================
// VIDEO
// ========================

function loadVideo() {
  const container = document.getElementById('videoContainer');
  if (!container || !currentChapter) return;

  const video = currentChapter.video;

  container.innerHTML = `
    <div class="video-wrapper">
      <iframe 
        src="https://www.youtube.com/embed/${video.youtubeId}" 
        title="${video.title}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
        allowfullscreen
      ></iframe>
    </div>
    <div class="video-info">
      <h3>${video.title}</h3>
      <p>${video.description}</p>
    </div>
  `;
}

// ========================
// INITIALIZATION
// ========================

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();

  // Check if we're on the chapter page
  if (document.querySelector('.chapter-page')) {
    initTabs();
    loadChapter();
  }
});
