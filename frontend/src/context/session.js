const SOUND_KEY = 'llc-sound';

function readSoundPreference() {
    try {
        return localStorage.getItem(SOUND_KEY) !== 'off';
    } catch {
        return true;
    }
}

/** Choices that several pages share during one visit. */
export const session = {
    activity: undefined,
    roundIndex: 0,
    replay: undefined,
    isSoundOn: readSoundPreference(),
};

export function saveSoundPreference() {
    try {
        localStorage.setItem(SOUND_KEY, session.isSoundOn ? 'on' : 'off');
    } catch {
        // Private browsing can block storage. The choice lasts for this visit.
    }
}
