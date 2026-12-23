const activities = [
    {
        id: 'sounds',
        title: 'Sound Safari',
        subject: 'Reading',
        detail: 'Find the first sound',
        icon: '🐝',
        theme: 'peach',
        rounds: [
            {
                prompt: 'Which picture starts like sun?',
                picture: '☀️',
                options: [
                    ['🐝', 'Bee'],
                    ['🧦', 'Sock'],
                    ['🌙', 'Moon'],
                ],
                answer: 1,
                hint: 'Say sun and sock slowly. Listen to the first sound.',
            },
            {
                prompt: 'Which picture starts like moon?',
                picture: '🌙',
                options: [
                    ['🐭', 'Mouse'],
                    ['🐱', 'Cat'],
                    ['🐶', 'Dog'],
                ],
                answer: 0,
                hint: 'Listen to moon and mouse. They start the same way.',
            },
            {
                prompt: 'Which picture starts like fish?',
                picture: '🐟',
                options: [
                    ['🚌', 'Bus'],
                    ['🦆', 'Duck'],
                    ['🦊', 'Fox'],
                ],
                answer: 2,
                hint: 'Stretch the first sound in fish and fox.',
            },
            {
                prompt: 'Find the word cat.',
                picture: '🐱',
                options: [
                    ['cap', ''],
                    ['cat', ''],
                    ['mat', ''],
                ],
                answer: 1,
                hint: 'Cat starts like cup and ends like hat.',
            },
            {
                prompt: 'Find the word sun.',
                picture: '☀️',
                options: [
                    ['sun', ''],
                    ['sit', ''],
                    ['run', ''],
                ],
                answer: 0,
                hint: 'Sun starts like sock and ends like run.',
            },
        ],
    },
    {
        id: 'trace',
        title: 'Trace & Draw',
        subject: 'Writing',
        detail: 'Follow the dotted letters',
        icon: '✏️',
        theme: 'lilac',
    },
    {
        id: 'math',
        title: 'Number Garden',
        subject: 'Math',
        detail: 'Count, add, and find patterns',
        icon: '🌷',
        theme: 'lemon',
        rounds: [
            {
                prompt: 'Count the berries. How many?',
                picture: '🫐 🫐 🫐 🫐 🫐 🫐',
                options: [['5'], ['7'], ['6']],
                answer: 2,
                hint: 'Touch and count each berry one time.',
            },
            {
                prompt: 'What number comes after 14?',
                picture: '12   13   14   ?',
                options: [['15'], ['16'], ['13']],
                answer: 0,
                hint: 'Count with me. Twelve, thirteen, fourteen, fifteen.',
            },
            {
                prompt: 'Two apples and one more. How many altogether?',
                picture: '🍎 🍎  +  🍎',
                options: [['2'], ['3'], ['4']],
                answer: 1,
                hint: 'Hold up two fingers, then add one more.',
            },
            {
                prompt: 'What comes next in the pattern?',
                picture: '🍓 🍋 🍋   🍓 🍋 ?',
                options: [
                    ['🍓', 'Strawberry'],
                    ['🍌', 'Banana'],
                    ['🍋', 'Lemon'],
                ],
                answer: 2,
                hint: 'Say it with me. Strawberry, lemon, lemon. Strawberry, lemon…',
            },
            {
                prompt: 'Which number finishes our count to 20?',
                picture: '17   18   19   ?',
                options: [['18'], ['20'], ['21']],
                answer: 1,
                hint: 'Count with me. Seventeen, eighteen, nineteen, twenty.',
            },
            {
                prompt: 'Three stars and two more. How many altogether?',
                picture: '⭐ ⭐ ⭐  +  ⭐ ⭐',
                options: [['5'], ['4'], ['6']],
                answer: 0,
                hint: 'Try three fingers on one hand and two on the other.',
            },
        ],
    },
    {
        id: 'spanish',
        title: 'Hola, Friend!',
        subject: 'Spanish',
        detail: 'Listen and say new words',
        icon: '💬',
        theme: 'mint',
        rounds: [
            {
                word: 'Hola',
                meaning: 'Hello',
                picture: '👋',
                prompt: 'Listen, then say it with me. Hello in Spanish is hola.',
            },
            {
                word: 'Rojo',
                meaning: 'Red',
                picture: '🔴',
                prompt: 'Listen, then say it with me. Red in Spanish is rojo.',
                options: [
                    ['🟡', 'Yellow'],
                    ['🔴', 'Red'],
                    ['🔵', 'Blue'],
                ],
                answer: 1,
            },
            {
                word: 'Azul',
                meaning: 'Blue',
                picture: '🔵',
                prompt: 'Listen, then say it with me. Blue in Spanish is azul.',
                options: [
                    ['🔵', 'Blue'],
                    ['🔴', 'Red'],
                    ['🟡', 'Yellow'],
                ],
                answer: 0,
            },
            {
                word: 'Amarillo',
                meaning: 'Yellow',
                picture: '🟡',
                prompt: 'Listen, then say it with me. Yellow in Spanish is amarillo.',
                options: [
                    ['🔴', 'Red'],
                    ['🔵', 'Blue'],
                    ['🟡', 'Yellow'],
                ],
                answer: 2,
            },
            {
                word: 'Gracias',
                meaning: 'Thank you',
                picture: '💛',
                prompt: 'Listen, then say it with me. Thank you in Spanish is gracias.',
            },
        ],
    },
    {
        id: 'music',
        title: 'Make Music',
        subject: 'Music',
        detail: 'Tap beats and hear high and low',
        icon: '🥁',
        theme: 'sky',
    },
    {
        id: 'world',
        title: 'Wonder Walk',
        subject: 'Our world',
        detail: 'Explore animals and weather',
        icon: '🐞',
        theme: 'pink',
        rounds: [
            {
                prompt: 'Where does a fish live?',
                picture: '🐟',
                options: [
                    ['🌳', 'Tree'],
                    ['🌊', 'Water'],
                    ['🏠', 'House'],
                ],
                answer: 1,
                hint: 'Think about where a fish can swim.',
            },
            {
                prompt: 'What can you use to stay dry in the rain?',
                picture: '🌧️',
                options: [
                    ['☂️', 'Umbrella'],
                    ['🕶️', 'Glasses'],
                    ['🧤', 'Gloves'],
                ],
                answer: 0,
                hint: 'What could you hold over your head to block the rain?',
            },
            {
                prompt: 'What helps a plant grow?',
                picture: '🌱',
                options: [
                    ['🧸', 'Teddy bear'],
                    ['🧦', 'Sock'],
                    ['💧', 'Water'],
                ],
                answer: 2,
                hint: 'Think about what you pour on a plant.',
            },
            {
                prompt: 'Which animal hatches from an egg?',
                picture: '🥚',
                options: [
                    ['🐶', 'Puppy'],
                    ['🐥', 'Chick'],
                    ['🐱', 'Kitten'],
                ],
                answer: 1,
                hint: 'Think of the baby bird that goes peep, peep.',
            },
            {
                prompt: 'What could you wear to keep warm in the snow?',
                picture: '❄️',
                options: [
                    ['🧥', 'Coat'],
                    ['🩴', 'Sandals'],
                    ['🩱', 'Swimsuit'],
                ],
                answer: 0,
                hint: 'Look for something warm with long sleeves.',
            },
        ],
    },
];

