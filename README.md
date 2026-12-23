# CAST Minds Discovery Playroom

Discovery Playroom is a set of six early-learning activities that use pictures, recorded speech, drawing, and music to invite a response. It is the second CAST Minds instructional design prototype.

**[Open the live site](https://cast-minds-discovery.netlify.app)**

![Number Garden activity with six berries and the choices 5, 7, and 6](docs/website.png)

## At a glance

| | |
| --- | --- |
| **Activities** | Reading, writing, math, Spanish, music, and science |
| **Interaction** | Picture choices, letter tracing, and tapped beats |
| **Sound** | Recorded narration with a voice control, and tones made in the browser |
| **Privacy** | Responses are not recorded. Only the voice setting is saved, in the browser |
| **Built with** | HTML, CSS, and JavaScript for the website; Python for the companion edition |

## Two editions

- **Website (`frontend/`):** the version Netlify publishes. It needs a connection.
- **Python edition (`backend/`):** an earlier companion version that runs locally. It adds content validation, offline screens, and automated tests.

## Run it locally

```bash
git clone https://github.com/castminds/llc-discovery.git
cd llc-discovery
```

| Edition | Command | Address |
| --- | --- | --- |
| Website | `python3 -m http.server 8080 --directory frontend` | [localhost:8080](http://localhost:8080) |
| Python | `python3 backend/app.py` | [localhost:3000](http://localhost:3000) |

The Python edition needs Python 3.10 or later and uses only the standard library. Use `--port 3001` to select another port. Its server is intended for local demonstrations.

## Project structure

```text
frontend/               Website published by Netlify
  index.html
  credits.html
  src/
    assets/             Recordings, icons, illustrations, and styles
    components/         Reusable interface pieces
    context/            State shared between pages
    data/               Activities, messages, and recording references
    pages/              One file per screen
    services/           Speech and musical tones
    utils/              Small helpers
    main.js
backend/                Python edition, its tests, and browser checks
docs/                   README images
```

## Edit and publish

Netlify publishes `frontend/` whenever a change reaches the `arche` branch. The settings are in `netlify.toml`. There is no build step and nothing to install.

1. Edit activities, prompts, and answers in `frontend/src/data/`. Answer indices start at zero.
2. If spoken wording changes, update its recording and its entry in `narration.js`. The browser's own voice reads any line without a recording.
3. Letter paths are in `letters.js`. Check a changed letter by tracing it from start to finish.
4. Preview the site locally, then play the changed activity with the sound on.

The two editions keep separate content. A change in `frontend/src/data/` does not carry over to `backend/content.json`.

## Instructional design notes

| Activity | Objective | Facilitation |
| --- | --- | --- |
| Sound Safari | Associate an initial sound with a picture and recognize familiar printed words. | Say both words aloud. Invite the learner to identify the sound they share. |
| Trace & Draw | Practice the stroke sequence for A, L, U, and N. | Model the first stroke. The learner can lift and resume at the colored dot, restart, or skip a letter. |
| Number Garden | Count sets, combine small quantities, and extend patterns. | Invite the learner to point once per object or describe what repeats. |
| Hola, Friend! | Connect a Spanish greeting, color, or expression with its meaning. | Replay the word card. Accept a spoken response, a gesture, or a color selection. |
| Make Music | Reproduce a count of three or four beats and compare two pitches. | Demonstrate the sounds before inviting a response. Beat rounds count taps. Timing accuracy is outside their scoring criteria. |
| Wonder Walk | Connect observations about animals, plants, and weather with everyday choices. | Ask which detail helped the learner decide. Try a second example after the round. |

Give the learner time to initiate, retry, or stop an activity. The observations above support discussion with a facilitator.

## Python edition

This is the original version of the project, kept for reference. It has an older design and its own copy of the activities. The live site does not use it, and nothing in this section is needed to run or edit the website.

### Maintenance

1. Edit the activities and recording references in `backend/content.json`. Use zero-based answer indices. Trace coordinates refer to a 170 by 185 drawing board. Pitch values are frequencies in hertz.
2. Review the affected screen and its feedback together. Python builds each destination in `backend/playroom.py`. The browser handles pointer input in `backend/trace.js` and sound synthesis in `backend/music.js`.
3. Run `cd backend && python3 -m unittest discover -s tests -v`. The suite checks catalog validation, game transitions, resources, and HTTP delivery.
4. Test the playroom on localhost or HTTPS. Once the service worker activates, reload offline and open a new activity. A browser with Web Audio supports the musical demonstrations. Recorded narration is bundled with the project.

### Browser checks (optional)

With the Python server running, use a second terminal:

```bash
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r backend/checks/requirements.txt
python -m playwright install chromium
python backend/checks/browser.py http://localhost:3000
```

### Trace one round

Open the second music round in `backend/content.json`. Predict the correct response from the frequencies, then follow the round through `music_screen` in `backend/playroom.py` and `bindMusic` in `backend/music.js`. Reverse the frequency order and adjust the answer index in a local copy. Verify both the retry and success paths before committing a content change.

## Evaluation scope

The published playroom supplied the activity prompts, interface design, letter paths, and recorded vocabulary. The Python edition implements the catalog, screen rendering, and delivery layer and adapts the pointer and audio interactions for the browser. It uses a generic greeting.

Software checks establish whether the controls, feedback, audio, and offline screens behave as specified. To investigate pitch discrimination in a facilitated session, present a new pair of notes, reverse their order, and invite the learner to select the higher note in each pair. Record any prompts provided. This procedure is proposed for formative observation.

## Credits

Most illustrations are adapted from [OpenMoji](https://openmoji.org) and shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). See the [illustration credits](frontend/src/assets/images/CREDITS.md) for details.

## Code composition

Development follows the [project composition guidelines](CONTRIBUTING.md), which are based on the BYU CS 111 composition guide.
