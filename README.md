# Little Learning Club Playroom

The second CAST Minds prototype is an early-learning playroom. Six activities use pictures, recorded speech, drawing, and musical examples to invite a response. Python defines the rounds, resolves choices, and prepares the same activity screens for connected and offline sessions.

![Playroom home with six activities for early learners](docs/home.png)

## Run locally

Requires Python 3.10 or later. Clone the repository and start the server:

```bash
git clone https://github.com/castminds/llc-discovery.git
cd llc-discovery
python3 backend/app.py
```

Open [the playroom](http://localhost:3000). Use `--port` to select another port. The server uses the Python standard library.

## Instructional engineering notes

| Activity | Objective | Facilitation |
| --- | --- | --- |
| Sound Safari | Associate an initial sound with a picture and recognize familiar printed words. | Say both words aloud. Invite the learner to identify the sound they share. |
| Trace & Draw | Practice the stroke sequence for A, L, U, and N. | Model the first stroke. The learner can lift and resume at the colored dot, restart, or skip a letter. |
| Number Garden | Count sets, combine small quantities, and extend patterns. | Invite the learner to point once per object or describe what repeats. |
| Hola, Friend! | Connect a Spanish greeting, color, or expression with its meaning. | Replay the word card. Accept a spoken response, a gesture, or a color selection. |
| Make Music | Reproduce a count of three or four beats and compare two pitches. | Demonstrate the sounds before inviting a response. Beat rounds count taps. Timing accuracy is outside their scoring criteria. |
| Wonder Walk | Connect observations about animals, plants, and weather with everyday choices. | Ask which detail helped the learner decide. Try a second example after the round. |

Give the learner time to initiate, retry, or stop an activity. The observations above support discussion with a facilitator. The application stores the voice preference in the browser and keeps responses within the current play session.

## Maintenance

1. Edit the activities and recording references in `backend/content.json`. Use zero-based answer indices. Trace coordinates refer to a 170 by 185 drawing board. Pitch values are frequencies in hertz.
2. Review the affected screen and its feedback together. Python builds each destination in `backend/playroom.py`. The browser handles pointer input in `backend/trace.js` and sound synthesis in `backend/music.js`.
3. Run `cd backend && python3 -m unittest discover -s tests -v`. The suite checks catalog validation, game transitions, resources, and HTTP delivery.
4. Test the playroom on localhost or HTTPS. Once the service worker activates, reload offline and open a new activity. A browser with Web Audio supports the musical demonstrations. Recorded narration is bundled with the project.

## Browser verification

The optional end-to-end suite uses Playwright with Chromium. With the server running, execute the following commands in a test environment.

```bash
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r backend/checks/requirements.txt
python3 -m playwright install chromium
python3 backend/checks/browser.py http://localhost:3000
```

## Source and evaluation scope

The published playroom supplied the activity prompts, interface design, letter paths, and recorded vocabulary. This repository implements the Python catalog, screen rendering, and delivery layer and adapts the pointer and audio interactions for the browser. The portfolio edition uses a generic greeting.

Software checks establish whether the controls, feedback, audio, and offline screens behave as specified. To investigate pitch discrimination in a facilitated session, present a new pair of notes, reverse their order, and invite the learner to select the higher note in each pair. Record any prompts provided. This procedure is proposed for formative observation.

## Independent reproduction

Open the second music round in `backend/content.json`. Predict the correct response from the frequencies, then follow the round through `music_screen` in `backend/playroom.py` and `bindMusic` in `backend/music.js`. Reverse the frequency order and adjust the answer index in a local copy. Verify both the retry and success paths before committing a content change.

## Project structure

```text
frontend/               Browser edition published by Netlify
  index.html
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

## Deploy to Netlify

The `frontend/` folder holds CAST Minds Discovery Playroom, the static browser edition. It has no build step or dependencies and is separate from the Python edition described above.

1. In Netlify, choose **Add new project**, then **Import an existing project**, and select this repository.
2. Keep the detected settings. `netlify.toml` sets the publish folder to `frontend`.
3. Deploy. Later pushes to the production branch publish automatically.

To preview locally, run `python3 -m http.server 8080 --directory frontend` and open [http://localhost:8080](http://localhost:8080).

Edit `frontend/src/data/` to change its activities. Changes to `backend/content.json` do not carry over.

Illustration credits are listed in `frontend/src/assets/images/CREDITS.md`.

## Code composition

Development follows the [project composition guidelines](CONTRIBUTING.md),
which are based on the BYU CS 111 composition guide.
