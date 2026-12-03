# Nexoria Content Schema 1.0 – Pilot

Dieses Paket beschreibt das **normalisierte Zielformat** für einen kuratierten Pilot. Es ist kein Import-Schema für die bestehenden `category-*.json`- oder `logic-data.json`-Dateien.

## Dateien
- `content.schema.json`: JSON Schema Draft 2020-12 für die Struktur und Typen.
- `validate_content.py`: zusätzliche semantische Prüfungen, die JSON Schema allein nicht ausdrückt (Referenz-IDs, eindeutige Element-IDs, Altersgrenzen, globale doppelte Content-IDs).
- `example-single-choice.json`: syntaktisch und semantisch gültiger Beispiel-Datensatz.

## Ausführen
Python 3.10+ und `jsonschema` erforderlich:

```bash
python -m pip install jsonschema
python validate_content.py example-single-choice.json
```

Mehrere Dateien können gemeinsam geprüft werden:

```bash
python validate_content.py content-a.json content-b.json
```

## Noch nicht abgedeckt
- Existenz von `categoryId` in einem verbindlichen Kategorienregister (derzeit nicht freigegeben).
- Redaktionelle Richtigkeit, eindeutige Lösung, Altersangemessenheit, Dubletten im Sinn gleicher Inhalte.
- Lernpaket-/Escape-Room-Abhängigkeiten, Publishing-Regeln und Freigabeprozess.
- automatische Migration des Altbestands.

## Designentscheidungen für den Pilot
Die vorhandenen Quelldateien bleiben unverändert. Dieses Schema setzt auf eine `payload`-Union und stabile Options-/Element-IDs. Ein Importer muss alte Feldnamen und `correct`-Indexwerte explizit und geprüft in dieses Format überführen. `categoryId` ist vorläufig ein geprüftes Schlüssel-Format; eine verbindliche Registry ist noch zu definieren.
