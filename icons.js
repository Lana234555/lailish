/* icons.js — Lailish's own icon set (Lana 12-17: every icon must be ours, one style).
   Line icons on a 24 grid, stroke 1.8, round caps, plain colour (currentColor, white in the app).
   LANA 12-17: NO gradients on icons, just white. Small diamond from the logo as the signature.
   A.ICO = { name: svgInner }, A.ic(name, cls) → inline <svg>.
   A.ICON_MAP = { emoji: name }: interface emoji in the DOM are swapped for our icons
   (text nodes only, never inside inputs, textareas, scripts, svg or [data-raw-emoji]).
   Word pictures and story scenes are NOT swapped here (they get their own sets later).
   Loaded last. New UI should call A.ic(name) directly instead of typing an emoji. */
(() => {
  const A = window.APP || (window.APP = {});
  const d = (x, y, s, f) => `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="${(s * .2).toFixed(2)}" transform="rotate(45 ${x} ${y})" fill="${f || "currentColor"}" stroke="none"/>`;
  const ICO = {
    /* navigation */
    home: '<path d="M4 11.2 12 4.5l8 6.7V20h-5.2v-5.6H9.2V20H4z"/>' + d(12, 10.6, 3),
    city: '<path d="M3 20h18M5 20V9.5l4-2.5V20M9 20V5h6v15M15 20v-8.5l4 2V20"/><path d="M11.5 8.5h1M11.5 11.5h1M11.5 14.5h1M6.8 12h.4M6.8 15h.4M17 15.5h.4"/>' + d(12, 3, 2.2),
    lessons: '<path d="M5 4.5h11a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>' + d(12, 9, 3.4),
    day: '<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>' + d(12, 15, 3.4),
    review: '<path d="M4.8 11.2A7.3 7.3 0 0 1 17.4 7"/><path d="M17.8 3.6v3.8H14"/><path d="M19.2 12.8A7.3 7.3 0 0 1 6.6 17"/><path d="M6.2 20.4v-3.8H10"/>' + d(12, 12, 4.2),
    memory: '<path d="M11.4 5.2a2.6 2.6 0 0 0-4.6 1 2.7 2.7 0 0 0-1.6 4.6 2.8 2.8 0 0 0 1.4 4.6 2.6 2.6 0 0 0 4.8 1.2z"/><path d="M12.6 5.2a2.6 2.6 0 0 1 4.6 1 2.7 2.7 0 0 1 1.6 4.6 2.8 2.8 0 0 1-1.4 4.6 2.6 2.6 0 0 1-4.8 1.2z"/>' + d(12, 19.6, 2.4),
    settings: '<path d="M12 3.5l2 1.6 2.5-.4 1 2.4 2.3 1.1-.4 2.5L21 12l-1.6 1.9.4 2.5-2.3 1.1-1 2.4-2.5-.4-2 1.6-2-1.6-2.5.4-1-2.4-2.3-1.1.4-2.5L3 12l1.6-1.9-.4-2.5 2.3-1.1 1-2.4 2.5.4z"/>' + d(12, 12, 4.4),
    profile: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.4-3.6 4.2-5.5 7.5-5.5s6.1 1.9 7.5 5.5"/>' + d(19.5, 4.5, 2.4),
    help: '<path d="M5 5.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-4.5 3v-3H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/><path d="M10 9.6a2.1 2.1 0 1 1 2.6 2c-.4.1-.6.4-.6.8v.4"/>' + d(12, 15.2, 1.6),
    book: '<path d="M3 5.5c3-1 6-.6 9 1.5 3-2.1 6-2.5 9-1.5V19c-3-1-6-.6-9 1.5-3-2.1-6-2.5-9-1.5z"/><path d="M12 7v13.5"/>' + d(12, 3, 2),
    map: '<path d="M3.5 6.5 9 4.5l6 2 5.5-2v13l-5.5 2-6-2-5.5 2z"/><path d="M9 4.5v13M15 6.5v13" stroke-dasharray="1.6 2.4"/>' + d(15, 11, 2.8),
    history: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4 3.8v3.6h3.6"/><path d="M12 8v4.2l2.6 1.6"/>' + d(12, 12.2, 1.8),
    stats: '<path d="M3.5 20h17"/><path d="M6.5 20v-6M12 20V9M17.5 20v-9"/>' + d(6.5, 11.6, 2.6) + d(12, 6.6, 2.6) + d(17.5, 8.6, 2.6),
    progress: '<path d="M3.5 20h17"/><path d="M4.5 16.5 9 12l3.5 2.5L18 8.5"/>' + d(19.4, 7, 3.2),
    exit: '<path d="M14 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H14"/><path d="M10.5 12h10M17 8.5l3.5 3.5-3.5 3.5"/>' + d(8, 12, 2),
    shop: '<path d="M5 8h14l-1 12H6z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>' + d(12, 14.5, 3.2),
    /* sections */
    game: '<path d="M7.5 7h9a4.5 4.5 0 0 1 4.3 5.8l-1.2 4.1a2.3 2.3 0 0 1-3.8 1L13.8 16h-3.6l-2 1.9a2.3 2.3 0 0 1-3.8-1l-1.2-4.1A4.5 4.5 0 0 1 7.5 7z"/><path d="M8 10v3M6.5 11.5h3"/>' + d(16, 11.5, 2.6),
    listen: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="6" rx="1.6"/><rect x="16.5" y="14" width="4" height="6" rx="1.6"/>' + d(12, 4, 2),
    scenes: '<rect x="3.5" y="9.5" width="17" height="10.5" rx="2"/><path d="M3.5 9.5 19 5.3l-.9-2.6L3 7z"/><path d="M8 7.9 9.6 4.6M13 6.6l1.6-3.3"/>' + d(12, 14.8, 3.2),
    chat: '<path d="M4 6.5a2.5 2.5 0 0 1 2.5-2.5h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z"/>' + d(8.5, 10, 1.8) + d(12, 10, 1.8) + d(15.5, 10, 1.8),
    phrases: '<path d="M4 8h3.2a1.8 1.8 0 1 1 3.6 0H14v3.2a1.8 1.8 0 1 0 0 3.6V18H4z"/><path d="M14 11.2h1.5V8h4.5v10h-6"/>' + d(17.7, 13, 2.4),
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.8"/>' + d(12, 12, 3.2),
    cando: '<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.3c1.5 1.4 3.4 2.2 5.5 2.2s4-.8 5.5-2.2v-4.3M21.5 9.5v5"/>' + d(12, 9.5, 2.4),
    library: '<path d="M4 20V5h4v15M8 20V7h4v13"/><path d="m13 7.6 3.8-1.1 3.7 12.8-3.8 1.1z"/><path d="M3 20h18"/>' + d(6, 9, 1.8),
    test: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5 13.2 13.2 8.5 15.5l2.3-4.7z"/>' + d(12, 12, 1.8),
    teacher: '<rect x="3.5" y="4" width="17" height="11.5" rx="2"/><path d="M8 20l2.5-4.5M16 20l-2.5-4.5M7 8.5h6M7 11.5h4"/>' + d(16.5, 10, 2.4),
    write: '<path d="M15.5 4.5 19.5 8.5 9 19H5v-4z"/><path d="M13.5 6.5l4 4"/><path d="M13 20h7"/>' + d(7, 17, 1.6),
    words: '<path d="M3.5 18 8 6l4.5 12M5.2 14h5.6"/><path d="M19.5 11.5v6.5M19.5 13.6a2.8 2.8 0 1 0 0 2.8"/>' + d(17, 6, 2.4),
    search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>' + d(10.5, 10.5, 3),
    detective: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/><path d="M8 11.5a2.5 2.5 0 0 1 5 0M9 9.5a1.5 1.5 0 0 1 3 0"/>' + d(10.5, 13.6, 1.4),
    talk: '<path d="M6 20v-3.5A6.5 6.5 0 1 1 15.5 11l1 2.5-1.6.5v2.5a1.5 1.5 0 0 1-1.5 1.5H12V20"/><path d="M18.6 6.5a5 5 0 0 1 0 6M21 4.5a8 8 0 0 1 0 10"/>' + d(9.5, 10, 2.2),
    mic: '<rect x="8.5" y="3.5" width="7" height="11" rx="3.5"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>' + d(12, 9, 2),
    music: '<path d="M9 17.5V5.5l10-2v12"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>' + d(14, 7.5, 2.2),
    tales: '<path d="M4 8.5c2.7-.9 5.3-.5 8 1.3 2.7-1.8 5.3-2.2 8-1.3V20c-2.7-.9-5.3-.5-8 1.3-2.7-1.8-5.3-2.2-8-1.3z"/><path d="M12 9.8v11.5"/><path d="M12 2.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="currentColor" stroke="none"/>',
    page: '<path d="M6 3.5h8l4.5 4.5v12.5H6z"/><path d="M14 3.5V8h4.5M9 12.5h6M9 15.5h4"/>' + d(16, 17, 1.8),
    parent: '<circle cx="9" cy="6.5" r="2.8"/><path d="M3.5 20c.6-4 2.6-7 5.5-7 1.6 0 3 .9 3.9 2.4"/><circle cx="17" cy="11" r="2.2"/><path d="M13.5 20c.4-2.6 1.8-4.5 3.5-4.5s3.1 1.9 3.5 4.5"/>' + d(13, 4, 2),
    park: '<path d="M12 3.5 6.5 11h2.8L5.5 16.5h13L14.7 11h2.8z"/><path d="M12 16.5V21"/>' + d(12, 8.2, 1.8) + d(9.2, 13.6, 1.6) + d(14.8, 13.6, 1.6),
    wardrobe: '<path d="M12 7.5a2 2 0 1 1 2-2c0 1.2-.9 1.6-2 2.5L3.5 14.5a1.2 1.2 0 0 0 .8 2.1h15.4a1.2 1.2 0 0 0 .8-2.1L12 8"/>' + d(12, 19.6, 2.2),
    masks: '<path d="M3.5 4.5c3 1 6 1 9 0v6.5a4.5 4.5 0 0 1-9 0z"/><path d="M12.5 9c2.8.9 5.2.9 8 0v6.3a4 4 0 0 1-8 0"/><path d="M6 9h.5M10 9h.5M6.3 12.5c.9.8 2.5.8 3.4 0M15 12.5h.5M18 12.5h.5M15.4 16.5c.9-.7 2.3-.7 3.2 0"/>' ,
    mybooks: '<path d="M5 4.5h11a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/><path d="M12 6.5v5M9.8 9.5 12 11.7l2.2-2.2"/>',
    dictionary: '<path d="M4 20h4v-4h4v-4h4V8h4"/><path d="M4 20v-1M20 8V4"/>' + d(20, 4, 2.6),
    new: '<path d="M12 2.8 21.2 12 12 21.2 2.8 12z"/><path d="M9 14V10l3 4v-4M15 10h-1.5v4H15M13.5 12H15"/>',
    /* actions */
    speaker: '<path d="M4 9.6h3L11.5 6v12L7 14.4H4z"/><path d="M15 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.6a7.6 7.6 0 0 1 0 10.8"/>' + d(20.6, 4.2, 2.4),
    speaker1: '<path d="M5 9.6h3L12.5 6v12L8 14.4H5z"/><path d="M16 9.2a4 4 0 0 1 0 5.6"/>' + d(19.5, 5, 2.2),
    mute: '<path d="M4 9.6h3L11.5 6v12L7 14.4H4z"/><path d="m15 9.5 5 5M20 9.5l-5 5"/>',
    slow: '<path d="M12 12a1.5 1.5 0 1 1 1.5 1.5A3 3 0 0 1 10.5 10.5 4.5 4.5 0 0 1 15 6a6 6 0 0 1 6 6"/><path d="M3 18.5h18M21 12v6.5"/>' + d(5, 14, 2.4),
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.3 15.8 12 10 15.7z"/>',
    stop: '<circle cx="12" cy="12" r="9"/><rect x="9" y="9" width="6" height="6" rx="1.2"/>',
    next: '<path d="M5 6.5 11 12l-6 5.5M12 6.5l6 5.5-6 5.5"/>' + d(20, 12, 2),
    close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    edit: '<path d="M15.5 4.5 19.5 8.5 9 19H5v-4z"/><path d="M13.5 6.5l4 4"/>' + d(7, 17, 1.6),
    sync: '<path d="M6.5 18.5h10a4 4 0 0 0 .6-8A5.5 5.5 0 0 0 6.4 9.2 4.7 4.7 0 0 0 6.5 18.5z"/><path d="M9.5 13.5a2.6 2.6 0 0 1 4.6-1.2M14.5 14.5a2.6 2.6 0 0 1-4.6 1.2"/><path d="M14.4 10.6v1.9h-1.9M9.6 17.4v-1.9h1.9"/>',
    cloud: '<path d="M6.5 18.5h10a4 4 0 0 0 .6-8A5.5 5.5 0 0 0 6.4 9.2 4.7 4.7 0 0 0 6.5 18.5z"/>' + d(12, 14, 2.6),
    transfer: '<path d="M3.5 8 12 4l8.5 4v9L12 21l-8.5-4z"/><path d="M3.5 8 12 12l8.5-4M12 12v9"/>' + d(12, 8, 2),
    trash: '<path d="M4.5 6.5h15M9.5 6.5V4.5h5v2M6.5 6.5 7.5 20h9l1-13.5"/><path d="M10.2 10.5v6M13.8 10.5v6"/>',
    add: '<path d="M12 7v10M7 12h10"/><path d="M12 2.8 21.2 12 12 21.2 2.8 12z"/>',
    attach: '<path d="M19 11.5 12 18.5a4.6 4.6 0 0 1-6.5-6.5l7.4-7.4a3 3 0 0 1 4.3 4.3l-7.3 7.3a1.5 1.5 0 0 1-2.1-2.1L14.3 7.6"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3.2"/>' + d(12, 12, 1.8),
    eyeoff: '<path d="M2.5 12S6 5.5 12 5.5c2 0 3.6.7 5 1.7M21.5 12S18 18.5 12 18.5c-2 0-3.6-.7-5-1.7"/><path d="M4 20 20 4"/>',
    tap: '<path d="M9.5 13V6a1.8 1.8 0 0 1 3.6 0v5l4.4.9a2 2 0 0 1 1.6 2.3l-.9 4.8H10.5l-3.8-4a1.6 1.6 0 0 1 2.3-2.3z"/><path d="M6 6.5a5 5 0 0 1 3-3.5M16.5 6.5a5 5 0 0 0-3-3.5"/>',
    locate: '<circle cx="12" cy="12" r="7"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4"/>' + d(12, 12, 3),
    allcity: '<circle cx="12" cy="12" r="8.5"/><path d="M7.5 15.5V11l2.5-1.5v6M10 15.5V8h4v7.5M14 15.5v-5l2.5 1.2v3.8"/>',
    back: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4 3.8v3.6h3.6"/>' + d(12, 12, 2.6),
    dice: '<path d="M12 2.8 21.2 12 12 21.2 2.8 12z"/>' + d(12, 8, 1.8) + d(8, 12, 1.8) + d(16, 12, 1.8) + d(12, 16, 1.8),
    moon: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>' + d(17, 6, 2.4),
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>' + d(12, 12, 2.4),
    bolt: '<path d="M13.5 2.5 5 13.5h6l-1 8 8.5-11h-6z"/>',
    saved: '<path d="M6.5 18.5h10a4 4 0 0 0 .6-8A5.5 5.5 0 0 0 6.4 9.2 4.7 4.7 0 0 0 6.5 18.5z"/><path d="m9.5 13.8 1.8 1.8 3.4-3.6"/>',
    signal: '<path d="M5 19v-3M9.5 19v-6M14 19v-9M18.5 19V6"/>' + d(18.5, 3.5, 2.2),
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>' + d(12, 15.5, 2.6),
    unlock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 7.6-1.8"/>' + d(12, 15.5, 2.6),
    /* states */
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    ok: '<path d="M12 2.8 21.2 12 12 21.2 2.8 12z"/><path d="m8.3 12.2 2.5 2.5 4.9-5"/>',
    wrong: '<path d="M12 2.8 21.2 12 12 21.2 2.8 12z"/><path d="m9.3 9.3 5.4 5.4M14.7 9.3l-5.4 5.4"/>',
    todo: '<circle cx="12" cy="12" r="7.5"/>',
    live: d(12, 12, 6) + '<circle cx="12" cy="12" r="8" opacity=".5"/>',
    wait: '<path d="M6.5 3.5h11M6.5 20.5h11M7.5 3.5c0 4 4.5 5.5 4.5 8.5S7.5 16.5 7.5 20.5M16.5 3.5c0 4-4.5 5.5-4.5 8.5s4.5 4.5 4.5 8.5"/>' + d(12, 17.5, 2.4),
    tip: '<path d="M9 17.5h6M10 20.5h4M8.5 14.5a6 6 0 1 1 7 0c-.6.5-1 1.2-1 2v1H9.5v-1c0-.8-.4-1.5-1-2z"/>' + d(12, 9.5, 2.6),
    warn: '<path d="M12 3.5 21.5 20h-19z"/><path d="M12 9.5v4.5"/>' + d(12, 17, 1.6),
    /* rewards */
    coin: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6" stroke-width="1.2" opacity=".55"/>' + d(12, 12, 4.4),
    star: '<path d="M12 3.2l2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9-5.3 2.9 1.1-6-4.4-4.1 6-.8z"/>' + d(12, 12, 2.6),
    fire: '<path d="M12 2.8c1 3.3 5.3 5.2 5.3 10.2a5.3 5.3 0 0 1-10.6 0c0-2.5 1.3-4 2.5-5 0 1.9 1 3 2 3.2-.5-2.8-.3-5.6.8-8.4z"/>' + d(12, 15.6, 2.8),
    trophy: '<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4.5a3 3 0 0 0 3 4M16.5 6h3a3 3 0 0 1-3 4M12 13.5V17M8.5 20.5h7l-1-3.5h-5z"/>' + d(12, 8, 2.6),
    crown: '<path d="M3.5 8 7.5 12 12 5l4.5 7 4-4-1.8 10H5.3z"/><path d="M5.5 20.5h13"/>' + d(12, 14, 2.4) + d(7.6, 15, 1.6) + d(16.4, 15, 1.6),
    medal: '<path d="M8 3.5 10.5 9M16 3.5 13.5 9"/><path d="M12 8.5 18 14.5 12 20.5 6 14.5z"/>' + d(12, 14.5, 3.4),
    rankbook: '<path d="M5 4.5h11a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/><path d="M10 7.5h5"/>',
    sprout: '<path d="M12 20.5v-8"/><path d="M12 12.5C12 8.5 9.5 6 5 6c0 4 2.5 6.5 7 6.5zM12 10.5c0-3.5 2.2-6 6.5-6 0 3.8-2.4 6-6.5 6z"/><path d="M8 20.5h8"/>',
    chest: '<path d="M4 10.5a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4V19H4z"/><path d="M4 11.5h16M10 11.5v3h4v-3"/>' + d(12, 13, 2),
    gem: '<path d="M7 4.5h10l3.5 5L12 20.5 3.5 9.5z"/><path d="M3.5 9.5h17M9.5 4.5 8 9.5l4 11 4-11-1.5-5"/>',
    free: '<path d="M12 2.8 21.2 12 12 21.2 2.8 12z"/><path d="M9.8 9.8v4.4M9.8 9.8h2.2M9.8 12h1.8M14.2 9.8v4.4"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
    formal: '<path d="M7.5 4.5h9V15h-9z"/><path d="M3.5 17.5c3 1.5 14 1.5 17 0M7.5 12.5h9"/>' + d(12, 8.5, 2)
  };
  const GOLD = new Set(["coin", "trophy", "crown", "medal"]), WARM = new Set(["fire"]), CUR = new Set(["check", "close", "todo", "next"]);
  /* emoji → icon. Only interface emoji (navigation, sections, actions, states, rewards). */
  const MAP = {
    "🏠": "home", "🏙": "city", "📘": "lessons", "📅": "day", "🗓": "day", "🔁": "review", "↻": "review", "🧠": "memory", "⚙": "settings",
    "👤": "profile", "❓": "help", "📖": "book", "🗺": "map", "🕘": "history", "📊": "stats", "📈": "progress", "🚪": "exit", "🛍": "shop",
    "🎮": "game", "🎧": "listen", "🎬": "scenes", "🎥": "scenes", "💬": "chat", "🧩": "phrases", "🎯": "target", "🎓": "cando", "📚": "library",
    "🧭": "test", "🧪": "test", "👩‍🏫": "teacher", "✍": "write", "🔤": "words", "🕵": "detective", "🔍": "search", "🔎": "search",
    "🗣": "talk", "🎙": "mic", "🎤": "mic", "🎵": "music", "🎶": "music", "♪": "music", "♫": "music", "🧚": "tales", "📄": "page",
    "👪": "parent", "🎄": "park", "👕": "wardrobe", "🎭": "masks", "📥": "mybooks", "🪜": "dictionary", "🆕": "new",
    "🔊": "speaker", "🔈": "speaker1", "🔇": "mute", "🐢": "slow", "▶": "play", "⏹": "stop", "⏭": "next", "✕": "close", "✏": "edit",
    "🔄": "sync", "☁": "cloud", "📦": "transfer", "🗑": "trash", "➕": "add", "📎": "attach", "👁": "eye", "👀": "eye", "🙈": "eyeoff",
    "👆": "tap", "⌖": "locate", "◎": "allcity", "↺": "back", "🎲": "dice", "🌙": "moon", "☀": "sun", "⚡": "bolt", "💾": "saved", "📶": "signal",
    "🔒": "lock", "🔓": "unlock", "✓": "check", "✅": "ok", "❌": "wrong", "○": "todo", "●": "live", "⏳": "wait", "💡": "tip", "⚠": "warn",
    "🪙": "coin", "★": "star", "⭐": "star", "🌟": "star", "🔥": "fire", "🏆": "trophy", "👑": "crown", "🏅": "medal", "📗": "rankbook",
    "🌱": "sprout", "🎁": "chest", "💎": "gem", "🆓": "free", "✨": "spark", "🎩": "formal"
  };
  const DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<linearGradient id="lxg" gradientUnits="userSpaceOnUse" x1="3" y1="3" x2="21" y2="21"><stop offset="0" stop-color="#a78bfa"/><stop offset=".55" stop-color="#7dd3fc"/><stop offset="1" stop-color="#5eead4"/></linearGradient>' +
    '<linearGradient id="lxy" gradientUnits="userSpaceOnUse" x1="3" y1="3" x2="21" y2="21"><stop offset="0" stop-color="#fde68a"/><stop offset=".55" stop-color="#fbbf24"/><stop offset="1" stop-color="#f59e0b"/></linearGradient>' +
    '<linearGradient id="lxf" gradientUnits="userSpaceOnUse" x1="12" y1="3" x2="12" y2="21"><stop offset="0" stop-color="#fde68a"/><stop offset=".5" stop-color="#fb923c"/><stop offset="1" stop-color="#f472b6"/></linearGradient></defs></svg>';
  /* one flat colour per icon (Lana 12-17: bright, no gradients); white ones inherit */
  const P = "#ff4fb8", V = "#a66bff", Y = "#ffd60a", M = "#14f0c0", S = "#25c4ff", O = "#ff8a1a";
  const COL = { city: V, game: V, book: S, library: S, tales: P, scenes: P, listen: P, chat: M, phrases: M, talk: M, mic: M, words: Y, write: Y, memory: P, target: Y, cando: V, test: V, teacher: Y, detective: S, music: P, park: M, wardrobe: P, masks: V, shop: Y, mybooks: S, dictionary: S, formal: V, "new": P,
    trash: P, dice: V, moon: V, sun: Y, bolt: Y, check: M, ok: M, wrong: P, live: M, wait: Y, tip: Y, warn: Y, unlock: M,
    coin: Y, star: Y, fire: O, trophy: Y, crown: Y, medal: Y, rankbook: S, sprout: M, chest: V, gem: V, free: M, spark: P };
  A.ICON_COL = COL;
  /* Лі stickers (stickers/li-*.webp) replace emotion emoji */
  const STK = { laugh: "😂😄😆😅🥲🙃😁🤣", party: "🎉🙌🥳", wave: "👋", strong: "💪", thumbs: "👍😉🤝🤙", hug: "🙂😊😌🤗🫶", shrug: "🤷🙁😐", think: "🤔🤓", detective: "🧐🕵", sleep: "😴🥱", cry: "😢😟😣🤕🤒🤢🤮🥵🥶😵😭", wow: "😲🤩🤯😳😮", love: "😍🥰", oops: "😬🤦🤫🙈", cool: "😎", fire: "😤", read: "🤓📖", listen: "🎧" };
  for (const [k, list] of Object.entries(STK)) for (const e of Array.from(list)) if (!MAP[e]) MAP[e] = "li-" + k;
  /* in buttons and menus a tiny sticker reads badly: use a line icon there */
  const FB = { "li-shrug": "idk", "li-thumbs": "ok", "li-party": "spark", "li-wave": "hand", "li-think": "tip", "li-read": "book", "li-listen": "listen", "li-detective": "detective", "li-fire": "fire", "li-love": "heart", "li-strong": "bolt", "li-sleep": "zzz", "li-cool": "check" };
  /* part 2 (icons-more.js): scenes + word pictures */
  const CK = { P, V, Y, M, S, O };
  (window.LX_MORE || []).forEach(([e, n, c, svg]) => { if (!ICO[n]) ICO[n] = svg; if (!MAP[e]) MAP[e] = n; if (CK[c] && !COL[n]) COL[n] = CK[c]; });
  const ic = (n, cls) => ICO[n] ? `<svg class="lx${cls ? " " + cls : ""}" data-i="${n}"${COL[n] ? ` style="color:${COL[n]}"` : ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[n]}</svg>` : "";
  A.ICO = ICO; A.ICON_MAP = MAP; A.ic = ic;

  /* swap emoji in text nodes */
  const keys = Object.keys(MAP).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const RX = new RegExp("(" + keys.join("|") + ")\uFE0F?", "g");
  const TEST = new RegExp(keys.join("|"));
  const SKIP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "OPTION", "CANVAS", "CODE", "PRE", "TITLE"]);
  const bad = el => { for (let e = el; e && e !== document.body; e = e.parentElement) { if (SKIP.has(e.tagName) || e.namespaceURI === "http://www.w3.org/2000/svg" || e.isContentEditable || (e.dataset && "rawEmoji" in e.dataset)) return true; } return false; };
  const swap = node => {
    const t = node.nodeValue; if (!t || !TEST.test(t)) return;
    const p = node.parentElement; if (!p || bad(p)) return;
    const f = document.createDocumentFragment(); let last = 0; RX.lastIndex = 0; let m;
    while ((m = RX.exec(t))) {
      if (m.index > last) f.appendChild(document.createTextNode(t.slice(last, m.index)));
      const s = document.createElement("span"); s.className = "lxw"; s.setAttribute("role", "img"); s.setAttribute("aria-label", m[1]);
      let nm = MAP[m[1]]; if (nm.startsWith("li-") && FB[nm] && p.closest("button,a,nav,label,[role=button],.chip,.pill,.tab")) nm = FB[nm]; if (nm.startsWith("li-")) { s.className = "lxw lxs"; s.innerHTML = `<img src="stickers/${nm}.webp" alt="" loading="lazy" decoding="async">`; } else s.innerHTML = ic(nm); f.appendChild(s); last = m.index + m[0].length;
    }
    if (last < t.length) f.appendChild(document.createTextNode(t.slice(last)));
    node.parentNode.replaceChild(f, node);
  };
  const scan = root => {
    if (!root) return;
    if (root.nodeType === 3) return swap(root);
    if (root.nodeType !== 1 || bad(root)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
    while (w.nextNode()) if (TEST.test(w.currentNode.nodeValue)) list.push(w.currentNode);
    list.forEach(swap);
  };
  let q = new Set(), raf = 0;
  /* contrast fit (Lana 12-19): look at what is behind each icon; keep its own colour if it reads well,
     else plain white, else deep navy (bright yellow/white tiles). Flat colours only. */
  const rgb = c => { const m = /rgba?\(([^)]+)\)/.exec(c || ""); if (!m) return null; const v = m[1].split(/[\s,\/]+/).filter(Boolean).map(Number); return [v[0], v[1], v[2], v[3] == null ? 1 : v[3]]; };
  const lum = a => { const f = x => (x /= 255) <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; return .2126 * f(a[0]) + .7152 * f(a[1]) + .0722 * f(a[2]); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const behind = el => { const st = []; for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const cs = getComputedStyle(e); const bi = cs.backgroundImage; if (bi && bi !== "none" && bi.indexOf("gradient") >= 0) { const m = /rgba?\([^)]+\)/.exec(bi); const c = m && rgb(m[0]); if (c && c[3] > .5) { st.push([c[0], c[1], c[2], 1]); break; } } const c = rgb(cs.backgroundColor); if (c && c[3] > 0) { st.push(c); if (c[3] >= .95) break; } } let acc = [14, 12, 29]; for (let i = st.length - 1; i >= 0; i--) { const c = st[i]; acc = [0, 1, 2].map(k => acc[k] * (1 - c[3]) + c[k] * c[3]); } return acc; };
  const WHITE = [255, 255, 255], NAVY = [26, 20, 51];
  const fit = svg => { try {
    if (!svg.isConnected || !svg.getClientRects().length) return;
    if (svg.dataset.c0 == null) svg.dataset.c0 = svg.style.color || "";
    svg.style.color = svg.dataset.c0;
    const own = rgb(getComputedStyle(svg).color); if (!own) return;
    const bg = behind(svg.parentElement);
    let pick = "";
    if (ratio(own, bg) < 2.6) pick = ratio(WHITE, bg) >= 2.6 ? "#ffffff" : "#1a1433";
    if (pick) svg.style.color = pick;
  } catch (e) {} };
  const fitIn = root => { if (!root || root.nodeType !== 1) return; if (root.matches && root.matches("svg.lx")) fit(root); root.querySelectorAll && root.querySelectorAll("svg.lx").forEach(fit); };
  A.ICON_FIT = () => fitIn(document.body);
  let fitT = 0; const fitLater = () => { clearTimeout(fitT); fitT = setTimeout(() => fitIn(document.body), 80); };
  document.addEventListener("click", fitLater, true); window.addEventListener("hashchange", () => setTimeout(fitLater, 300));
  const flush = () => { raf = 0; const s = q; q = new Set(); s.forEach(n => n.isConnected && scan(n)); s.forEach(n => n.isConnected && fitIn(n.nodeType === 1 ? n : n.parentElement)); };
  const mo = new MutationObserver(ms => {
    for (const m of ms) { if (m.type === "characterData") q.add(m.target); else m.addedNodes.forEach(n => q.add(n)); }
    if (!raf) raf = requestAnimationFrame(flush);
  });
  const css = document.createElement("style");
  css.textContent = `/* reset: host pages style "parent span" (e.g. .wd-bal span pills); our wrapper must stay a plain icon */
.lxw{display:inline-block!important;width:1.15em!important;height:1.15em!important;min-width:0!important;vertical-align:-.2em;line-height:0!important;padding:0!important;margin:0!important;background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;position:static!important;transform:none!important;flex:none!important;color:inherit!important}
.lxw>svg,svg.lx{width:100%;height:100%;display:block;overflow:visible}
.lxw.lxs{width:1.5em!important;height:1.5em!important;vertical-align:-.4em}.lxs>img{width:100%;height:100%;display:block;object-fit:contain}`;
  const start = () => {
    document.head.appendChild(css);
        scan(document.body);
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
})();
