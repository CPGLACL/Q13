/* Aufgaben des Adventskalenders "Normalverteilung" (Q13, LehrplanPLUS Bayern)
   Mathe wird mit \( ... \) (inline) und \[ ... \] (abgesetzt) geschrieben (KaTeX).
   Alle Zahlenwerte wurden nachgerechnet (siehe README.md). */
(function () {
  const r = String.raw;
  const SQ2PI = Math.sqrt(2 * Math.PI);
  const phi = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * SQ2PI);

  const CHAPTERS = [
    { id: 1, title: "Stetige und diskrete Zufallsgrößen", short: "Stetig & diskret", ab: "AB 12", color: "#c0392b" },
    { id: 2, title: "Die Gauß'sche Glockenfunktion", short: "Glockenfunktion", ab: "AB 13", color: "#1e8449" },
    { id: 3, title: "Die Normalverteilung", short: "Normalverteilung", ab: "AB 14", color: "#1f618d" },
    { id: 4, title: "Die Sigma-Regeln", short: "Sigma-Regeln", ab: "AB 14 Sigma", color: "#b9770e" }
  ];

  const LEVELS = {
    1: { name: "Basis", afb: "Anforderungsbereich I", stars: "★☆☆" },
    2: { name: "Fortgeschritten", afb: "Anforderungsbereich II", stars: "★★☆" },
    3: { name: "Experte", afb: "Anforderungsbereich III", stars: "★★★" }
  };

  const P_HINT = "Ergebnis als Dezimalzahl (z. B. 0,123) oder in Prozent (z. B. 12,3 %)";

  const TASKS = [
    /* ===================== KAPITEL 1 ===================== */
    {
      id: 1, ch: 1, level: 1,
      title: "Diskret oder stetig?",
      intro: r`<p>Auf dem Weihnachtsmarkt begegnen dir viele Zufallsgrößen. Entscheide jeweils, ob die Zufallsgröße <b>diskret</b> oder <b>stetig</b> ist.</p>`,
      parts: [
        { label: "a)", q: r`X: Anzahl der Sechsen beim 20-maligen Würfeln an der Losbude`, type: "mc", options: ["diskret", "stetig"], correct: 0 },
        { label: "b)", q: r`X: Füllmenge eines Glühweinbechers in ml (exakt gemessen, z. B. 201,374… ml)`, type: "mc", options: ["diskret", "stetig"], correct: 1 },
        { label: "c)", q: r`X: Anzahl der Würfe beim Dosenwerfen, bis zum ersten Mal alle Dosen fallen`, type: "mc", options: ["diskret", "stetig"], correct: 0 },
        { label: "d)", q: r`X: Wartezeit am Karussell (ungerundet)`, type: "mc", options: ["diskret", "stetig"], correct: 1 },
        { label: "e)", q: r`X: Körpergröße eines Kindes am Kinderkarussell, auf ganze Zentimeter gerundet`, type: "mc", options: ["diskret", "stetig"], correct: 0 }
      ],
      hints: [
        r`Diskret heißt: Man kann die möglichen Werte <b>abzählen</b> (endlich viele oder „durchnummerierbar“ wie 1, 2, 3, …).`,
        r`Stetig heißt: <b>Jeder</b> Wert aus einem Intervall ist möglich, also auch Werte wie 3,14159…`,
        r`Achte auf das Wort <b>„gerundet“</b>: Durch Runden wird aus einer Messgröße eine Größe mit abzählbar vielen Werten.`
      ],
      solution: r`
<ol class="steps">
<li><b>a) diskret:</b> Es kommen nur die Werte \( 0, 1, 2, \dots, 20 \) in Frage, also endlich viele.</li>
<li><b>b) stetig:</b> Die Füllmenge kann jeden Wert aus einem Intervall annehmen (z. B. aus \( [190;\,210] \)). Zwischen zwei möglichen Werten liegen immer unendlich viele weitere.</li>
<li><b>c) diskret:</b> Mögliche Werte sind \( 1, 2, 3, \dots \). Das sind zwar unendlich viele, aber man kann sie <i>abzählen</i> (durchnummerieren) – wie die natürlichen Zahlen.</li>
<li><b>d) stetig:</b> Eine ungerundete Zeit kann jeden Wert aus einem Intervall annehmen, z. B. 2,718… Minuten.</li>
<li><b>e) diskret:</b> Die Körpergröße selbst wäre stetig. Durch das <b>Runden</b> auf ganze Zentimeter sind aber nur noch die Werte …, 110, 111, 112, … möglich.</li>
</ol>
<p class="merke"><b>Merke:</b> Zählen → meist diskret. Messen (ungerundet) → stetig.</p>`,
      reward: { type: "confetti" }
    },
    {
      id: 2, ch: 1, level: 1,
      title: "Warten auf den Christkindlmarkt-Bus",
      intro: r`<p>Der Shuttlebus zum Christkindlmarkt fährt alle 15 Minuten. Lena kommt zu einem zufälligen Zeitpunkt an der Haltestelle an. Die Zufallsgröße \( X \) beschreibt ihre Wartezeit in Minuten. Jede Wartezeit aus \( [0;\,15] \) ist „gleich wahrscheinlich“; die Dichtefunktion \( f \) ist daher auf \( [0;\,15] \) konstant.</p>`,
      plot: {
        xmin: -1, xmax: 17, ymin: 0, ymax: 0.1, xticks: [0, 5, 10, 15], yticks: [0.02, 0.04, 0.06, 0.08],
        fns: [{ fn: (x) => (x >= 0 && x <= 15 ? 1 / 15 : 0), color: "#c0392b" }],
        xlabel: "x (min)", ylabel: "f(x)"
      },
      parts: [
        { label: "a)", q: r`Bestimme den Funktionswert \( f(x) \) für \( x \in [0;\,15] \).`, type: "num", ans: 1 / 15, tol: 0.0007, hint: "z. B. als Bruch 1/15 oder als Dezimalzahl" },
        { label: "b)", q: r`Berechne die Wahrscheinlichkeit, dass Lena höchstens 4 Minuten warten muss.`, type: "num", ans: 4 / 15, tol: 0.003, hint: P_HINT },
        { label: "c)", q: r`Wie groß ist die Wahrscheinlichkeit, dass Lena <b>genau</b> 5 Minuten warten muss?`, type: "mc", options: [r`\( \tfrac{1}{15} \)`, r`\( \tfrac{5}{15} \)`, r`\( 0 \)`, r`\( \tfrac{1}{3} \)`], correct: 2 }
      ],
      hints: [
        r`Die gesamte Fläche unter dem Graphen einer Dichtefunktion ist immer <b>1</b>.`,
        r`Die Fläche unter einer konstanten Funktion ist ein Rechteck: Breite · Höhe. Hier ist die Breite 15.`,
        r`Wahrscheinlichkeiten sind Flächeninhalte: \( P(0 \le X \le 4) = \int_0^4 f(x)\,dx \).`,
        r`Wie breit ist ein „Rechteck“ über einem einzelnen Punkt?`
      ],
      solution: r`
<ol class="steps">
<li><b>a)</b> Die Fläche unter dem Graphen muss 1 sein. Das Rechteck hat die Breite 15, also gilt
\[ 15 \cdot f(x) = 1 \quad\Rightarrow\quad f(x) = \tfrac{1}{15} \approx 0{,}0667. \]</li>
<li><b>b)</b> Die Wahrscheinlichkeit ist der Flächeninhalt über \( [0;\,4] \):
\[ P(X \le 4) = \int_0^4 \tfrac{1}{15}\,dx = \left[\tfrac{x}{15}\right]_0^4 = \tfrac{4}{15} \approx 0{,}267 = 26{,}7\,\%. \]</li>
<li><b>c)</b> Bei einer stetigen Zufallsgröße ist die Wahrscheinlichkeit für einen einzelnen Wert immer 0:
\[ P(X = 5) = \int_5^5 \tfrac{1}{15}\,dx = 0. \]
Anschaulich: Das „Rechteck“ über dem Punkt 5 hat die Breite 0. (Natürlich wartet Lena <i>ungefähr</i> 5 Minuten – aber <i>genau</i> 5,000000… Minuten passiert praktisch nie.)</li>
</ol>`,
      reward: { type: "joke", text: "Warum war das Mathebuch an Weihnachten so traurig? – Es hatte schon wieder viel zu viele Aufgaben unter dem Baum." }
    },
    {
      id: 3, ch: 1, level: 2,
      title: "Der Lebkuchenhaus-Bausatz",
      intro: r`<p>Die Bauzeit (in Stunden) für einen Lebkuchenhaus-Bausatz wird durch die stetige Zufallsgröße \( X \) mit Werten aus \( [0;\,4] \) und der Dichtefunktion
\[ f(x) = k \cdot x\,(4 - x), \qquad k > 0, \]
beschrieben.</p>`,
      parts: [
        { label: "a)", q: r`Bestimme den Wert von \( k \).`, type: "num", ans: 3 / 32, tol: 0.0005, hint: "Bruch (z. B. 3/7) oder Dezimalzahl" },
        { label: "b)", q: r`Berechne die Wahrscheinlichkeit, dass jemand höchstens eine Stunde braucht.`, type: "num", ans: 5 / 32, tol: 0.002, hint: P_HINT },
        { label: "c)", q: r`Bestimme die erwartete Bauzeit \( E(X) \) in Stunden.`, type: "num", ans: 2, tol: 0.01, hint: "in Stunden" }
      ],
      hints: [
        r`Eine Dichtefunktion erfüllt \( \int_0^4 f(x)\,dx = 1 \). Damit erhältst du eine Gleichung für \( k \).`,
        r`Multipliziere zuerst aus: \( x(4-x) = 4x - x^2 \). Eine Stammfunktion ist \( 2x^2 - \tfrac{x^3}{3} \).`,
        r`Für b) gilt \( P(X \le 1) = \int_0^1 f(x)\,dx \).`,
        r`Für c): Der Graph von \( f \) ist eine nach unten geöffnete Parabel mit Nullstellen 0 und 4. Wo liegt ihre Symmetrieachse? Alternativ: \( E(X) = \int_0^4 x \cdot f(x)\,dx \).`
      ],
      solution: r`
<ol class="steps">
<li><b>a) Normierung:</b> Die Gesamtfläche muss 1 sein.
\[ \int_0^4 k(4x - x^2)\,dx = k\left[2x^2 - \tfrac{x^3}{3}\right]_0^4 = k\left(32 - \tfrac{64}{3}\right) = k \cdot \tfrac{32}{3} \overset{!}{=} 1 \]
\[ \Rightarrow\; k = \tfrac{3}{32} = 0{,}09375. \]
Außerdem gilt \( f(x) \ge 0 \) für \( x \in [0;\,4] \), also ist \( f \) wirklich eine Dichtefunktion.</li>
<li><b>b)</b>
\[ P(X \le 1) = \tfrac{3}{32}\left[2x^2 - \tfrac{x^3}{3}\right]_0^1 = \tfrac{3}{32}\left(2 - \tfrac{1}{3}\right) = \tfrac{3}{32} \cdot \tfrac{5}{3} = \tfrac{5}{32} \approx 0{,}156. \]
Etwa 15,6 % der Bastler sind also nach höchstens einer Stunde fertig.</li>
<li><b>c)</b> Der Graph von \( f \) ist symmetrisch zur Geraden \( x = 2 \) (Mitte der Nullstellen 0 und 4). Bei einer symmetrischen Dichte liegt der Erwartungswert auf der Symmetrieachse: \( E(X) = 2 \).<br>
Rechnerisch: \( E(X) = \int_0^4 x \cdot \tfrac{3}{32}(4x - x^2)\,dx = \tfrac{3}{32}\left[\tfrac{4x^3}{3} - \tfrac{x^4}{4}\right]_0^4 = \tfrac{3}{32}\left(\tfrac{256}{3} - 64\right) = \tfrac{3}{32} \cdot \tfrac{64}{3} = 2. \)</li>
</ol>
<p class="ergebnis">Die erwartete Bauzeit beträgt 2 Stunden.</p>`,
      reward: { type: "motif", emoji: "🎄", name: "Weihnachtsbaum", text: "Du hast den Weihnachtsbaum für deine Sammlung freigeschaltet!" }
    },
    {
      id: 4, ch: 1, level: 2,
      title: "Plätzchen auf der Waage",
      intro: r`<p>Die Abweichung der Masse eines Vanillekipferls vom Sollgewicht (in Gramm) wird durch die stetige Zufallsgröße \( X \) mit Werten aus \( [-1;\,1] \) und der Dichtefunktion
\[ f(x) = \tfrac{15}{16}\,(1 - x^2)^2 \]
modelliert.</p>`,
      parts: [
        { label: "a)", q: r`Bestimme den Erwartungswert \( \mu = E(X) \).`, type: "num", ans: 0, tol: 0.001, hint: "in Gramm" },
        { label: "b)", q: r`Berechne die Standardabweichung \( \sigma \) von \( X \).`, type: "num", ans: Math.sqrt(1 / 7), tol: 0.002, hint: "auf 3 Dezimalen" },
        { label: "c)", q: r`Berechne die Wahrscheinlichkeit, dass ein Kipferl um höchstens 0,5 g vom Sollgewicht abweicht.`, type: "num", ans: 0.79296875, tol: 0.002, hint: P_HINT }
      ],
      hints: [
        r`Ist der Graph von \( f \) symmetrisch? Setze \( -x \) ein und vergleiche mit \( f(x) \).`,
        r`Varianz einer stetigen Zufallsgröße: \( \sigma^2 = \int_a^b (x-\mu)^2 \cdot f(x)\,dx \). Mit \( \mu = 0 \) wird das zu \( \int_{-1}^{1} x^2 f(x)\,dx \).`,
        r`Multipliziere aus: \( (1-x^2)^2 = 1 - 2x^2 + x^4 \).`,
        r`„Höchstens 0,5 g Abweichung“ bedeutet \( -0{,}5 \le X \le 0{,}5 \).`
      ],
      solution: r`
<ol class="steps">
<li><b>a)</b> Es gilt \( f(-x) = \tfrac{15}{16}(1-(-x)^2)^2 = f(x) \). Der Graph ist also achsensymmetrisch zur y-Achse, daher gilt \( \mu = E(X) = 0 \).<br>
Im Sachzusammenhang: Im Mittel haben die Kipferl genau das Sollgewicht.</li>
<li><b>b)</b> Varianz mit \( \mu = 0 \):
\[ \sigma^2 = \int_{-1}^{1} x^2 \cdot \tfrac{15}{16}(1 - 2x^2 + x^4)\,dx = \tfrac{15}{16}\int_{-1}^{1} (x^2 - 2x^4 + x^6)\,dx \]
\[ = \tfrac{15}{16}\left[\tfrac{x^3}{3} - \tfrac{2x^5}{5} + \tfrac{x^7}{7}\right]_{-1}^{1} = \tfrac{15}{16} \cdot 2\left(\tfrac{1}{3} - \tfrac{2}{5} + \tfrac{1}{7}\right) = \tfrac{15}{16} \cdot \tfrac{16}{105} = \tfrac{1}{7}. \]
\[ \sigma = \sqrt{\tfrac{1}{7}} \approx 0{,}378 \text{ g}. \]</li>
<li><b>c)</b>
\[ P(-0{,}5 \le X \le 0{,}5) = \tfrac{15}{16}\left[x - \tfrac{2x^3}{3} + \tfrac{x^5}{5}\right]_{-0{,}5}^{0{,}5} = \tfrac{15}{16} \cdot 2 \cdot \left(0{,}5 - \tfrac{0{,}25}{3} + \tfrac{0{,}03125}{5}\right) \approx 0{,}793. \]
Tipp: Mit dem WTR kannst du das Integral auch direkt berechnen lassen.</li>
</ol>
<p class="ergebnis">Etwa 79,3 % der Kipferl weichen um höchstens 0,5 g vom Sollgewicht ab.</p>`,
      reward: { type: "fact", text: "Carl Friedrich Gauß (1777–1855) soll schon als Grundschüler die Zahlen von 1 bis 100 blitzschnell addiert haben: 50 Paare mit der Summe 101 ergeben 5050." }
    },
    {
      id: 5, ch: 1, level: 3,
      title: "Schneeflocken auf dem Tablett",
      intro: r`<p>Auf ein rundes Plätzchentablett mit Radius 5 dm fallen Schneeflocken. Jede Stelle des Tabletts wird mit gleicher Wahrscheinlichkeit getroffen. Die Zufallsgröße \( X \) beschreibt den Abstand einer Flocke vom Mittelpunkt (in dm).</p>
<p>Leite zuerst (wie beim Regentropfen-Beispiel) die kumulative Verteilungsfunktion \( F(x) = P(X \le x) \) und die Dichtefunktion \( f \) her.</p>`,
      parts: [
        { label: "a)", q: r`Berechne die Wahrscheinlichkeit, dass eine Flocke höchstens 2,5 dm vom Mittelpunkt entfernt landet.`, type: "num", ans: 0.25, tol: 0.002, hint: P_HINT },
        { label: "b)", q: r`Bestimme den Radius \( m \) des Kreises um den Mittelpunkt, in den genau die Hälfte aller Flocken fällt.`, type: "num", ans: 5 / Math.SQRT2, tol: 0.01, hint: "in dm, auf 2 Dezimalen" },
        { label: "c)", q: r`Berechne den Erwartungswert \( E(X) \).`, type: "num", ans: 10 / 3, tol: 0.01, hint: "in dm, auf 2 Dezimalen" },
        { label: "d)", q: r`Welche Aussage ist richtig?`, type: "mc", options: [
          r`Die Dichtefunktion ist konstant, weil jede Stelle gleich wahrscheinlich ist.`,
          r`Die Dichte wächst linear mit \( x \), weil weiter außen liegende Kreisringe mehr Fläche haben.`,
          r`Der Erwartungswert liegt bei 2,5 dm, also genau in der Mitte.`], correct: 1 }
      ],
      hints: [
        r`\( P(X \le x) \) = Anteil der Fläche des Kreises mit Radius \( x \) an der Fläche des Tabletts.`,
        r`\( F(x) = \dfrac{\pi x^2}{\pi \cdot 5^2} = \dfrac{x^2}{25} \). Die Dichte erhältst du durch Ableiten: \( f(x) = F'(x) \).`,
        r`Für b) löse \( F(m) = 0{,}5 \).`,
        r`Für c): \( E(X) = \int_0^5 x \cdot f(x)\,dx \).`
      ],
      solution: r`
<ol class="steps">
<li><b>Modellierung:</b> Die Flocke landet im Kreis mit Radius \( x \) mit der Wahrscheinlichkeit „günstige Fläche durch Gesamtfläche“:
\[ F(x) = P(X \le x) = \frac{\pi x^2}{\pi \cdot 25} = \frac{x^2}{25}, \quad x \in [0;\,5]. \]
Die Dichtefunktion ist die Ableitung: \( f(x) = F'(x) = \tfrac{2x}{25} \). Kontrolle: \( \int_0^5 \tfrac{2x}{25}dx = \tfrac{25}{25} = 1 \). ✓</li>
<li><b>a)</b> \( P(X \le 2{,}5) = F(2{,}5) = \tfrac{6{,}25}{25} = 0{,}25. \)<br>
Obwohl 2,5 dm der halbe Radius ist, landet nur ein Viertel der Flocken dort – der innere Kreis hat nur ein Viertel der Fläche.</li>
<li><b>b)</b> \( F(m) = \tfrac{m^2}{25} = 0{,}5 \;\Rightarrow\; m^2 = 12{,}5 \;\Rightarrow\; m = \sqrt{12{,}5} = \tfrac{5}{\sqrt{2}} \approx 3{,}54 \) dm (die negative Lösung entfällt).</li>
<li><b>c)</b>
\[ E(X) = \int_0^5 x \cdot \tfrac{2x}{25}\,dx = \tfrac{2}{25}\left[\tfrac{x^3}{3}\right]_0^5 = \tfrac{2}{25} \cdot \tfrac{125}{3} = \tfrac{10}{3} \approx 3{,}33 \text{ dm}. \]</li>
<li><b>d)</b> Richtig ist die zweite Aussage: \( f(x) = \tfrac{2x}{25} \) wächst linear. Jede <i>Stelle</i> ist gleich wahrscheinlich, aber ein Kreisring weiter außen enthält mehr Stellen (mehr Fläche) als ein gleich breiter Ring innen.</li>
</ol>`,
      reward: { type: "snow", text: "Es schneit! Genieße den Schnee – jede Flocke landet irgendwo zwischen 0 und 5 dm. ❄️" }
    },
    {
      id: 6, ch: 1, level: 3,
      title: "Die Lebkuchen-Toleranz",
      intro: r`<p>Die Abweichung der Länge eines Lebkuchens vom Sollmaß (in cm) wird durch die stetige Zufallsgröße \( X \) mit der Dichtefunktion
\[ f(x) = \tfrac{3}{4}(1 - x^2), \quad x \in [-1;\,1], \]
modelliert (vgl. Arbeitsblatt 12). Die Bäckerei möchte nur Lebkuchen verkaufen, deren Abweichung höchstens \( k \) cm beträgt.</p>`,
      parts: [
        { label: "a)", q: r`Berechne den Anteil der Lebkuchen, die bei \( k = 0{,}5 \) verkauft werden.`, type: "num", ans: 0.6875, tol: 0.002, hint: P_HINT },
        { label: "b)", q: r`Bestimme \( k \) so, dass genau 90 % der Lebkuchen verkauft werden können.`, type: "num", ans: 0.7292992756567845, tol: 0.003, hint: "in cm, auf 3 Dezimalen" },
        { label: "c)", q: r`Die Bäckerei verdoppelt \( k \) von 0,5 auf 1. Wie verändert sich der Anteil der verkauften Lebkuchen?`, type: "mc", options: [
          r`Er verdoppelt sich.`, r`Er steigt von 68,75 % auf 100 %.`, r`Er steigt auf 137,5 %.`], correct: 1 }
      ],
      hints: [
        r`„Abweichung höchstens \( k \)“ bedeutet \( P(-k \le X \le k) \).`,
        r`Wegen der Symmetrie gilt: \( P(-k \le X \le k) = 2 \cdot \int_0^k \tfrac{3}{4}(1-x^2)\,dx = \tfrac{3}{2}k - \tfrac{1}{2}k^3 \).`,
        r`Für b) musst du die Gleichung \( \tfrac{3}{2}k - \tfrac{1}{2}k^3 = 0{,}9 \) lösen. Das geht mit dem Gleichungslöser des WTR (oder durch systematisches Probieren). Achte auf \( 0 \le k \le 1 \).`
      ],
      solution: r`
<ol class="steps">
<li><b>Allgemeiner Ansatz:</b> Da \( f \) achsensymmetrisch ist, gilt
\[ P(-k \le X \le k) = 2\int_0^k \tfrac{3}{4}(1-x^2)\,dx = \tfrac{3}{2}\left[x - \tfrac{x^3}{3}\right]_0^k = \tfrac{3}{2}k - \tfrac{1}{2}k^3. \]</li>
<li><b>a)</b> Mit \( k = 0{,}5 \): \( \tfrac{3}{2} \cdot 0{,}5 - \tfrac{1}{2} \cdot 0{,}125 = 0{,}75 - 0{,}0625 = 0{,}6875 = 68{,}75\,\% \).</li>
<li><b>b)</b> Gesucht ist \( k \in [0;\,1] \) mit
\[ \tfrac{3}{2}k - \tfrac{1}{2}k^3 = 0{,}9 \quad\Leftrightarrow\quad k^3 - 3k + 1{,}8 = 0. \]
Diese Gleichung dritten Grades löst man mit dem WTR (Gleichungslöser/Solve). Die einzige Lösung in \( [0;\,1] \) ist \( k \approx 0{,}729 \).<br>
Probe: \( 1{,}5 \cdot 0{,}729 - 0{,}5 \cdot 0{,}729^3 \approx 0{,}900 \). ✓</li>
<li><b>c)</b> Bei \( k = 1 \) liegt das ganze Intervall \( [-1;\,1] \) im Toleranzbereich, also werden 100 % verkauft. Der Anteil steigt von 68,75 % auf 100 % – er verdoppelt sich <b>nicht</b>, denn Wahrscheinlichkeiten können nie größer als 1 werden und die Dichte ist nicht konstant.</li>
</ol>
<p class="ergebnis">Bei einer Toleranz von etwa 0,73 cm können 90 % der Lebkuchen verkauft werden.</p>`,
      reward: { type: "motif", emoji: "⭐", name: "Weihnachtsstern", text: "Kapitel 1 geschafft? Hier ist dein Weihnachtsstern für die Sammlung!" }
    },

    /* ===================== KAPITEL 2 ===================== */
    {
      id: 7, ch: 2, level: 1,
      title: "Parameter ablesen",
      intro: r`<p>Gegeben ist die Gauß'sche Glockenfunktion
\[ \varphi_{\mu;\sigma}(x) = \frac{1}{3\sqrt{2\pi}} \cdot e^{-\frac{(x-10)^2}{18}}. \]</p>`,
      parts: [
        { label: "a)", q: r`Gib den Wert von \( \mu \) an.`, type: "num", ans: 10, tol: 0.001 },
        { label: "b)", q: r`Gib den Wert von \( \sigma \) an.`, type: "num", ans: 3, tol: 0.001 },
        { label: "c)", q: r`Berechne die y-Koordinate des Hochpunkts.`, type: "num", ans: 1 / (3 * SQ2PI), tol: 0.0005, hint: "auf 3 Dezimalen" }
      ],
      hints: [
        r`Vergleiche mit dem allgemeinen Term \( \varphi_{\mu;\sigma}(x) = \frac{1}{\sigma\sqrt{2\pi}} \cdot e^{-\frac{(x-\mu)^2}{2\sigma^2}} \).`,
        r`Im Exponenten steht \( 2\sigma^2 = 18 \).`,
        r`Der Hochpunkt liegt bei \( x = \mu \). Setze ein – der e-Term wird dann \( e^0 = 1 \).`
      ],
      solution: r`
<ol class="steps">
<li><b>Vergleich mit dem allgemeinen Term</b> \( \varphi_{\mu;\sigma}(x) = \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{(x-\mu)^2}{2\sigma^2}} \):</li>
<li><b>a)</b> Im Zähler des Exponenten steht \( (x - 10)^2 \), also \( \mu = 10 \).</li>
<li><b>b)</b> Vorfaktor: \( \frac{1}{3\sqrt{2\pi}} \Rightarrow \sigma = 3 \). Kontrolle im Exponenten: \( 2\sigma^2 = 2 \cdot 9 = 18 \). ✓</li>
<li><b>c)</b> Der Hochpunkt liegt bei \( x = \mu = 10 \):
\[ \varphi_{10;3}(10) = \frac{1}{3\sqrt{2\pi}} \cdot e^0 = \frac{1}{3\sqrt{2\pi}} \approx 0{,}133. \]
Also \( H(10 \,|\, 0{,}133) \).</li>
</ol>`,
      reward: { type: "joke", text: "Was sagt die Glockenkurve am Heiligabend? – „Lasst mich das Fest einläuten!“ 🔔" }
    },
    {
      id: 8, ch: 2, level: 1,
      title: "Hochpunkt und Wendepunkte",
      intro: r`<p>Die Masse (in g) von Schokoladen-Nikoläusen ist näherungsweise durch die Glockenfunktion \( \varphi_{50;4} \) beschrieben, also \( \mu = 50 \) und \( \sigma = 4 \).</p>`,
      parts: [
        { label: "a)", q: r`Berechne die y-Koordinate des Hochpunkts.`, type: "num", ans: 1 / (4 * SQ2PI), tol: 0.0005, hint: "auf 4 Dezimalen" },
        { label: "b)", q: r`Gib die x-Koordinate des <b>rechten</b> Wendepunkts an.`, type: "num", ans: 54, tol: 0.001 },
        { label: "c)", q: r`Berechne die y-Koordinate der Wendepunkte.`, type: "num", ans: Math.exp(-0.5) / (4 * SQ2PI), tol: 0.0005, hint: "auf 4 Dezimalen" }
      ],
      hints: [
        r`Hochpunkt: \( H\left(\mu \,\middle|\, \frac{1}{\sigma\sqrt{2\pi}}\right) \).`,
        r`Die Wendestellen liegen bei \( x = \mu \pm \sigma \).`,
        r`An den Wendestellen gilt \( \varphi_{\mu;\sigma}(\mu \pm \sigma) = \frac{1}{\sigma\sqrt{2\pi}} \cdot e^{-\frac{1}{2}} \).`
      ],
      solution: r`
<ol class="steps">
<li><b>a)</b> \( H\left(50 \,\middle|\, \frac{1}{4\sqrt{2\pi}}\right) \) mit \( \frac{1}{4\sqrt{2\pi}} \approx 0{,}0997 \).</li>
<li><b>b)</b> Wendestellen: \( x = \mu \pm \sigma = 50 \pm 4 \), also \( x_1 = 46 \) und \( x_2 = 54 \). Der rechte Wendepunkt liegt bei \( x = 54 \).</li>
<li><b>c)</b> Setze \( x = 54 \) ein:
\[ \varphi_{50;4}(54) = \frac{1}{4\sqrt{2\pi}} \cdot e^{-\frac{(54-50)^2}{2 \cdot 16}} = \frac{1}{4\sqrt{2\pi}} \cdot e^{-\frac{1}{2}} \approx 0{,}0605. \]
Also \( W_1(46 \,|\, 0{,}0605) \) und \( W_2(54 \,|\, 0{,}0605) \).</li>
</ol>
<p class="merke"><b>Merke:</b> Die Wendepunkte liegen immer genau eine Standardabweichung links und rechts vom Erwartungswert.</p>`,
      reward: { type: "confetti" }
    },
    {
      id: 9, ch: 2, level: 2,
      title: "Graph lesen wie Carl",
      intro: r`<p>Die Abbildung zeigt den Graphen einer Glockenfunktion \( \varphi_{\mu;\sigma} \). Bestimme \( \mu \) und \( \sigma \) näherungsweise (Tipp von Carl aus AB 13: Nutze den Hochpunkt).</p>`,
      plot: {
        xmin: -4, xmax: 28, ymin: 0, ymax: 0.1, xticks: [-4, 0, 4, 8, 12, 16, 20, 24, 28], xminor: 2, yticks: [0.02, 0.04, 0.06, 0.08, 0.1], yminor: 0.01,
        fns: [{ fn: (x) => phi(x, 12, 5), color: "#1e8449" }], grid: true, xlabel: "x", ylabel: "y"
      },
      parts: [
        { label: "a)", q: r`Lies \( \mu \) ab.`, type: "num", ans: 12, tol: 0.5 },
        { label: "b)", q: r`Bestimme \( \sigma \) mithilfe der y-Koordinate des Hochpunkts.`, type: "num", ans: 5, tol: 0.35, hint: "auf eine Dezimale" }
      ],
      hints: [
        r`Der Hochpunkt liegt bei \( x = \mu \).`,
        r`Lies die y-Koordinate des Hochpunkts ab. Sie liegt knapp unter 0,08.`,
        r`Löse \( \frac{1}{\sigma\sqrt{2\pi}} = y_H \) nach \( \sigma \) auf: \( \sigma = \frac{1}{y_H \cdot \sqrt{2\pi}} \).`
      ],
      solution: r`
<ol class="steps">
<li><b>a)</b> Der Hochpunkt liegt bei \( x = 12 \), also \( \mu \approx 12 \).</li>
<li><b>b)</b> Abgelesen: \( y_H \approx 0{,}08 \). Aus \( \frac{1}{\sigma\sqrt{2\pi}} = 0{,}08 \) folgt
\[ \sigma = \frac{1}{0{,}08 \cdot \sqrt{2\pi}} \approx 4{,}99 \approx 5. \]</li>
<li><b>Kontrolle über die Wendepunkte:</b> Die Wendestellen müssten dann bei \( 12 \pm 5 \), also bei 7 und 17 liegen. Dort ändert der Graph tatsächlich sein Krümmungsverhalten. ✓</li>
</ol>
<p class="ergebnis">\( \mu \approx 12,\; \sigma \approx 5 \) (Werte zwischen etwa 4,7 und 5,3 sind beim Ablesen in Ordnung).</p>`,
      reward: { type: "motif", emoji: "⛄", name: "Schneemann", text: "Ein Schneemann für deine Sammlung – so rund wie ein Hochpunkt!" }
    },
    {
      id: 10, ch: 2, level: 2,
      title: "Breit oder schmal?",
      intro: r`<p>Die Abbildung zeigt die Graphen von \( \varphi_{0;1} \) (grün) und einer weiteren Glockenfunktion \( \varphi_{3;2} \) (rot).</p>`,
      plot: {
        xmin: -5, xmax: 9, ymin: 0, ymax: 0.45, xticks: [-4, -2, 0, 2, 4, 6, 8], yticks: [0.1, 0.2, 0.3, 0.4],
        fns: [{ fn: (x) => phi(x, 0, 1), color: "#1e8449", label: "φ₀;₁" }, { fn: (x) => phi(x, 3, 2), color: "#c0392b", label: "φ₃;₂" }], xlabel: "x", ylabel: "y"
      },
      parts: [
        { label: "a)", q: r`Wie geht der Graph von \( \varphi_{3;2} \) aus dem Graphen von \( \varphi_{0;1} \) hervor?`, type: "mc", options: [
          r`Verschiebung um 3 nach rechts, Streckung in x-Richtung um den Faktor 2 und Stauchung in y-Richtung um den Faktor \( \tfrac{1}{2} \)`,
          r`Verschiebung um 3 nach links und Streckung in y-Richtung um den Faktor 2`,
          r`Verschiebung um 3 nach rechts und Streckung in x-Richtung um den Faktor 2, die Höhe bleibt gleich`], correct: 0 },
        { label: "b)", q: r`Warum <b>muss</b> der Graph niedriger werden, wenn er breiter wird?`, type: "mc", options: [
          r`Weil \( \mu \) größer geworden ist.`,
          r`Weil die Fläche unter jeder Glockenkurve immer 1 ist.`,
          r`Weil die Wendepunkte immer auf der Höhe 0,24 liegen.`], correct: 1 },
        { label: "c)", q: r`Bestimme \( \sigma \) so, dass der Hochpunkt von \( \varphi_{\mu;\sigma} \) die y-Koordinate 0,2 hat.`, type: "num", ans: 1 / (0.2 * SQ2PI), tol: 0.01, hint: "auf 2 Dezimalen" }
      ],
      hints: [
        r`\( \mu \) verschiebt den Graphen nach links/rechts, \( \sigma \) macht ihn breiter/schmaler.`,
        r`Eigenschaft (7) von AB 13: \( \int_{-\infty}^{+\infty} \varphi_{\mu;\sigma}(x)\,dx = \;? \)`,
        r`Hochpunkt-y-Koordinate: \( \frac{1}{\sigma\sqrt{2\pi}} = 0{,}2 \).`
      ],
      solution: r`
<ol class="steps">
<li><b>a)</b> \( \mu = 3 \) bedeutet: Der Hochpunkt wandert von \( x = 0 \) nach \( x = 3 \) (Verschiebung um 3 nach rechts). \( \sigma = 2 \) bedeutet: Der Abstand der Wendestellen zur Symmetrieachse verdoppelt sich (Streckung in x-Richtung um 2). Der Hochpunkt sinkt von \( \frac{1}{\sqrt{2\pi}} \approx 0{,}40 \) auf \( \frac{1}{2\sqrt{2\pi}} \approx 0{,}20 \) (Stauchung in y-Richtung um \( \tfrac{1}{2} \)).</li>
<li><b>b)</b> Jede Glockenfunktion ist eine Dichtefunktion, die Fläche unter dem Graphen ist also immer 1. Wird der Graph doppelt so breit, muss er (ungefähr) halb so hoch werden, damit die Fläche gleich bleibt.</li>
<li><b>c)</b>
\[ \frac{1}{\sigma\sqrt{2\pi}} = 0{,}2 \;\Rightarrow\; \sigma = \frac{1}{0{,}2\sqrt{2\pi}} = \frac{5}{\sqrt{2\pi}} \approx 1{,}99. \]</li>
</ol>`,
      reward: { type: "fact", text: "Auf dem letzten 10-DM-Schein war Carl Friedrich Gauß abgebildet – zusammen mit dem Graphen und dem Funktionsterm der Glockenfunktion!" }
    },
    {
      id: 11, ch: 2, level: 3,
      title: "Die Wendetangente",
      intro: r`<p>Die Körpergröße erwachsener Frauen (in cm) wird durch die Glockenfunktion \( \varphi_{166;\,6{,}5} \) beschrieben (vgl. AB 14).</p>
<p>Für jede Glockenfunktion gilt \( \varphi_{\mu;\sigma}'(x) = -\dfrac{x-\mu}{\sigma^2} \cdot \varphi_{\mu;\sigma}(x) \).</p>`,
      parts: [
        { label: "a)", q: r`Gib die x-Koordinate des rechten Wendepunkts an.`, type: "num", ans: 172.5, tol: 0.01, hint: "in cm" },
        { label: "b)", q: r`Die Tangente im rechten Wendepunkt schneidet die x-Achse. Bestimme die x-Koordinate dieses Schnittpunkts.`, type: "num", ans: 179, tol: 0.05, hint: "in cm" },
        { label: "c)", q: r`Welche allgemeine Aussage gilt für jede Glockenfunktion?`, type: "mc", options: [
          r`Die rechte Wendetangente schneidet die x-Achse bei \( x = \mu + 2\sigma \).`,
          r`Die rechte Wendetangente schneidet die x-Achse bei \( x = \mu + \sigma^2 \).`,
          r`Die rechte Wendetangente ist parallel zur x-Achse.`], correct: 0 }
      ],
      hints: [
        r`Wendestellen: \( x = \mu \pm \sigma \).`,
        r`Tangentensteigung im Wendepunkt \( W(\mu+\sigma \,|\, y_W) \): \( m = \varphi'(\mu+\sigma) = -\frac{\sigma}{\sigma^2} \cdot y_W = -\frac{y_W}{\sigma} \).`,
        r`Tangentengleichung: \( t(x) = m \cdot (x - x_W) + y_W \). Setze \( t(x) = 0 \) und löse nach \( x \) auf. Der Wert \( y_W \) kürzt sich heraus!`
      ],
      solution: r`
<ol class="steps">
<li><b>a)</b> \( x_W = \mu + \sigma = 166 + 6{,}5 = 172{,}5 \).</li>
<li><b>Steigung im Wendepunkt (allgemein):</b> Mit \( y_W = \varphi_{\mu;\sigma}(\mu+\sigma) \) gilt
\[ m = \varphi_{\mu;\sigma}'(\mu+\sigma) = -\frac{(\mu+\sigma)-\mu}{\sigma^2} \cdot y_W = -\frac{y_W}{\sigma}. \]</li>
<li><b>Tangente:</b> \( t(x) = -\frac{y_W}{\sigma}\,\bigl(x - (\mu+\sigma)\bigr) + y_W \).</li>
<li><b>Nullstelle:</b>
\[ 0 = -\frac{y_W}{\sigma}\,\bigl(x - \mu - \sigma\bigr) + y_W \qquad \text{(durch } y_W \neq 0 \text{ teilen)} \]
\[ \Rightarrow\; \frac{x - \mu - \sigma}{\sigma} = 1 \;\Rightarrow\; x = \mu + 2\sigma. \]</li>
<li><b>b)</b> Hier: \( x = 166 + 2 \cdot 6{,}5 = 179 \).</li>
<li><b>c)</b> Die Rechnung oben gilt für beliebige \( \mu \) und \( \sigma \): Die rechte Wendetangente schneidet die x-Achse immer bei \( \mu + 2\sigma \) (die linke entsprechend bei \( \mu - 2\sigma \)).</li>
</ol>`,
      reward: { type: "joke", text: "Treffen sich zwei Tangenten am Weihnachtsmarkt. Sagt die eine: „Wollen wir zusammen einen Punsch trinken?“ – „Gern, aber nur kurz. Ich berühre nur einmal.“" }
    },
    {
      id: 12, ch: 2, level: 3,
      title: "Wo sich zwei Glocken treffen",
      intro: r`<p>Gegeben sind die Glockenfunktionen \( \varphi_{0;1} \) und \( \varphi_{0;2} \).</p>`,
      plot: {
        xmin: -5, xmax: 5, ymin: 0, ymax: 0.45, xticks: [-4, -2, 0, 2, 4], yticks: [0.1, 0.2, 0.3, 0.4],
        fns: [{ fn: (x) => phi(x, 0, 1), color: "#1e8449", label: "φ₀;₁" }, { fn: (x) => phi(x, 0, 2), color: "#1f618d", label: "φ₀;₂" }], xlabel: "x", ylabel: "y"
      },
      parts: [
        { label: "a)", q: r`Berechne die positive Schnittstelle der beiden Graphen.`, type: "num", ans: Math.sqrt(8 * Math.LN2 / 3), tol: 0.01, hint: "auf 2 Dezimalen" },
        { label: "b)", q: r`Für welche \( x \) gilt \( \varphi_{0;1}(x) > \varphi_{0;2}(x) \)?`, type: "mc", options: [
          r`für \( |x| < 1{,}36 \)`, r`für \( |x| > 1{,}36 \)`, r`für alle \( x \in \mathbb{R} \)`], correct: 0 },
        { label: "c)", q: r`Was bedeutet b) für zwei normalverteilte Zufallsgrößen \( X \sim N_{0;1} \) und \( Y \sim N_{0;2} \)?`, type: "mc", options: [
          r`\( X \) nimmt mit größerer Wahrscheinlichkeit Werte nahe bei 0 an als \( Y \).`,
          r`\( P(X = 0) > P(Y = 0) \), weil \( \varphi_{0;1}(0) > \varphi_{0;2}(0) \).`,
          r`\( Y \) liegt immer näher an 0 als \( X \).`], correct: 0 }
      ],
      hints: [
        r`Setze gleich: \( \frac{1}{\sqrt{2\pi}} e^{-\frac{x^2}{2}} = \frac{1}{2\sqrt{2\pi}} e^{-\frac{x^2}{8}} \). Kürze \( \frac{1}{\sqrt{2\pi}} \).`,
        r`Bringe alle e-Terme auf eine Seite: \( e^{-\frac{x^2}{2} + \frac{x^2}{8}} = \frac{1}{2} \).`,
        r`Logarithmiere beide Seiten mit \( \ln \).`,
        r`Zu c): Denk an die Warnung aus AB 12: Funktionswerte einer Dichte sind <b>keine</b> Wahrscheinlichkeiten.`
      ],
      solution: r`
<ol class="steps">
<li><b>Ansatz:</b> \( \frac{1}{\sqrt{2\pi}} e^{-\frac{x^2}{2}} = \frac{1}{2\sqrt{2\pi}} e^{-\frac{x^2}{8}} \;\big|\cdot \sqrt{2\pi} \)
\[ e^{-\frac{x^2}{2}} = \tfrac{1}{2}\, e^{-\frac{x^2}{8}} \;\Leftrightarrow\; e^{-\frac{x^2}{2} + \frac{x^2}{8}} = \tfrac{1}{2} \;\Leftrightarrow\; e^{-\frac{3x^2}{8}} = \tfrac{1}{2}. \]</li>
<li><b>Logarithmieren:</b>
\[ -\tfrac{3x^2}{8} = \ln\tfrac{1}{2} = -\ln 2 \;\Rightarrow\; x^2 = \tfrac{8\ln 2}{3} \;\Rightarrow\; x = \pm\sqrt{\tfrac{8\ln 2}{3}} \approx \pm 1{,}36. \]
<b>a)</b> Positive Schnittstelle: \( x \approx 1{,}36 \).</li>
<li><b>b)</b> An der Stelle 0 ist \( \varphi_{0;1}(0) \approx 0{,}40 > \varphi_{0;2}(0) \approx 0{,}20 \). Zwischen den Schnittstellen liegt also der grüne Graph oben, außerhalb der blaue: \( \varphi_{0;1}(x) > \varphi_{0;2}(x) \) für \( |x| < 1{,}36 \).</li>
<li><b>c)</b> Weil die Fläche unter dem grünen Graphen im Bereich um 0 größer ist, nimmt \( X \) dort mit größerer Wahrscheinlichkeit Werte an. Aussage 2 ist falsch: Für stetige Zufallsgrößen gilt \( P(X = 0) = P(Y = 0) = 0 \). Aussage 3 ist falsch, weil \( Y \) nur <i>tendenziell</i> weiter streut.</li>
</ol>`,
      reward: { type: "motif", emoji: "🦌", name: "Rentier", text: "Ein Rentier hat sich in deine Sammlung verirrt – es zieht dich durch Kapitel 3!" }
    },

    /* ===================== KAPITEL 3 ===================== */
    {
      id: 13, ch: 3, level: 1,
      title: "Lebkuchenherzen",
      intro: r`<p>Die Masse \( X \) (in g) eines Lebkuchenherzens vom Weihnachtsmarkt ist nach \( N_{120;\,4} \) verteilt. Ein Herz wird zufällig ausgewählt.</p>
<p class="wtr">WTR: <i>Menu → Verteilungsfunktionen → Kumul. Normal-V</i> → Untere Grenze, Obere Grenze, σ, μ</p>`,
      parts: [
        { label: "a)", q: r`Berechne die Wahrscheinlichkeit, dass das Herz höchstens 115 g wiegt.`, type: "num", ans: 0.10564977366685535, tol: 0.002, hint: P_HINT },
        { label: "b)", q: r`Berechne die Wahrscheinlichkeit, dass das Herz mehr als 127 g wiegt.`, type: "num", ans: 0.040059156863817086, tol: 0.002, hint: P_HINT },
        { label: "c)", q: r`Berechne die Wahrscheinlichkeit, dass das Herz zwischen 118 g und 126 g wiegt.`, type: "num", ans: 0.624655260005155, tol: 0.002, hint: P_HINT }
      ],
      hints: [
        r`Schreibe die gesuchte Wahrscheinlichkeit zuerst als \( P(\ldots) \) mit Ungleichungen.`,
        r`„Höchstens 115 g“: \( P(X \le 115) \). Als untere Grenze im WTR setzt du eine sehr kleine Zahl ein, z. B. \( -10^{9} \).`,
        r`„Mehr als 127 g“: \( P(X > 127) \). Obere Grenze: sehr große Zahl, z. B. \( 10^{9} \). Ob \( > \) oder \( \ge \) ist egal, denn \( P(X = 127) = 0 \).`
      ],
      solution: r`
<ol class="steps">
<li><b>a)</b> \( P(X \le 115) = \int_{-\infty}^{115} \varphi_{120;4}(x)\,dx \approx 0{,}106 \)<br>WTR: Untere \( = -10^9 \), Obere \( = 115 \), \( \sigma = 4 \), \( \mu = 120 \).</li>
<li><b>b)</b> \( P(X > 127) = P(X \ge 127) = \int_{127}^{\infty} \varphi_{120;4}(x)\,dx \approx 0{,}040 \)<br>WTR: Untere \( = 127 \), Obere \( = 10^9 \). Alternativ: \( 1 - P(X \le 127) \).</li>
<li><b>c)</b> \( P(118 \le X \le 126) = \int_{118}^{126} \varphi_{120;4}(x)\,dx \approx 0{,}625 \)<br>WTR: Untere \( = 118 \), Obere \( = 126 \).</li>
</ol>
<p class="ergebnis">a) ≈ 10,6 % &nbsp; b) ≈ 4,0 % &nbsp; c) ≈ 62,5 %</p>`,
      reward: { type: "confetti" }
    },
    {
      id: 14, ch: 3, level: 1,
      title: "Kinderpunsch im Becher",
      intro: r`<p>Die Füllmenge \( X \) (in ml) eines Bechers Kinderpunsch ist nach \( N_{200;\,5} \) verteilt.</p>`,
      parts: [
        { label: "a)", q: r`Berechne \( P(X < 190) \).`, type: "num", ans: 0.022750131948179195, tol: 0.001, hint: P_HINT },
        { label: "b)", q: r`Berechne die Wahrscheinlichkeit, dass ein Becher mehr als 208 ml enthält.`, type: "num", ans: 0.054799291699557974, tol: 0.001, hint: P_HINT },
        { label: "c)", q: r`Welchen Wert hat \( P(X = 200) \)?`, type: "mc", options: [r`\( \varphi_{200;5}(200) \approx 0{,}08 \)`, r`\( 0{,}5 \)`, r`\( 0 \)`], correct: 2 },
        { label: "d)", q: r`Welche Aussage über die Verteilung ist richtig?`, type: "mc", options: [
          r`Genau die Hälfte der Becher enthält mindestens 200 ml.`,
          r`Die meisten Becher enthalten genau 200 ml.`,
          r`\( \sigma = 5 \) bedeutet, dass kein Becher mehr als 5 ml vom Sollwert abweicht.`], correct: 0 }
      ],
      hints: [
        r`WTR: <i>Kumul. Normal-V</i> mit \( \sigma = 5 \) und \( \mu = 200 \).`,
        r`Für eine stetige Zufallsgröße gilt immer: \( P(X = x) = 0 \).`,
        r`Der Graph von \( \varphi_{200;5} \) ist symmetrisch zur Geraden \( x = 200 \).`
      ],
      solution: r`
<ol class="steps">
<li><b>a)</b> \( P(X < 190) = P(X \le 190) \approx 0{,}0228 = 2{,}28\,\% \) (WTR: Untere \( -10^9 \), Obere 190, σ = 5, μ = 200).</li>
<li><b>b)</b> \( P(X > 208) \approx 0{,}0548 = 5{,}48\,\% \) (WTR: Untere 208, Obere \( 10^9 \)).</li>
<li><b>c)</b> \( P(X = 200) = \int_{200}^{200} \varphi_{200;5}(x)\,dx = 0 \). Der Funktionswert \( \varphi_{200;5}(200) \approx 0{,}08 \) ist eine <i>Dichte</i>, keine Wahrscheinlichkeit!</li>
<li><b>d)</b> Wegen der Symmetrie zu \( x = \mu = 200 \) gilt \( P(X \ge 200) = 0{,}5 \). Aussage 2 ist falsch (genau 200 ml hat Wahrscheinlichkeit 0), Aussage 3 ist falsch (Abweichungen größer als σ kommen in etwa 32 % der Fälle vor).</li>
</ol>`,
      reward: { type: "snow", text: "Leise rieselt der Schnee … und du hast alles richtig! ❄️" }
    },
    {
      id: 15, ch: 3, level: 2,
      title: "Christbaumkugeln aus der Glashütte",
      intro: r`<p>Der Durchmesser \( X \) (in cm) von Christbaumkugeln ist nach \( N_{8;\,0{,}15} \) verteilt. Kugeln, deren Durchmesser um mehr als 0,3 cm vom Sollwert 8 cm abweicht, werden aussortiert.</p>`,
      parts: [
        { label: "a)", q: r`Berechne den Anteil der aussortierten Kugeln.`, type: "num", ans: 0.045500263896358195, tol: 0.002, hint: P_HINT },
        { label: "b)", q: r`Die 10 % größten Kugeln werden als „Premium-Kugeln“ verkauft. Bestimme den Mindestdurchmesser einer Premium-Kugel.`, type: "num", ans: 8.19223273483169, tol: 0.003, hint: "in cm, auf 2 Dezimalen" }
      ],
      hints: [
        r`Eine Kugel wird <b>nicht</b> aussortiert, wenn \( 7{,}7 \le X \le 8{,}3 \). Nutze das Gegenereignis.`,
        r`Für b) suchst du \( d \) mit \( P(X \ge d) = 0{,}1 \), also \( P(X \le d) = 0{,}9 \).`,
        r`WTR: <i>Inverse Normal-V</i> mit Fläche 0,9, σ = 0,15, μ = 8. (Alternativ: verschiedene Werte für d mit <i>Kumul. Normal-V</i> ausprobieren.)`
      ],
      solution: r`
<ol class="steps">
<li><b>a)</b> Gegenereignis „nicht aussortiert“:
\[ P(7{,}7 \le X \le 8{,}3) \approx 0{,}9545. \]
Also werden \( 1 - 0{,}9545 = 0{,}0455 = 4{,}55\,\% \) aussortiert.<br>
(Übrigens: 0,3 cm sind genau \( 2\sigma \) – das ist die 2σ-Regel aus Kapitel 4!)</li>
<li><b>b)</b> Gesucht: \( d \) mit \( P(X \ge d) = 0{,}1 \Leftrightarrow P(X \le d) = 0{,}9 \).<br>
WTR (Inverse Normal-V, Fläche 0,9, σ = 0,15, μ = 8): \( d \approx 8{,}192 \).<br>
Probe: \( P(X \ge 8{,}19) \approx 0{,}103 \approx 10\,\% \). ✓</li>
</ol>
<p class="ergebnis">Premium-Kugeln haben einen Durchmesser von mindestens etwa 8,19 cm.</p>`,
      reward: { type: "motif", emoji: "🎁", name: "Geschenk", text: "Ein Geschenk für deine Sammlung! Was drin ist? Natürlich eine Glockenkurve." }
    },
    {
      id: 16, ch: 3, level: 2,
      title: "Schokofrüchte im Zwanzigerpack",
      intro: r`<p>Die Masse \( X \) (in g) eines Schokoapfels ist nach \( N_{150;\,10} \) verteilt. Ein Schokoapfel gilt als „zu leicht“, wenn er weniger als 135 g wiegt.</p>`,
      parts: [
        { label: "a)", q: r`Berechne die Wahrscheinlichkeit \( p \), dass ein zufällig ausgewählter Schokoapfel zu leicht ist.`, type: "num", ans: 0.06680720126885807, tol: 0.001, hint: P_HINT },
        { label: "b)", q: r`Ein Stand verkauft 20 Schokoäpfel. Berechne die Wahrscheinlichkeit, dass mindestens zwei davon zu leicht sind.`, type: "num", ans: 0.3899644322895599, tol: 0.003, hint: P_HINT }
      ],
      hints: [
        r`a) ist eine Normalverteilungs-Rechnung: \( p = P(X < 135) \).`,
        r`In b) zählt die neue Zufallsgröße \( Y \) die zu leichten Äpfel unter 20. Welche Verteilung hat \( Y \)?`,
        r`\( Y \) ist binomialverteilt mit \( n = 20 \) und \( p \) aus a). Gesucht ist \( P(Y \ge 2) = 1 - P(Y \le 1) \).`
      ],
      solution: r`
<ol class="steps">
<li><b>a)</b> \( p = P(X < 135) \approx 0{,}0668 \) (WTR: Kumul. Normal-V, Untere \( -10^9 \), Obere 135, σ = 10, μ = 150).</li>
<li><b>b) Modellwechsel:</b> \( Y \): Anzahl der zu leichten Äpfel unter 20. Jeder Apfel ist unabhängig mit Wahrscheinlichkeit \( p \approx 0{,}0668 \) zu leicht ⇒ \( Y \sim B(20;\,0{,}0668) \).</li>
<li>
\[ P(Y \ge 2) = 1 - P(Y \le 1) = 1 - \bigl[(1-p)^{20} + 20\,p\,(1-p)^{19}\bigr] \approx 1 - (0{,}2509 + 0{,}3592) \approx 0{,}390. \]
WTR: <i>Kumul. Binomial-V</i> mit \( x = 1 \), \( N = 20 \), \( p = 0{,}0668 \) ergibt \( P(Y \le 1) \approx 0{,}610 \).</li>
</ol>
<p class="ergebnis">Mit etwa 39 % Wahrscheinlichkeit sind mindestens zwei der 20 Äpfel zu leicht.</p>
<p class="merke"><b>Typisch Abitur:</b> Erst Normalverteilung (Wahrscheinlichkeit für <i>ein</i> Stück), dann Binomialverteilung (Anzahl unter <i>n</i> Stück).</p>`,
      reward: { type: "joke", text: "Wie nennt man einen Weihnachtsmann, der Statistik studiert hat? – Santa Gauß. 🎅" }
    },
    {
      id: 17, ch: 3, level: 3,
      title: "Die Plätzchendosen-Maschine",
      intro: r`<p>Eine Maschine füllt Plätzchendosen ab. Die Füllmenge \( X \) (in g) ist normalverteilt mit einstellbarem Erwartungswert \( \mu \) und der Standardabweichung \( \sigma = 4 \). Auf der Dose steht „500 g“. Höchstens 2 % der Dosen dürfen weniger als 500 g enthalten.</p>`,
      parts: [
        { label: "a)", q: r`Die Maschine ist auf \( \mu = 505 \) eingestellt. Berechne den Anteil der Dosen mit weniger als 500 g.`, type: "num", ans: 0.10564977366685535, tol: 0.002, hint: P_HINT },
        { label: "b)", q: r`Bestimme den kleinsten Wert von \( \mu \), bei dem die Vorgabe erfüllt ist.`, type: "num", ans: 508.2149956425273, tol: 0.1, hint: "in g, auf eine Dezimale" },
        { label: "c)", q: r`Statt \( \mu \) zu erhöhen, könnte man die Maschine präziser machen. Wie klein müsste \( \sigma \) bei \( \mu = 505 \) höchstens sein?`, type: "num", ans: 5 / 2.0537489106318225, tol: 0.03, hint: "in g, auf 2 Dezimalen" }
      ],
      hints: [
        r`a): \( P(X < 500) \) mit \( \mu = 505,\; \sigma = 4 \).`,
        r`Die Grenze 500 muss so liegen, dass links davon genau 2 % der Fläche sind. Mit <i>Inverse Normal-V</i> (Fläche 0,02, σ = 1, μ = 0) erhältst du, wie viele Standardabweichungen das sind.`,
        r`Inverse Normal für die Standardnormalverteilung: \( z \approx -2{,}054 \). Also muss gelten: \( 500 = \mu - 2{,}054 \cdot \sigma \).`,
        r`Für c): Löse \( 500 = 505 - 2{,}054 \cdot \sigma \) nach \( \sigma \) auf.`
      ],
      solution: r`
<ol class="steps">
<li><b>a)</b> \( P(X < 500) \) mit \( N_{505;4} \): \( \approx 0{,}106 = 10{,}6\,\% \). Das sind deutlich mehr als 2 % – die Einstellung reicht nicht.</li>
<li><b>Idee:</b> Wo liegt bei einer Normalverteilung die Grenze für die „unteren 2 %“? Mit der Standardnormalverteilung (WTR: Inverse Normal-V, Fläche 0,02, σ = 1, μ = 0):
\[ P(Z \le z) = 0{,}02 \;\Rightarrow\; z \approx -2{,}054. \]
Die Grenze liegt also 2,054 Standardabweichungen links vom Erwartungswert. Das gilt für jede Normalverteilung.</li>
<li><b>b)</b>
\[ \mu - 2{,}054 \cdot 4 \ge 500 \;\Rightarrow\; \mu \ge 500 + 8{,}215 = 508{,}215. \]
Kleinster Wert: \( \mu \approx 508{,}2 \) g. (Genau genommen muss man aufrunden, z. B. auf 508,3 g, damit die 2 % sicher eingehalten werden.)<br>
Probe: \( N_{508{,}2;\,4} \): \( P(X < 500) \approx 0{,}0202 \); \( N_{508{,}3;\,4} \): \( \approx 0{,}0189 \). ✓</li>
<li><b>c)</b>
\[ 505 - 2{,}054 \cdot \sigma \ge 500 \;\Rightarrow\; \sigma \le \frac{5}{2{,}054} \approx 2{,}43 \text{ g}. \]</li>
</ol>
<p class="ergebnis">μ ≥ ca. 508,2 g bzw. bei μ = 505 g eine Standardabweichung von höchstens ca. 2,43 g.</p>`,
      reward: { type: "fact", text: "Das Galton-Brett zeigt die Glockenkurve live: Kugeln fallen durch Nagelreihen und sammeln sich unten ungefähr in Form einer Gauß'schen Glocke." }
    },
    {
      id: 18, ch: 3, level: 3,
      title: "Der perfekte Christbaum",
      intro: r`<p>Die Höhe \( X \) (in cm) der Nordmanntannen eines Händlers ist nach \( N_{180;\,20} \) verteilt. Familie Huber möchte einen Baum, der höher als 170 cm ist, weil ihr Stern sonst nicht aufs Foto passt.</p>`,
      parts: [
        { label: "a)", q: r`Berechne den Anteil der Bäume, die höher als 170 cm sind.`, type: "num", ans: 0.6914624612740131, tol: 0.002, hint: P_HINT },
        { label: "b)", q: r`Der Händler wählt zufällig einen der Bäume aus, die höher als 170 cm sind. Berechne die Wahrscheinlichkeit, dass dieser Baum sogar höher als 2 m ist.`, type: "num", ans: 0.22944883174010092, tol: 0.003, hint: P_HINT },
        { label: "c)", q: r`Die Zimmerdecke der Hubers ist 2,40 m hoch, der Ständer erhöht den Baum um 10 cm. Wie groß ist die Wahrscheinlichkeit, dass ein zufällig gewählter Baum mit Ständer nicht unter die Decke passt?`, type: "num", ans: 0.0062096653257761, tol: 0.0005, hint: P_HINT }
      ],
      hints: [
        r`b) ist eine <b>bedingte Wahrscheinlichkeit</b>: \( P_{X > 170}(X > 200) = \dfrac{P(X > 170 \,\cap\, X > 200)}{P(X > 170)} \).`,
        r`Wenn ein Baum höher als 200 cm ist, ist er automatisch höher als 170 cm. Was ist also \( X > 170 \cap X > 200 \)?`,
        r`c): Der Baum passt nicht, wenn \( X + 10 > 240 \), also \( X > 230 \).`
      ],
      solution: r`
<ol class="steps">
<li><b>a)</b> \( P(X > 170) \approx 0{,}691 = 69{,}1\,\% \).</li>
<li><b>b)</b> Bedingte Wahrscheinlichkeit. Da \( \{X > 200\} \subset \{X > 170\} \), ist \( \{X > 170\} \cap \{X > 200\} = \{X > 200\} \):
\[ P_{X>170}(X > 200) = \frac{P(X > 200)}{P(X > 170)} \approx \frac{0{,}1587}{0{,}6915} \approx 0{,}229. \]</li>
<li><b>c)</b> \( X + 10 > 240 \Leftrightarrow X > 230 \):
\[ P(X > 230) \approx 0{,}0062 = 0{,}62\,\%. \]
230 cm liegt \( 2{,}5\,\sigma \) über \( \mu \) – nur sehr wenige Bäume sind so groß.</li>
</ol>
<p class="ergebnis">a) ≈ 69,1 % &nbsp; b) ≈ 22,9 % &nbsp; c) ≈ 0,62 %</p>`,
      reward: { type: "motif", emoji: "🕯️", name: "Adventskerze", text: "Eine Adventskerze für deine Sammlung – sie leuchtet dir den Weg zu den Sigma-Regeln!" }
    },

    /* ===================== KAPITEL 4 ===================== */
    {
      id: 19, ch: 4, level: 1,
      title: "Sigma-Regeln für Zimtsterne",
      intro: r`<p>Die Masse \( X \) (in g) eines Zimtsterns ist nach \( N_{25;\,2} \) verteilt. Bestimme die Wahrscheinlichkeiten <b>ohne Taschenrechner</b> mithilfe der Sigma-Regeln.</p>`,
      parts: [
        { label: "a)", q: r`\( P(23 \le X \le 27) \)`, type: "num", ans: 0.683, tol: 0.004, hint: P_HINT },
        { label: "b)", q: r`\( P(21 \le X \le 29) \)`, type: "num", ans: 0.954, tol: 0.004, hint: P_HINT },
        { label: "c)", q: r`\( P(19 \le X \le 31) \)`, type: "num", ans: 0.997, tol: 0.003, hint: P_HINT }
      ],
      hints: [
        r`Berechne zuerst, wie viele Standardabweichungen die Grenzen vom Erwartungswert entfernt sind: z. B. \( 27 - 25 = 2 = 1 \cdot \sigma \).`,
        r`Sigma-Regeln: \( P(\mu - \sigma \le X \le \mu + \sigma) \approx 68{,}3\,\% \), \( P(\mu - 2\sigma \le X \le \mu + 2\sigma) \approx 95{,}4\,\% \), \( P(\mu - 3\sigma \le X \le \mu + 3\sigma) \approx 99{,}7\,\% \).`
      ],
      solution: r`
<ol class="steps">
<li><b>a)</b> \( [23;\,27] = [25 - 2;\, 25 + 2] = [\mu - \sigma;\, \mu + \sigma] \Rightarrow P \approx 0{,}683 = 68{,}3\,\% \).</li>
<li><b>b)</b> \( [21;\,29] = [\mu - 2\sigma;\, \mu + 2\sigma] \Rightarrow P \approx 0{,}954 = 95{,}4\,\% \).</li>
<li><b>c)</b> \( [19;\,31] = [\mu - 3\sigma;\, \mu + 3\sigma] \Rightarrow P \approx 0{,}997 = 99{,}7\,\% \).</li>
</ol>
<p class="merke"><b>Merke:</b> Diese Werte sind <i>unabhängig</i> von μ und σ – sie gelten für jede Normalverteilung (vgl. Entdeckung auf dem AB Sigma-Regeln).</p>`,
      reward: { type: "confetti" }
    },
    {
      id: 20, ch: 4, level: 1,
      title: "Wie lange bleibst du am Markt?",
      intro: r`<p>Die Aufenthaltsdauer \( X \) (in Minuten) eines Besuchers auf dem Christkindlmarkt ist nach \( N_{90;\,20} \) verteilt. Bestimme ohne Taschenrechner mithilfe der Sigma-Regeln und der Symmetrie:</p>`,
      parts: [
        { label: "a)", q: r`\( P(X \le 90) \)`, type: "num", ans: 0.5, tol: 0.002, hint: P_HINT },
        { label: "b)", q: r`die Wahrscheinlichkeit, dass ein Besucher mindestens 110 Minuten bleibt.`, type: "num", ans: 0.1585, tol: 0.003, hint: P_HINT },
        { label: "c)", q: r`die Wahrscheinlichkeit, dass ein Besucher höchstens 50 Minuten bleibt.`, type: "num", ans: 0.023, tol: 0.002, hint: P_HINT }
      ],
      hints: [
        r`Der Graph der Glockenfunktion ist symmetrisch zu \( x = \mu \). Also \( P(X \le \mu) = P(X \ge \mu) = \;? \)`,
        r`\( 110 = \mu + \sigma \). Von \( \mu \) bis \( \mu + \sigma \) liegt die Hälfte von 68,3 %.`,
        r`\( 50 = \mu - 2\sigma \). Außerhalb von \( [\mu - 2\sigma;\, \mu + 2\sigma] \) liegen \( 100\,\% - 95{,}4\,\% = 4{,}6\,\% \) – je zur Hälfte links und rechts.`
      ],
      solution: r`
<ol class="steps">
<li><b>a)</b> Symmetrie zu \( x = 90 \) und \( P(X = 90) = 0 \): \( P(X \le 90) = 0{,}5 \).</li>
<li><b>b)</b> \( 110 = 90 + 20 = \mu + \sigma \).
\[ P(X \ge \mu + \sigma) = P(X \ge \mu) - P(\mu \le X \le \mu + \sigma) \approx 0{,}5 - \tfrac{0{,}683}{2} = 0{,}5 - 0{,}3415 \approx 0{,}159. \]</li>
<li><b>c)</b> \( 50 = 90 - 2 \cdot 20 = \mu - 2\sigma \).
\[ P(X \le \mu - 2\sigma) \approx \tfrac{1 - 0{,}954}{2} = \tfrac{0{,}046}{2} = 0{,}023. \]</li>
</ol>
<p class="ergebnis">a) 50 % &nbsp; b) ≈ 15,9 % &nbsp; c) ≈ 2,3 %</p>`,
      reward: { type: "joke", text: "Warum hat die Normalverteilung nie Stress vor Weihnachten? – Sie hat 99,7 % ihrer Probleme innerhalb von drei Sigma im Griff." }
    },
    {
      id: 21, ch: 4, level: 2,
      title: "Christstollen in der Stichprobe",
      intro: r`<p>Die Masse \( X \) (in g) eines Christstollens ist nach \( N_{1000;\,15} \) verteilt. Eine Bäckerei-Kontrolle wählt 100 Stollen zufällig aus.</p>`,
      parts: [
        { label: "a)", q: r`Gib mithilfe der Sigma-Regeln die Wahrscheinlichkeit \( p \) an, dass die Masse eines Stollens um höchstens eine Standardabweichung vom Erwartungswert abweicht.`, type: "num", ans: 0.683, tol: 0.003, hint: P_HINT },
        { label: "b)", q: r`Berechne die Wahrscheinlichkeit, dass bei mindestens 75 der 100 Stollen die Masse um höchstens eine Standardabweichung vom Erwartungswert abweicht.`, type: "num", ans: 0.0894, tol: 0.002, hint: P_HINT },
        { label: "c)", q: r`Wie viele der 100 Stollen erwartet man im Intervall \( [985;\,1015] \)?`, type: "num", ans: 68.3, tol: 0.4, hint: "Anzahl (auf eine Dezimale)" }
      ],
      hints: [
        r`\( [\mu - \sigma;\, \mu + \sigma] = [985;\,1015] \). Was sagt die 1σ-Regel?`,
        r`Neue Zufallsgröße \( Y \): Anzahl der Stollen im Intervall unter 100. \( Y \sim B(100;\,0{,}683) \).`,
        r`\( P(Y \ge 75) = 1 - P(Y \le 74) \). WTR: <i>Kumul. Binomial-V</i>.`,
        r`Erwartungswert der Binomialverteilung: \( E(Y) = n \cdot p \).`
      ],
      solution: r`
<ol class="steps">
<li><b>a)</b> „Höchstens eine Standardabweichung Abweichung“ heißt \( X \in [\mu - \sigma;\, \mu + \sigma] = [985;\,1015] \). 1σ-Regel: \( p \approx 0{,}683 \).</li>
<li><b>b)</b> \( Y \): Anzahl der Stollen mit \( X \in [985;\,1015] \) unter 100. Die Stollen sind unabhängig ⇒ \( Y \sim B(100;\,0{,}683) \).
\[ P(Y \ge 75) = 1 - P(Y \le 74) \approx 1 - 0{,}9106 \approx 0{,}089. \]
(Mit dem genaueren Wert \( p = 0{,}6827 \) erhält man 0,088 – auch das ist richtig.)</li>
<li><b>c)</b> \( E(Y) = n \cdot p = 100 \cdot 0{,}683 = 68{,}3 \). Man erwartet also etwa 68 Stollen im Intervall. Dass es mindestens 75 sind, ist daher eher unwahrscheinlich (≈ 8,9 %), wie b) zeigt.</li>
</ol>`,
      reward: { type: "motif", emoji: "🍪", name: "Lebkuchenmann", text: "Ein Lebkuchenmann für deine Sammlung – garantiert innerhalb von 1σ gebacken!" }
    },
    {
      id: 22, ch: 4, level: 2,
      title: "Lichterketten-Längen",
      intro: r`<p>Die Länge \( X \) (in m) einer Lichterkette ist nach \( N_{5;\,0{,}1} \) verteilt. Verwende die Sigma-Regeln.</p>`,
      parts: [
        { label: "a)", q: r`Bestimme \( P(4{,}9 \le X \le 5{,}2) \).`, type: "num", ans: 0.8185, tol: 0.003, hint: P_HINT },
        { label: "b)", q: r`Bestimme die Wahrscheinlichkeit, dass eine Lichterkette länger als 5,3 m ist.`, type: "num", ans: 0.0015, tol: 0.0003, hint: P_HINT },
        { label: "c)", q: r`In welchem symmetrischen Intervall um \( \mu \) liegen etwa 95,4 % aller Längen?`, type: "mc", options: [r`\( [4{,}9;\,5{,}1] \)`, r`\( [4{,}8;\,5{,}2] \)`, r`\( [4{,}7;\,5{,}3] \)`, r`\( [4{,}05;\,5{,}95] \)`], correct: 1 }
      ],
      hints: [
        r`\( 4{,}9 = \mu - \sigma \) und \( 5{,}2 = \mu + 2\sigma \). Das Intervall ist <b>nicht</b> symmetrisch – teile es bei \( \mu \) in zwei Teile.`,
        r`\( P(\mu - \sigma \le X \le \mu) \approx \tfrac{68{,}3\,\%}{2} \) und \( P(\mu \le X \le \mu + 2\sigma) \approx \tfrac{95{,}4\,\%}{2} \).`,
        r`\( 5{,}3 = \mu + 3\sigma \). Außerhalb von \( [\mu - 3\sigma;\, \mu + 3\sigma] \) liegen etwa 0,3 %.`
      ],
      solution: r`
<ol class="steps">
<li><b>a)</b> Aufteilen bei \( \mu = 5 \):
\[ P(4{,}9 \le X \le 5{,}2) = P(\mu - \sigma \le X \le \mu) + P(\mu \le X \le \mu + 2\sigma) \approx \tfrac{0{,}683}{2} + \tfrac{0{,}954}{2} \approx 0{,}819. \]
(WTR zur Kontrolle: 0,8186.)</li>
<li><b>b)</b> \( 5{,}3 = \mu + 3\sigma \):
\[ P(X > \mu + 3\sigma) \approx \tfrac{1 - 0{,}997}{2} = 0{,}0015 = 0{,}15\,\%. \]
(Der WTR liefert genauer 0,00135.)</li>
<li><b>c)</b> 95,4 % gehören zum Intervall \( [\mu - 2\sigma;\, \mu + 2\sigma] = [4{,}8;\, 5{,}2] \).</li>
</ol>`,
      reward: { type: "snow", text: "Die Lichterketten leuchten, der Schnee fällt – stimmungsvoller wird Mathe nicht! ✨" }
    },
    {
      id: 23, ch: 4, level: 3,
      title: "Brenndauer von Adventskerzen",
      intro: r`<p>Die Brenndauer \( X \) (in Stunden) einer Adventskerze ist nach \( N_{30;\,2{,}5} \) verteilt (vgl. Gemeinsames Beispiel 2 auf dem AB Sigma-Regeln).</p>
<p>Ermittle das <b>größtmögliche</b>, symmetrisch zum Erwartungswert liegende Intervall, in dem die Brenndauer einer zufällig ausgewählten Kerze mit einer Wahrscheinlichkeit von <b>höchstens 80 %</b> liegt. Gib die Grenzen auf eine Dezimale genau an.</p>`,
      parts: [
        { label: "a)", q: r`untere Intervallgrenze`, type: "num", ans: 26.8, tol: 0.001, hint: "in h, eine Dezimale" },
        { label: "b)", q: r`obere Intervallgrenze`, type: "num", ans: 33.2, tol: 0.001, hint: "in h, eine Dezimale" },
        { label: "c)", q: r`Berechne die Wahrscheinlichkeit für dein Intervall zur Kontrolle.`, type: "num", ans: 0.7994548640911161, tol: 0.002, hint: P_HINT }
      ],
      hints: [
        r`Ansatz: \( P(30 - c \le X \le 30 + c) \le 0{,}8 \) mit möglichst großem \( c \).`,
        r`Wenn 80 % in der Mitte liegen, liegen links und rechts je 10 %. Die obere Grenze erfüllt also \( P(X \le 30 + c) = 0{,}9 \).`,
        r`WTR: <i>Inverse Normal-V</i> mit Fläche 0,9, σ = 2,5, μ = 30 liefert \( 30 + c \approx 33{,}204 \).`,
        r`Achtung beim Runden! Das Intervall darf <b>höchstens</b> 80 % enthalten. Rundest du die Grenzen nach außen, wird die Wahrscheinlichkeit größer als 80 %.`
      ],
      solution: r`
<ol class="steps">
<li><b>Symmetrie:</b> Liegen 80 % im symmetrischen Intervall, liegen links und rechts davon je 10 %. Für die obere Grenze \( b = 30 + c \) gilt daher \( P(X \le b) = 0{,}9 \).</li>
<li><b>Inverse Normalverteilung:</b> WTR (Inverse Normal-V, Fläche 0,9, σ = 2,5, μ = 30): \( b \approx 33{,}204 \), also \( c \approx 3{,}204 \).<br>
(Alternativ: \( c = 1{,}2816 \cdot \sigma \approx 3{,}204 \).)</li>
<li><b>Runden nach innen:</b> Das Intervall \( [26{,}796;\, 33{,}204] \) hat genau 80 %. Weil die Wahrscheinlichkeit <i>höchstens</i> 80 % sein soll, muss das Intervall beim Runden kleiner werden: \( c = 3{,}2 \).
\[ I = [30 - 3{,}2;\; 30 + 3{,}2] = [26{,}8;\; 33{,}2]. \]</li>
<li><b>c) Kontrolle:</b> \( P(26{,}8 \le X \le 33{,}2) \approx 0{,}7995 \le 0{,}8 \). ✓<br>
Zum Vergleich: \( [26{,}7;\,33{,}3] \) hätte bereits 81,3 % – zu viel.</li>
</ol>`,
      reward: { type: "fact", text: "Die 3σ-Regel wird in der Industrie genutzt („Six Sigma“): Bei ±6σ liegen nur noch etwa 2 von einer Milliarde Werten außerhalb." }
    },
    {
      id: 24, ch: 4, level: 3,
      title: "Detektivarbeit am Punschstand",
      intro: r`<p>Die Füllmenge \( X \) (in ml) eines Punschbechers ist normalverteilt mit unbekannten Parametern \( \mu \) und \( \sigma \). Eine Kontrolle ergibt: Etwa <b>15,9 %</b> der Becher enthalten mehr als 210 ml und etwa <b>2,3 %</b> der Becher enthalten weniger als 180 ml.</p>`,
      parts: [
        { label: "a)", q: r`Bestimme \( \sigma \).`, type: "num", ans: 10, tol: 0.05, hint: "in ml" },
        { label: "b)", q: r`Bestimme \( \mu \).`, type: "num", ans: 200, tol: 0.1, hint: "in ml" },
        { label: "c)", q: r`Berechne mit diesen Parametern die Wahrscheinlichkeit, dass ein Becher zwischen 195 ml und 205 ml enthält.`, type: "num", ans: 0.38292492254802624, tol: 0.002, hint: P_HINT }
      ],
      hints: [
        r`Erinnere dich an Türchen 20: \( P(X \ge \mu + \sigma) \approx 15{,}9\,\% \) und \( P(X \le \mu - 2\sigma) \approx 2{,}3\,\% \).`,
        r`Also gilt \( \mu + \sigma = 210 \) und \( \mu - 2\sigma = 180 \). Das ist ein lineares Gleichungssystem!`,
        r`Subtrahiere die zweite Gleichung von der ersten.`
      ],
      solution: r`
<ol class="steps">
<li><b>Übersetzen mit den Sigma-Regeln:</b>
<ul>
<li>\( P(X > \mu + \sigma) \approx 0{,}5 - \tfrac{0{,}683}{2} \approx 15{,}9\,\% \Rightarrow \mu + \sigma = 210 \)</li>
<li>\( P(X < \mu - 2\sigma) \approx \tfrac{1 - 0{,}954}{2} = 2{,}3\,\% \Rightarrow \mu - 2\sigma = 180 \)</li>
</ul></li>
<li><b>Gleichungssystem lösen:</b> (I) − (II): \( 3\sigma = 30 \Rightarrow \sigma = 10 \). <br>Einsetzen in (I): \( \mu = 210 - 10 = 200 \).</li>
<li><b>c)</b> \( X \sim N_{200;\,10} \): \( P(195 \le X \le 205) \approx 0{,}383 \) (WTR: Kumul. Normal-V, Untere 195, Obere 205, σ = 10, μ = 200).<br>
Das Intervall ist \( [\mu - 0{,}5\sigma;\, \mu + 0{,}5\sigma] \) – kleiner als die 1σ-Umgebung, daher auch deutlich weniger als 68,3 %.</li>
</ol>
<p class="ergebnis">σ = 10 ml, μ = 200 ml, P ≈ 38,3 %</p>`,
      reward: { type: "motif", emoji: "🌟", name: "Goldener Stern", text: "Türchen 24! Der goldene Stern krönt deine Sammlung. Frohe Weihnachten!" }
    }
  ];

  /* Zuordnung zu den Teilaufgaben (Index 0 = a), 1 = b), …):
     h: für jeden Tipp die Teilaufgaben, unter denen er erscheint
     s: für jeden Schritt (<li>) der Lösung die Teilaufgabe, hinter der er erscheint
     x: zusätzliche Tipps [Text, [Teilaufgaben]] */
  const MAP = {
    1: { h: [[0, 2], [1, 3], [4]], s: [0, 1, 2, 3, 4] },
    2: { h: [[0], [0], [1], [2]], s: [0, 1, 2] },
    3: { h: [[0], [0, 1], [1], [2]], s: [0, 1, 2] },
    4: { h: [[0], [1], [1, 2], [2]], s: [0, 1, 2] },
    5: { h: [[0], [0, 3], [1], [2]], s: [0, 0, 1, 2, 3] },
    6: { h: [[0, 1], [0, 1, 2], [1]], s: [0, 0, 1, 2] },
    7: { h: [[0, 1], [1], [2]], s: [0, 0, 1, 2] },
    8: { h: [[0], [1], [2]], s: [0, 1, 2] },
    9: { h: [[0], [1], [1]], s: [0, 1, 1] },
    10: { h: [[0], [1], [2]], s: [0, 1, 2] },
    11: { h: [[0], [1, 2], [1]], s: [0, 1, 1, 1, 1, 2] },
    12: { h: [[0], [0], [0], [2]], s: [0, 0, 1, 2],
      x: [[r`Setze einen Wert zwischen den Schnittstellen ein, z. B. \( x = 0 \), und vergleiche die beiden Funktionswerte.`, [1]]] },
    13: { h: [[0, 1, 2], [0], [1]], s: [0, 1, 2] },
    14: { h: [[0, 1], [2], [3]], s: [0, 1, 2, 3] },
    15: { h: [[0], [1], [1]], s: [0, 1] },
    16: { h: [[0], [1], [1]], s: [0, 1, 1] },
    17: { h: [[0], [1, 2], [1, 2], [2]], s: [0, 1, 1, 2] },
    18: { h: [[1], [1], [2]], s: [0, 1, 2],
      x: [[r`WTR: <i>Kumul. Normal-V</i> mit Untere 170, Obere \( 10^9 \), σ = 20, μ = 180.`, [0]]] },
    19: { h: [[0, 1, 2], [0, 1, 2]], s: [0, 1, 2] },
    20: { h: [[0], [1], [2]], s: [0, 1, 2] },
    21: { h: [[0], [1], [1], [2]], s: [0, 1, 2] },
    22: { h: [[0], [0], [1]], s: [0, 1, 2],
      x: [[r`Die „2σ-Umgebung“ ist das Intervall \( [\mu - 2\sigma;\, \mu + 2\sigma] \). Setze \( \mu = 5 \) und \( \sigma = 0{,}1 \) ein.`, [2]]] },
    23: { h: [[0, 1], [0, 1], [0, 1], [0, 1]], s: [0, 0, 0, 2],
      x: [[r`Berechne \( P(26{,}8 \le X \le 33{,}2) \) mit <i>Kumul. Normal-V</i> (σ = 2,5, μ = 30).`, [2]]] },
    24: { h: [[0, 1], [0, 1], [0, 1]], s: [0, 0, 2],
      x: [[r`Nutze <i>Kumul. Normal-V</i> mit den Werten für σ und μ aus a) und b).`, [2]]] }
  };
  TASKS.forEach((t) => {
    const m = MAP[t.id];
    t.hintList = t.hints.map((text, i) => ({ text, parts: m.h[i] }));
    (m.x || []).forEach(([text, parts]) => t.hintList.push({ text, parts }));
    t.solFor = m.s;
    t.parts.forEach((p, i) => { p.hints = t.hintList.filter((h) => h.parts.includes(i)).map((h) => h.text); });
  });

  // Lösungswort: Jedes Türchen schaltet einen Buchstaben frei.
  const SOLUTION_WORD = "FROHEWEIHNACHTENMITGAUSS"; // 24 Buchstaben
  const WORD_BREAKS = [5, 16, 19]; // Leerzeichen nach diesen Positionen (FROHE WEIHNACHTEN MIT GAUSS)
  // Türchen n -> Position im Lösungswort (gemischt, damit es spannend bleibt)
  const DOOR_TO_POS = [null, 9, 0, 17, 4, 21, 12, 2, 19, 7, 14, 23, 5, 10, 1, 20, 15, 8, 22, 3, 13, 18, 6, 11, 16];

  window.NV = { CHAPTERS, LEVELS, TASKS, SOLUTION_WORD, WORD_BREAKS, DOOR_TO_POS, phi };
})();
