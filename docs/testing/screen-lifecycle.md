# MEM-11 · Den Screen-Lifecycle testen

Ein Unit-Test prüft eine abgegrenzte Aufgabe. Beispielsweise kann der Outcome-Test aus einem Punktestand den Gewinner bestimmen, ohne eine Seite zu starten. Der Integrationstest in `screen-lifecycle.test.ts` prüft das Zusammenspiel. Ein Klick auf den Startknopf führt über die Settings zum echten Spiel. Nach dem letzten Paar muss der Abschluss-Callback die Game-Section durch das Ergebnis mit dem erspielten Punktestand ersetzen. Ein einzeln korrekt berechnetes Ergebnis würde diesen Übergang noch nicht belegen.

## Was die fünf neuen Tests beobachten

| Szenario | Handlung und fachliche Invariante | Woran ein Lifecycle-Fehler sichtbar wird |
| --- | --- | --- |
| 1, 2 · Start und Wechsel | Nach dem Start liegt nur Home unter `#app`. Nach einem Klick liegt dort nur Settings. | Auch eine versteckte Section würde mitgezählt. Die gespeicherte Home-Referenz muss vom Dokument getrennt sein. |
| 3, 4, 7 · Zwei vollständige Runden | Zweimal über Settings starten, alle Paare finden, den finalen Punktestand prüfen und über Result nach Home zurückkehren. Pro Abschicken des Formulars startet genau ein Spiel. | Doppelte Submit-Handler könnten zwei Boards direkt hintereinander aufbauen. Selbst wenn nur das letzte sichtbar wäre, würde der zweite Start gezählt. Eine übernommene Punktzahl fällt beim nächsten Rundenstart auf. |
| 6 · Quit und Resume | Eine Karte aufdecken, den Dialog öffnen, über den Resume-Knopf schliessen und die Partnerkarte anklicken. | Nur wenn der angefangene Zug erhalten bleibt, bringt dieser Klick einen Punkt. |
| 5, 9 · Abbruch vor Result | Das letzte Paar finden und während der letzten 500 ms über Quit nach Home zurückkehren. In der nächsten Runde über die alte Frist hinweg ein Paar spielen. | Der Test prüft das Löschen des konkreten Timers bereits auf Home. Ein Neustart könnte versäumtes Cleanup sonst nachholen. Ein verspäteter Wechsel zu Result würde die neue Runde unterbrechen. |
| 8 · Result-Cleanup | In `result-screen.test.ts` den Result-Screen während der ersten Phase per `dispose()` beenden. | Die Timer-ID muss an `clearTimeout` gehen. Auch nach 1800 ms muss der Container leer sein. Über die reguläre UI erscheint der Zurück-Knopf erst nach dieser Frist, deshalb erfolgt diese Prüfung direkt am Result-Screen. |

## Wie ein Test zu lesen ist

- **Arrange, Act, Assert** bedeutet vorbereiten, handeln, beobachten. Beim Resume-Test ist die offene erste Karte die Vorbereitung. Das Fortsetzen und Anklicken der Partnerkarte sind die Handlung. Der Punkt im echten Header ist der beobachtbare Beleg. Bei mehrstufiger Navigation sichern Zwischenprüfungen den jeweiligen Übergang.
- **DOM-Fixture und Hooks.** Die Fixture ist der Seitenkörper aus der echten `index.html` in jsdom. `beforeEach` installiert ihn vor jedem Test. Erst danach importiert der Hook `main.ts`, weil das Modul beim Laden seinen App-Container speichert und Home initialisiert. `vi.resetModules()` sorgt dafür, dass der Import mit der neuen Fixture ausgeführt wird. Zwischen den beiden Runden desselben Tests bleibt derselbe Modulzustand bestehen. So kann der Test einen Fehler beim zweiten Start entdecken.
- **Fake Timers.** Die virtuelle Uhr lässt den Test die 500 ms der letzten Kartenanimation und die 1800 ms bis zur Ergebnisanzeige gezielt verstreichen. Für das Cleanup beobachten Spies den geplanten Timeout und seine ID. So verfälschen andere Timer im Test-DOM die Prüfung nicht. Erst nach den Assertions räumt `afterEach` die Testumgebung auf und stellt die echte Uhr wieder her.
- **Mocks und Spies.** Der bestehende Result-Test nutzt mit `vi.fn()` einen Ersatz für den Zurück-Callback. Der Integrations­test nutzt mit `vi.spyOn()` einen Beobachter für `initializeGame`, der die echte Funktion weiter ausführt. Die Karten werden tatsächlich gemischt. Ihre gerenderten Paar-IDs erlauben reproduzierbare Züge bei jeder Reihenfolge.
- **Dialog in jsdom.** Der Test bildet das Setzen und Entfernen des Öffnungszustands sowie das native Schliessen beim Absenden von `form[method="dialog"]` nach. Die Klicks laufen über die gerenderten Knöpfe. Geprüft wird die Fortsetzung des Spiels. Modaler Fokus und Tastaturbedienung gehören zur Browserprüfung.

## Bestehende Abdeckung und Branch-Abgleich

`tests/game/game.test.ts` prüft bereits die Fristen für Fehlversuch und Abschluss, das Entfernen des Board-Handlers sowie das Unterdrücken alter Callbacks nach Dispose und Neuinitialisierung. Die vorhandenen Result-Tests prüfen die sofortige Game-over-Phase, die Grenze bei 1799/1800 ms und den Zurück-Callback. Die neuen Navigationstests nutzen diese Abläufe über die UI, ohne die Grenzwerttests zu wiederholen.

Commit `d60938b` auf `test/extend-coverage` ergänzt einen eigenständigen Test. Er beendet den Result-Screen nach 500 ms und prüft den leeren Container sofort und nach weiteren 1300 ms. Die verwendete ResultScreen-Implementierung stimmt mit der auf `main` überein. Der neue Test auf `main` prüft zusätzlich die gezielte Timer-Freigabe. Die Branches wurden nicht zusammengeführt.
