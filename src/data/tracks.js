// The catalogue. One entry per song; everything the player, the Buy button,
// the lyrics view and analytics need hangs off the track `id`.
//
// To add full-length audio later, set `src` to the full file and `previewLength` to null.
// Buying: a song with `buy.albumTrack` opens the album sheet with that track marked;
// a song with its own `buy.url` goes straight to that product instead.
// To add lyrics, fill `lyrics.lines` with { t: seconds, text } and set `lyrics.synced: true`.

export const ARTIST = 'Mike Astyn';

// The album, sold as a download on Gumroad. Track list as Apple Music lists it.
export const album = {
  id: 'album:i-know-who-i-am', // analytics key for purchases made from the album itself
  title: 'I Know Who I Am',
  artist: 'Mike Astyn',
  year: 2026,
  art: '/art/i-know-who-i-am.webp',
  artLarge: '/art/i-know-who-i-am-lg.webp',
  price: '$10',
  priceValue: 10,
  currency: 'USD',
  format: 'WAV download',
  buyUrl: 'https://mikeastyn.gumroad.com/l/yzmclb?layout=profile',
  // The Gumroad buttons stay locked, with a countdown, until this moment. No time zone on
  // purpose: each visitor unlocks at their own local midnight, matching the 01.01.27 countdown.
  unlockAt: '2027-01-01T00:00:00',
  apple: 'https://music.apple.com/us/album/i-know-who-i-am/6849417918',
  // iTunes pre-order, as Apple lists it. On release day the site relabels these links itself.
  preorder: { price: '$10.99', url: 'https://music.apple.com/us/album/i-know-who-i-am/6849417918' },
  streamingDate: '2027-01-19',
  streamingLabel: '01.19.27',
  description:
    'I Know Who I Am is a powerful journey of faith, identity, healing, and personal transformation. Blending contemporary gospel, soul, and urban influences, this album encourages listeners to embrace who God created them to be, overcome life’s challenges, and walk confidently in their purpose. It’s more than music—it’s a declaration of identity, freedom, and faith.',
  tracks: [
    { n: 1, title: 'Intro', feat: 'Kendall McDowell' },
    { n: 2, title: 'Yes' },
    { n: 3, title: 'Not Going Back' },
    { n: 4, title: 'Not Going Back (Reprise)' },
    { n: 5, title: 'Til I Die' },
    { n: 6, title: 'Made It', feat: 'Laura Wilson' },
    { n: 7, title: 'Made A Way (Chant)' },
    { n: 8, title: 'Brokenness', feat: 'Jelina Sheppard' },
    { n: 9, title: 'Heart Moment' },
    { n: 10, title: 'Thank You Lord', feat: 'Whitney Baize Halsey' },
    { n: 11, title: 'Thank You Lord (Reprise)', feat: 'Whitney Baize Halsey, Alston Milton & Owen Forbes' },
    { n: 12, title: 'Thank You Praise', feat: 'Korey Mickie' },
    { n: 13, title: 'Get Back Up', feat: 'Korey Mickie' },
  ],
};

export const tracks = [
  {
    id: 'not-going-back-live',
    title: 'Not Going Back (Live)',
    artist: 'Mike Astyn',
    credit: 'Single',
    year: 2025,
    art: '/art/not-going-back.webp',
    src: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7d/e9/fb/7de9fbce-a565-13b8-72bf-fc41066cad10/mzaf_15545560386970381447.plus.aac.p.m4a',
    previewLength: 30,
    fullLength: 275,
    apple: 'https://music.apple.com/us/album/not-going-back-live-single/1789263157',
    buy: { available: true, albumTrack: 3 }, // the studio version is track 03 on the album
    lyrics: null,
  },
  {
    id: 'silent-night',
    title: 'Silent Night',
    artist: 'Howard B Thy Name 7',
    feat: 'feat. Mike Astyn',
    credit: 'Feature',
    year: 2024,
    art: '/art/silent-night.webp',
    src: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ac/32/88/ac32881b-9810-2fd5-4a31-83bf4cd12c85/mzaf_13214080953459742875.plus.aac.p.m4a',
    previewLength: 30,
    fullLength: 207,
    apple: 'https://music.apple.com/us/album/silent-night-feat-mike-astyn-single/1787943462',
    buy: { available: false },
    // Traditional words (Joseph Mohr, English by J. F. Young, 1859; public domain).
    // Not timed to this recording, so the view paces them evenly.
    lyrics: {
      synced: false,
      note: 'Traditional words. This recording’s arrangement may differ.',
      lines: [
        { text: 'Silent night, holy night' },
        { text: 'All is calm, all is bright' },
        { text: 'Round yon Virgin Mother and Child' },
        { text: 'Holy Infant so tender and mild' },
        { text: 'Sleep in heavenly peace' },
        { text: 'Sleep in heavenly peace' },
      ],
    },
  },
  {
    id: 'here-i-am',
    title: 'Here I Am',
    artist: 'Marcus Williams',
    feat: 'feat. Mike Astyn',
    credit: 'Feature',
    year: 2020,
    art: '/art/here-i-am.webp',
    src: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/8d/f4/cc/8df4cc98-b98b-eebb-3de8-a645240ce1c1/mzaf_14098601084307489031.plus.aac.p.m4a',
    previewLength: 30,
    fullLength: 301,
    apple: 'https://music.apple.com/us/album/here-i-am-feat-mike-astyn/1519578905?i=1519579082',
    buy: { available: false },
    lyrics: null,
  },
  {
    id: 'til-i-die',
    title: 'Til I Die',
    artist: 'Mike Astyn',
    credit: 'Single',
    year: 2019,
    art: '/art/til-i-die.webp',
    src: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/e7/37/c4/e737c49b-dd59-2027-7586-14b6acb508b6/mzaf_9744322334625526488.plus.aac.p.m4a',
    previewLength: 30,
    fullLength: 298,
    apple: 'https://music.apple.com/us/album/til-i-die-single/1451817223',
    buy: { available: true, albumTrack: 5 },
    lyrics: null,
  },
];

export const trackById = (id) => tracks.find((t) => t.id === id) || null;

export const byline = (t) => (t.feat ? `${t.artist} ${t.feat}` : t.artist);

export const fmtTime = (s) => {
  const v = Math.max(0, Math.floor(s || 0));
  return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`;
};
