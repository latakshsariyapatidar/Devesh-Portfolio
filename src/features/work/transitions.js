/** Order matches the branches in monitor.frag. */
const TRANSITIONS = ['cut', 'dissolve', 'whip', 'wipe', 'iris', 'luma'];

export const getTransitionIndex = (name) => Math.max(0, TRANSITIONS.indexOf(name));
