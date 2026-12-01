# Credite

## Voci pentru „Învață o limbă” (audio/lx)

Pronunția a fost generată cu [Piper](https://github.com/OHF-Voice/piper1-gpl) și vocile din [rhasspy/piper-voices](https://huggingface.co/rhasspy/piper-voices):

| Limba | Vocea | Licența datelor |
| --- | --- | --- |
| ro | ro_RO-mihai-medium | CC0 |
| it | it_IT-paola-medium | CC0 |
| en | en_GB-cori-medium | CC BY 4.0 — Hi-Fi Multi-Speaker English TTS Dataset, NVIDIA Corporation (Bakhturina et al., Interspeech 2021) |
| es | es_ES-sharvard-medium | CC BY 3.0 — Sharvard corpus, University of Edinburgh DataShare |
| fr | fr_FR-siwis-medium | CC BY 4.0 — SIWIS French Speech Synthesis Database, University of Edinburgh DataShare |
| de | de_DE-thorsten-medium | CC0 — Thorsten-Voice (Thorsten Müller) |
| nb | no_NO-talesyntese-medium | CC0 — Språkbanken, Nasjonalbiblioteket |
| pl | pl_PL-gosia-medium | CC0 |

Fișierele se regenerează cu `python3 tools/gen_lx_audio.py`.

## Filtru de cuvinte nepotrivite (cenzura.json → `_auto`)
- List of Dirty, Naughty, Obscene, and Otherwise Bad Words — Shutterstock (LDNOOBW), licență CC BY 4.0: https://github.com/LDNOOBW/List-of-Dirty-Naughty-Obscene-and-Otherwise-Bad-Words
- censor-text/profanity-list — domeniu public (Unlicense): https://github.com/censor-text/profanity-list
- Actualizare automată: `python3 tools/cenzura_sync.py` (sare cuvintele din `_permis` și pe cele folosite deja în pack.json). Lista de sus, scrisă de noi, rămâne singura care blochează publicarea întrebărilor.