const letters = [
    {
        name: 'A',
        strokes: [
            [
                [45, 144],
                [85, 45],
            ],
            [
                [85, 45],
                [125, 144],
            ],
            [
                [62, 105],
                [108, 105],
            ],
        ],
    },
    {
        name: 'L',
        strokes: [
            [
                [56, 44],
                [56, 144],
            ],
            [
                [56, 144],
                [120, 144],
            ],
        ],
    },
    {
        name: 'U',
        strokes: [
            [
                [49, 46],
                [49, 112],
                [54, 129],
                [65, 139],
                [85, 143],
                [105, 139],
                [116, 129],
                [121, 112],
                [121, 46],
            ],
        ],
    },
    {
        name: 'N',
        strokes: [
            [
                [49, 144],
                [49, 46],
            ],
            [
                [49, 46],
                [121, 144],
            ],
            [
                [121, 144],
                [121, 46],
            ],
        ],
    },
];
const musicPrompts = [
    'Listen to the three steady beats. Then tap the drum three times.',
    'Listen to the two notes. Which one sounds higher?',
    'Listen to the two notes. Which one sounds lower?',
    'Listen to the four steady beats. Then tap the drum four times.',
];
const voiceLines = {
    greeting: 'Hi, Luna! Pick a game to play.',
    retry: 'Try one more time.',
    correct: 'You found it!',
    traceCorrect: 'You traced the letter!',
    traceHint: 'Start at the colored dot and follow the dotted line.',
    done: 'You did it! Pick another game, or play this one again.',
    spanishFind: 'Can you find that color?',
    spanishIntro: 'Listen, then say the word with me.',
    high: 'That is the higher note.',
    low: 'That is the lower note.',
    tapDone: 'You played every beat!',
};
