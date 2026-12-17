# MEM-14 · Layoutstabilität der Settings-Aktionsleiste

## Versuchsaufbau

Gemessen im lokalen Spiel mit Headless-Chrome 159, 900 CSS-Pixel Viewporthöhe und Gerätepixelfaktor 1. Für jede Breite wurden im bisherigen Flex-Layout und im Grid dieselben 60 Kombinationen aus Theme, Startspieler und Boardgrösse über das Formular durchlaufen. Jede Gruppe konnte auch leer sein (5 × 3 × 4). Die Messung wartete auf Schriften, Bilder und einen Animationsframe.

Die horizontale Verschiebung ist die grösste Spannweite der linken Kante eines der sechs direkten Kindelemente über alle Zustände, relativ zur linken Kante der Leiste. Gemessen wurde mit `getBoundingClientRect()`. Textbereiche wurden mit DOM-Ranges auf Zeilenumbrüche und Überstand geprüft.

| Viewport (px) | Leistenbreite (px) | Max. Verschiebung Flex → Grid (px) | Leistenhöhe Flex → Grid (px) | Pfeilfläche im Grid (px) |
| ---: | ---: | ---: | ---: | ---: |
| 320 | 285,8 | 48,4 → 0 | 48 → 48 | 9,3 × 48 |
| 480 | 436,2 | 48,4 → 0 | 48 → 48 | 14,2 × 48 |
| 700 | 643,0 | 56,5 → 0 | 56 → 56 | 20,9 × 56 |
| 900 | 427,0 | 56,5 → 0 | 56 → 56 | 13,9 × 56 |
| 1440 | 460,0 | 60,0 → 0 | 56–60 → 56 | 14,9 × 56 |

## CSS-Änderung und Beobachtungen

Die drei Textspalten teilen sich den freien Platz im Verhältnis 1,25 zu 1,4 zu 1. Der Startbutton erhält seine Inhaltsbreite. Die beiden Pfeile erhalten je 3,25 % der Leistenbreite, begrenzt auf 2 em, und eine Höhe von 4 em. So passen beide SVGs mit ihren unterschiedlichen intrinsischen Massen (27 × 56 und 37 × 60) proportional in dieselbe Fläche. Fett gesetzte Auswahlen und wechselnde Textlängen verändern die Spaltenbreiten nicht. Die bisherigen breitenabhängigen Pfeilregeln entfallen.

Bei zunächst 4 % Pfeilbreite brach „Board size“ bei 320 px um. Mit 3,25 % blieben alle drei Texte bei allen fünf Breiten in jedem Zustand vollständig einzeilig. Auch die vertikalen Positionen aller sechs Elemente blieben innerhalb jeder Breite konstant. Der Startbutton war in allen 300 Grid-Messungen genau dann aktiviert, wenn alle drei Einstellungen gewählt waren. Die Änderung betrifft nur das Layout der Leiste. Die vorhandenen Regeln für Auswahl, Hover, Fokus und deaktivierte Bedienelemente wurden beibehalten.

## Grenzen und visuelle Abnahme

Bei 320 px ist die Spalte für „Board size“ nur rund 0,5 px breiter als der Text. Umbruch ist erlaubt, falls andere Schriftmetriken mehr Platz benötigen. Die schmalste Pfeilfläche misst rund 9 px. Wie gut der aktivierte Pfeil dort erkennbar ist und wie die grösseren Zwischenräume bei 700 px wirken, beurteilt Quirin visuell. Die Messreihe erfasst Auswahlwechsel in Chrome bei Standardzoom. Hover-Skalierung, andere Browser und individuelle Textvergrösserung wurden nicht vermessen.

Typecheck, alle 34 Tests und der Production-Build waren erfolgreich.
