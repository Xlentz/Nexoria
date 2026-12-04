# Nexoria V0.3.5.1 – Modal-Fix fuer iOS

- Lernhistorie und Reset-Dialog werden per React Portal direkt in document.body gerendert.
- Dadurch sind sie nicht mehr von Scroll-/Stacking-Kontexten des Profilinhalts abhaengig.
- Dialog-Backdrop scrollt bei kleinen Viewports selbst; Dialog hat eine eigene begrenzte Scrollflaeche.
- Safe-Area-Abstaende fuer iPhone-Displays beruecksichtigt.
- Reset-Datenlogik und Bestaetigungsanforderung bleiben unveraendert.
