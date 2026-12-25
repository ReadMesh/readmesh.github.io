// Content for the static, crawlable pages. Edit here, then run `npm run seo` (it also runs before every build).
// Only describe features that exist. Anything not built yet goes in `upcoming` on the features page.

export const SITE = {
  url: 'https://readmesh.github.io',
  name: 'ReadMesh',
  product: 'ReadMesh Collaborator',
  category: 'Collaborative Reading & Listening Platform',
  tagline: 'Read together. Listen together. Learn together.',
  repo: 'https://github.com/ReadMesh/readmesh.github.io',
  issues: 'https://github.com/ReadMesh/readmesh.github.io/issues',
}

export const NAV = [
  ['/', 'Open the app'], ['/use-cases/', 'Use cases'], ['/demo/', 'Demo'], ['/features/', 'Features'], ['/how-it-works/', 'How it works'], ['/privacy/', 'Privacy'], ['/about/', 'About'], ['/faq/', 'FAQ'],
]

const CTA = 'Start a Reading Room'

export const PAGES = [
  {
    slug: 'features', group: 'site', title: 'ReadMesh Features: What Works Now and What Is Coming',
    desc: 'Everything ReadMesh can do today for PDFs, EPUBs and audiobooks, and what is still planned. Shared rooms, annotations, synchronized listening and an optional AI Assistant.',
    h1: 'ReadMesh features', lead: 'What you can use today, and what is still on the way.', image: 'home',
    imageAlt: 'The ReadMesh home page with a shared sample page and two readers',
    body: `<h2>Available now</h2>
<ul class="check">
<li><b>PDF reading:</b> zoom 50% to 400%, pinch, fit width or whole page, swipe or tap to turn pages, reading mode. <a href="/pdf-reader/">PDF reader</a></li>
<li><b>EPUB reading:</b> adjustable text size from 80% to 210%, chapter-aware positions. <a href="/epub-reader/">EPUB reader</a></li>
<li><b>Audiobook playback:</b> MP3, M4A, M4B, AAC, OGG, Opus, WAV and FLAC (as far as your browser supports them), skip 15 seconds, speed 0.75x to 2x, progress remembered on your device. <a href="/audiobook-player/">Audiobook player</a></li>
<li><b>Shared reading rooms:</b> open a room, send an invite link, read together. <a href="/collaborative-reading/">Collaborative reading</a></li>
<li><b>Synchronized listening:</b> the host presents and followers stay in step, including play and pause. <a href="/synchronized-listening/">Synchronized listening</a></li>
<li><b>Annotations:</b> bookmarks, highlights (PDF and EPUB), and remarks with replies, shared or private, plus a review list. <a href="/annotations/">Annotations</a></li>
<li><b>AI Assistant (optional):</b> summaries and explanations of the PDF or EPUB page you are on, using your own provider. <a href="/ai-reading-assistant/">AI reading</a></li>
<li><b>Voice and video call</b> in the room, through Jitsi.</li>
<li><b>Protected rooms:</b> a host switch that puts each reader's name over the page, hides the page when a window loses focus, and blocks copy, print and save. It discourages copying and cannot stop screenshots or a phone camera. <a href="/privacy/">Details</a></li>
<li><b>Controlled invites:</b> every invite link is a one-time secret. By default it works for one person and expires after 24 hours, and the host can change both, or cancel open links.</li>
<li><b>Verified hosts:</b> invite links carry the host's key so guests join the real host.</li>
</ul>
<h2>Not available yet</h2>
<p>These are planned and <b>do not exist today</b>. They are listed so nobody has to guess.</p>
<ul class="soon">
<li>AI features for audiobooks (they need a transcript, which ReadMesh does not create yet).</li>
<li>Chapter lists and chapter jumps for M4B audiobooks.</li>
<li>Streaming audio while it transfers. Today the whole file arrives before playback, up to 100 MB.</li>
<li>Sleep timer.</li>
<li>Highlighting text in a transcript.</li>
</ul>
<p>Want something prioritised? <a href="/contact/">Tell us</a>.</p>`,
  },
  {
    slug: 'pdf-reader', group: 'guide', title: 'Collaborative PDF Reader: Read PDFs Together Online',
    desc: 'Read a PDF with friends, classmates or colleagues on the same page at the same moment. Zoom, pinch, highlight and reply in the margin. Free, no sign-up, no upload to a server.',
    h1: 'Read a PDF together online', lead: 'Share one link and everyone is on the same page of the same PDF.', image: 'pdf-room',
    imageAlt: 'A PDF open in a ReadMesh room with a shared highlight and a remark in the side panel',
    body: `<h2>A shared PDF reader without the upload</h2>
<p>Most shared readers ask you to upload the file to their servers first. With ReadMesh the PDF goes from the host's browser to each reader's browser over an encrypted peer-to-peer connection. No ReadMesh server receives it.</p>
<h2>Made for reading on any screen</h2>
<p>Zoom from 50% to 400%, pinch on a phone or tablet, fit the page width or the whole page, and turn pages by swiping or tapping the edge, even while zoomed in. Reading mode hides the controls so the page gets the whole screen.</p>
<h2>Read together, your way</h2>
<ul><li><b>Own pace:</b> everyone reads freely and you can see where each reader is on the reading rail.</li><li><b>Follow:</b> stay on the page another reader is presenting.</li><li><b>Present:</b> move the whole room to the page you are discussing.</li></ul>
<h2>Highlight and reply</h2>
<p>Select text to highlight it in your own colour, or write a remark on the page. Shared marks appear for everyone as soon as they are made. See <a href="/annotations/">annotations</a>.</p>
<h2>Good to know</h2>
<p>PDFs up to 100 MB. The host keeps the tab open while others read. Read <a href="/how-it-works/">how it works</a> for the details.</p>`,
    related: ['epub-reader', 'collaborative-reading', 'annotations'],
  },
  {
    slug: 'epub-reader', group: 'guide', title: 'Read EPUB Books Together Online | ReadMesh EPUB Reader',
    desc: 'Read an EPUB book together in your browser. Everyone sees the same chapter, can resize the text to suit them, and shares highlights and margin remarks. Free and private.',
    h1: 'Read EPUB books together', lead: 'Open an EPUB, share a link, and read the same chapter side by side.', image: 'epub-room',
    imageAlt: 'An EPUB book open in a ReadMesh room with the Marks panel beside it',
    body: `<h2>Your own text size, the same book</h2>
<p>EPUB text reflows, so each reader sets the size that suits them, from 80% to 210%, without moving anyone else. Your choice is remembered on your device.</p>
<h2>Chapter-aware positions</h2>
<p>ReadMesh shows each reader's chapter and progress. Present to bring the room to the passage you are talking about, or follow someone else.</p>
<h2>Highlights and remarks</h2>
<p>Select a sentence to highlight it in your colour and add a remark the whole group can answer. A review list gathers every note in book order. See <a href="/annotations/">annotations</a>.</p>
<h2>Comfortable anywhere</h2>
<p>Tap the page edges to turn pages on a phone or tablet, tap the middle to hide the controls, and pick a light, dark or sepia theme.</p>
<h2>Please share only what you may</h2>
<p>The host's browser sends the file to the readers, so use books you have the right to share with your group: public-domain titles, your own writing, or material you have permission to circulate.</p>`,
    related: ['pdf-reader', 'book-clubs', 'annotations'],
  },
  {
    slug: 'audiobook-player', group: 'guide', title: 'Audiobook Player with Shared Listening | ReadMesh',
    desc: 'Play an audiobook in your browser with speed control, bookmarks and remembered progress, then listen together with friends in step with a presenter. MP3, M4A, M4B and more.',
    h1: 'Audiobook player for listening together', lead: 'Open an audio file, set your speed, and listen alone or in step with your group.', image: 'audiobook-room',
    imageAlt: 'The ReadMesh audiobook player with a seek bar, play button and playback speed choices',
    body: `<h2>What the player does</h2>
<ul><li>Play and pause, skip back or forward 15 seconds, and seek anywhere on the timeline.</li><li>Playback speed from 0.75x to 2x, remembered on your device.</li><li>Progress tracking: ReadMesh remembers where you stopped and resumes there next time.</li><li>Bookmarks and remarks pinned to a moment, shown as dots on the timeline.</li><li>Lock-screen and headset controls on phones, where the browser supports them.</li></ul>
<h2>Supported files</h2>
<p>MP3, M4A, M4B, AAC, OGG, Opus, WAV and FLAC, as far as your browser can play them. Files up to 100 MB. For longer audiobooks, split the file into parts.</p>
<h2>Listen together</h2>
<p>The host presses Present, readers press Follow, and everyone's playback stays within a few seconds of the presenter, including play and pause. See <a href="/synchronized-listening/">synchronized listening</a>.</p>
<h2>Honest limits</h2>
<ul><li>The whole file travels to each listener before it plays. There is no streaming yet.</li><li>No chapter list yet, and the AI Assistant needs text, so it is not available for audio. See <a href="/features/">what is coming</a>.</li></ul>`,
    related: ['synchronized-listening', 'annotations', 'features'],
  },
  {
    slug: 'collaborative-reading', group: 'guide', title: 'Collaborative Reading Rooms: Read Together in Real Time',
    desc: 'Open a private reading room for a PDF, EPUB or audiobook, share the link and read together in real time. See where everyone is and bring the room to the same place.',
    h1: 'Collaborative reading rooms', lead: 'A room is a document, a link and the people you invited.', image: 'pdf-room',
    imageAlt: 'Two readers in one ReadMesh room, with their positions shown above the document',
    body: `<h2>Start a Reading Room</h2>
<p>Choose a file, enter your name and start. Your browser becomes the room. Send the invite link to the people you want to read with.</p>
<h2>See where everyone is</h2>
<p>For PDFs, a reading rail shows each reader's page. For books and audio, each reader shows their chapter or time. You always know who is ahead.</p>
<h2>Three ways to read</h2>
<ul><li><b>Own pace</b> for independent reading.</li><li><b>Follow</b> to stay with the presenter.</li><li><b>Present</b> to lead the room.</li></ul>
<h2>Talk it through</h2>
<p>Use <a href="/annotations/">annotations</a> in the margin, or open the in-room voice and video call (Jitsi) to discuss out loud.</p>
<h2>You own the room</h2>
<p>The invite link carries the host's cryptographic key, so guests can tell they are joining the real host. It also holds a one-time ticket: the host's browser lets in only people with a valid ticket, so a link that is forwarded after it has been used or has expired does not work. The room lives in the host's browser. When the host closes the tab the room ends, and the host can reopen it later.</p>`,
    related: ['synchronized-listening', 'book-clubs', 'study-groups'],
  },
  {
    slug: 'synchronized-listening', group: 'guide', title: 'Synchronized Listening: Listen to Audiobooks Together',
    desc: 'Listen to the same audiobook at the same moment. The presenter plays, pauses and seeks, and followers stay in step. Private, peer to peer, no accounts.',
    h1: 'Synchronized listening', lead: 'Press play once and the whole room listens together.', image: 'audiobook-room',
    imageAlt: 'The host presenting an audiobook in a room with one listener following',
    body: `<h2>How it works</h2>
<ol><li>The host opens an audio file and starts a room.</li><li>Listeners join with the invite link and receive the file directly from the host.</li><li>The host presses <b>Present</b>. Listeners press <b>Follow</b>.</li><li>When the presenter plays, pauses or jumps, followers do the same.</li></ol>
<h2>How close is the sync?</h2>
<p>Positions are shared every couple of seconds and followers are pulled back only when they drift more than a few seconds, so everyone stays within a few seconds of the presenter. It is built for discussion, not for frame-accurate playback.</p>
<h2>Browser autoplay rules</h2>
<p>Some browsers block audio that starts without a tap. If that happens, ReadMesh asks listeners to press play once, and they are then in step.</p>
<h2>Leave the group any time</h2>
<p>Choose <b>Own pace</b> and the player is yours again, with your own speed and position.</p>
<p>See the full <a href="/audiobook-player/">audiobook player</a>.</p>`,
    related: ['audiobook-player', 'collaborative-reading', 'book-clubs'],
  },
  {
    slug: 'annotations', group: 'guide', title: 'Shared Annotations: Highlights, Bookmarks and Remarks',
    desc: 'Mark up PDFs, EPUBs and audiobooks together. Bookmarks, highlights and remarks with replies, shared with the room or kept private, and a review list of everything.',
    h1: 'Shared annotations', lead: 'Notes live where the idea is, and everyone can answer them.', image: 'pdf-room',
    imageAlt: 'A highlighted sentence and a remark with the author, shown in the Marks panel',
    body: `<h2>Four kinds of marks</h2>
<ul><li><b>Bookmarks</b> to save a place. Private by default.</li><li><b>Highlights</b> on selected text in PDFs and EPUBs, in each reader's own colour.</li><li><b>Remarks</b> with threaded replies, on a page, chapter or moment of audio.</li><li><b>Summaries</b> of a page, a section or the whole document.</li></ul>
<h2>Shared or private</h2>
<p>Every mark can be shared with the room or kept to yourself. Private marks are never sent to anyone else, and you can flip a mark either way later.</p>
<h2>Review everything</h2>
<p>The Review tab lists every mark in document order, so a group can walk through the remarks it has not discussed yet and tick them off.</p>
<h2>On audiobooks</h2>
<p>Bookmarks and remarks attach to a time. They show as dots on the timeline and jump there when selected. Highlights need text, so they apply to PDFs and EPUBs.</p>`,
    related: ['pdf-reader', 'study-groups', 'ai-reading-assistant'],
  },
  {
    slug: 'ai-reading-assistant', group: 'guide', title: 'AI Reading Assistant for PDFs and EPUBs | ReadMesh',
    desc: 'An optional AI Assistant that summarizes and explains the page you are reading. Off by default, uses your own Anthropic key or a local Ollama model. See exactly what data leaves your device.',
    h1: 'AI reading assistant', lead: 'Ask about the page you are on. Off until you turn it on.', image: 'pdf-room',
    imageAlt: 'The ReadMesh side panel with its Assistant tab next to a PDF page',
    body: `<h2>What it does</h2>
<p>For PDFs and EPUBs, the Assistant can summarize the current page, explain a hard passage and answer a question about it. You can post an answer to the room as a summary or remark.</p>
<h2>What data leaves your device</h2>
<p>This is the only part of ReadMesh that sends reading text to a third party, and only after you set it up and press a button:</p>
<ul><li><b>Anthropic:</b> the text of the current page and your question go straight from your browser to the Anthropic API with the key you provide. ReadMesh has no server in between.</li><li><b>Ollama on your device:</b> the text goes to a model running on your own computer. Nothing leaves your machine.</li><li><b>Ollama at another address (optional key):</b> if you point the Assistant at an Ollama server elsewhere, such as a hosted Ollama or one behind a login, the text goes to that server instead, and you can add an optional API key. The key is kept in your browser, sent only to that address, and is separate from any Anthropic key.</li></ul>
<p>Your key is stored in your browser only. The Assistant reads only the page you are on, not the whole document. If you never open Settings and add a key or model, nothing is sent.</p>
<h2>Limits</h2>
<ul><li>Audiobooks have no text yet, so the Assistant is not available for audio.</li><li>AI answers can be wrong. Check anything important against the source.</li></ul>
<p>More in the <a href="/privacy/">privacy page</a>.</p>`,
    related: ['pdf-reader', 'study-groups', 'annotations'],
  },
  {
    slug: 'book-clubs', group: 'guide', title: 'Online Book Club Software, Free and Private | ReadMesh',
    desc: 'Run an online book club where everyone reads the same chapter at the same moment. Share an EPUB, PDF or audiobook by link and discuss in the margin, with no platform in between.',
    h1: 'Run an online book club', lead: 'Same book, same moment, margin notes everyone sees. No platform, no feed.', image: 'epub-room',
    imageAlt: 'A book open in a ReadMesh room with the discussion panel on the right',
    body: `<h2>Read along with your community</h2>
<p>Pick a book you may share as an EPUB, PDF or audiobook, open a room and send the link. Members join in their browsers and read or listen alongside you. No sign-up for anyone.</p>
<h2>Discuss in the margin</h2>
<p>Highlight a passage and leave a remark. Replies stay attached to the page, so the conversation happens where the idea is, not in a chat you have to scroll back through.</p>
<h2>Keep the club in step</h2>
<p>Use Present to bring everyone to the paragraph you are discussing, or let members read at their own pace and watch the reading rail to see who is where.</p>
<h2>Review before the meeting</h2>
<p>The review list collects every remark in book order. Tick off the ones you have discussed.</p>
<h2>Share responsibly</h2>
<p>Use books you have the right to share with your group, such as public-domain titles, your own work or material you have permission to circulate.</p>`,
    related: ['epub-reader', 'audiobook-player', 'collaborative-reading'],
  },
  {
    slug: 'study-groups', group: 'guide', title: 'Study Together: Study Group Reading Tool | ReadMesh',
    desc: 'Read a paper, chapter or recording together with your study group. Annotate in the margin, ask questions in place, and review every note afterwards. Free, private, no accounts.',
    h1: 'A reading tool for study groups', lead: 'Read the same text, ask questions on the page, and review the notes together.', image: 'pdf-room',
    imageAlt: 'A study group reading a document with highlights and questions in the margin',
    body: `<h2>Questions where they arise</h2>
<p>Highlight the line you do not understand and ask about it right there. Anyone can reply in the thread.</p>
<h2>Teach from one page</h2>
<p>A tutor or group leader can Present so every learner's view moves to the page being explained, then let everyone return to their own pace.</p>
<h2>Revise from the notes</h2>
<p>The review list gathers all highlights and remarks in order. Summaries of a page, section or the whole text can be written and shared.</p>
<h2>On any device</h2>
<p>Learners open a link on a phone, tablet or laptop and join with a name. Nothing to install and no accounts to manage.</p>
<h2>An optional helper</h2>
<p>The <a href="/ai-reading-assistant/">AI Assistant</a> can explain a difficult passage. It is off by default and the <a href="/privacy/">privacy page</a> states exactly what it sends.</p>`,
    related: ['annotations', 'ai-reading-assistant', 'pdf-reader'],
  },
  {
    slug: 'read-pdf-together', group: 'guide', title: 'Read a PDF Together Online, at the Same Time | ReadMesh',
    desc: 'Read a PDF together online, simultaneously, on the same page. Share a link, no account, no upload to a server. Everyone follows the page and marks it together.',
    h1: 'Read a PDF together, at the same time', lead: 'Open a PDF, share a link, and everyone reads the same page at the same moment.', image: 'pdf-room',
    imageAlt: 'Two people reading the same PDF page together with shared highlights',
    body: `<h2>How to read a PDF simultaneously</h2>
<p>Choose a PDF, create a reading room and send the link. Each person opens it in their browser and joins with a name. The host holds the file and sends it straight to each guest, so there is nothing to install and no sign-up.</p>
<h2>Stay on the same page</h2>
<p>Follow the person who is presenting, or turn following off and read at your own pace. One tap brings you back to the shared page.</p>
<h2>Mark it together</h2>
<p>Highlight a passage, add a remark, and see everyone's notes appear as they are written. The <a href="/annotations/">shared annotations</a> are kept in the review list.</p>
<h2>Works on phones too</h2>
<p>Zoom, pinch and fit-to-width work on a small screen, and a reading mode hides the controls. See the <a href="/pdf-reader/">PDF reader</a> for the details.</p>
<h2>Private by design</h2>
<p>The file goes from your browser to theirs. ReadMesh has no server that stores it. Read <a href="/privacy/">exactly what is and is not seen</a>.</p>`,
    related: ['pdf-reader', 'collaborative-reading', 'annotations'],
  },
  {
    slug: 'classroom-reading', group: 'guide', title: 'Classroom Reading Tool: Read a Text Together | ReadMesh',
    desc: 'A free classroom reading tool. Teach from one page, let students join with a link and no account, and review their questions and notes afterwards.',
    h1: 'A reading tool for the classroom', lead: 'Put the whole class on the same page of a text, without accounts or installs.', image: 'phone-reader',
    imageAlt: 'A student reading a shared text on a phone in a classroom reading room',
    body: `<h2>Teach from one page</h2>
<p>The teacher presents and every student's view moves to the page being discussed. Students can leave the shared page to read ahead and return with one tap.</p>
<h2>No accounts for students</h2>
<p>Students open a link on a phone, tablet or laptop and type a name. There is nothing to install, no email to collect and no password to forget.</p>
<h2>Questions on the page</h2>
<p>A student highlights the line they do not understand and asks there. Replies stay attached to the passage. After the lesson the review list gathers every question and note in order.</p>
<h2>Control who joins</h2>
<p>Each invite link works once by default and expires, and the teacher can allow a whole class for a set time or cancel open links. A <a href="/document-review-tool/">protected room</a> puts each reader's name over the page for graded or confidential material. It discourages copying and cannot stop screenshots.</p>
<h2>Texts and audio</h2>
<p>Use a PDF, an EPUB or an audiobook, and read or listen together. See <a href="/study-groups/">study groups</a> for smaller sessions.</p>
<h2>A note on young learners</h2>
<p>ReadMesh does not collect student data, and the app has no analytics. Check your school's own rules before using any tool with minors.</p>`,
    related: ['study-groups', 'annotations', 'pdf-reader'],
  },
  {
    slug: 'notes-sharing', group: 'guide', title: 'Share Notes on a PDF or Book: Highlights and Remarks',
    desc: 'Share notes, highlights and remarks on a PDF, EPUB or audiobook with the people reading it. Everyone sees them in place, and the review list keeps them in order.',
    h1: 'Share notes while you read', lead: 'Highlight, bookmark and reply in the margin, and everyone in the room sees it.', image: 'epub-room',
    imageAlt: 'Shared notes and highlights beside an EPUB page',
    body: `<h2>Notes on the page itself</h2>
<p>Select text and add a highlight or a remark. It appears for everyone in the room, attached to the passage, so no one has to guess what a comment refers to.</p>
<h2>Replies in a thread</h2>
<p>Anyone can answer a remark. The conversation stays next to the passage it is about.</p>
<h2>Notes for audiobooks</h2>
<p>Bookmark a moment in an audiobook and add a remark. Each note shows as a tick on the timeline and jumps everyone to that time.</p>
<h2>Review and summarise</h2>
<p>The review list collects every highlight and remark in reading order. Write a summary of a page, a section or the whole text and share it with the room.</p>
<h2>Who sees your notes</h2>
<p>Notes live in the reading room, which is held by the host's browser. They are not sent to a ReadMesh server. See <a href="/annotations/">annotations</a> and <a href="/privacy/">privacy</a>.</p>`,
    related: ['annotations', 'study-groups', 'read-pdf-together'],
  },
  {
    slug: 'study-rooms', group: 'guide', title: 'Online Study Rooms: Study Together, Free | ReadMesh',
    desc: 'Create an online study room, read the material together, ask questions on the page and talk it through on a call. Study together with friends or classmates, free.',
    h1: 'Study rooms for reading together', lead: 'Open a room, share the link, and study the same page with your group.', image: 'phone-reader',
    imageAlt: 'A study room with a document, notes and a call panel',
    body: `<h2>A room for each subject</h2>
<p>Make one reading room per course, paper or exam topic. Your sessions are saved in your browser, so you can come back to the same room.</p>
<h2>Study together, at the same moment</h2>
<p>Everyone sees the same page. Present to walk the group through a section, then let people read on their own.</p>
<h2>Talk it through</h2>
<p>Use the built-in call to speak while you read. The call runs through Jitsi, and you can choose a different Jitsi-compatible host in Settings.</p>
<h2>Ask for help from an assistant</h2>
<p>The optional <a href="/ai-reading-assistant/">AI Assistant</a> can explain a difficult passage. It is off until you set it up and only sends the page you are on.</p>
<h2>Join from anywhere</h2>
<p>Friends open the link on a phone or laptop. No account is needed. For larger groups see <a href="/study-groups/">study groups</a> and <a href="/classroom-reading/">classroom reading</a>.</p>`,
    related: ['study-groups', 'classroom-reading', 'discussion-rooms'],
  },
  {
    slug: 'discussion-rooms', group: 'guide', title: 'Discussion Rooms for Documents and Books | ReadMesh',
    desc: 'Run a discussion room around a document or book. Everyone reads the same page, replies in the margin and talks on a call. Free, private, no accounts.',
    h1: 'Discussion rooms for what you are reading', lead: 'Talk about a text while everyone is looking at the same page.', image: 'pdf-room',
    imageAlt: 'A discussion room with a shared page, margin replies and a call',
    body: `<h2>Discuss with the text open</h2>
<p>A normal chat loses the page. In a discussion room the document is in front of everyone, so you can point to a line and talk about it.</p>
<h2>Present, then open the floor</h2>
<p>The presenter moves everyone to a page. Others can follow, or read ahead and rejoin. Replies thread under each remark.</p>
<h2>Voice and text</h2>
<p>Use the call to talk and the margin to write. Quiet readers can reply in writing without taking the floor.</p>
<h2>A record afterwards</h2>
<p>The review list keeps the highlights and replies in order, so the discussion can be picked up next week. See <a href="/annotations/">annotations</a>.</p>
<h2>For clubs, classes and teams</h2>
<p>Use it for <a href="/book-clubs/">book clubs</a>, <a href="/classroom-reading/">classrooms</a> and <a href="/document-review-tool/">document reviews</a>. Control who joins with one-time, expiring invite links.</p>`,
    related: ['book-clubs', 'study-rooms', 'collaborative-reading'],
  },
  {
    slug: 'document-review-tool', group: 'guide', title: 'Private Document Review Tool: Review PDFs With a Team',
    desc: 'A private document review tool. Review a PDF with your team on the same page, comment in the margin and keep the file off any server. One-time invite links and protected rooms.',
    h1: 'A private tool for reviewing documents together', lead: 'Go through a contract, policy or draft with your team on the same page, without uploading it.', image: 'pdf-room',
    imageAlt: 'A team reviewing a PDF with comments in the margin',
    body: `<h2>Review on the same page</h2>
<p>Open the document, share a link and everyone sees the same page. Highlight a clause, add a remark and the team replies in place. Present when you want to walk through a section.</p>
<h2>The file is not uploaded to a server</h2>
<p>The host's browser holds the document and sends it straight to each reviewer. ReadMesh has no server that stores it. There are no accounts, and the app itself has no analytics.</p>
<h2>Control who gets in</h2>
<p>Each invite link works for one person by default and expires after 24 hours. The host can allow a few more people, shorten the time or cancel open links at any moment.</p>
<h2>Protected rooms</h2>
<p>Switch on a protected room and each reviewer's name is placed over the page, the page hides when the window loses focus, and copy, print and save are blocked. This discourages copying and traces leaks. It cannot stop screenshots or a phone camera, so do not rely on it for secrets that must never be copied.</p>
<h2>A record of the review</h2>
<p>The review list collects every highlight and remark in order. Summaries can be written and shared with the room. See <a href="/notes-sharing/">sharing notes</a> and <a href="/privacy/">privacy</a>.</p>`,
    related: ['annotations', 'notes-sharing', 'privacy'],
  },
  {
    slug: 'document-review-community', group: 'guide', title: 'Document Review Community: Review Together | ReadMesh',
    desc: 'Build a document review community. Gather reviewers around a paper, policy or draft, read it together in a private room and keep the discussion in the margin.',
    h1: 'Run a document review community', lead: 'Bring reviewers together around a paper, policy or draft and keep every comment with the text.', image: 'epub-room',
    imageAlt: 'A group of reviewers commenting on a shared document',
    body: `<h2>Bring your group to one room</h2>
<p>Peer reviewers, editors, a standards group or a reading circle can meet in a room, one link away. Nobody needs an account.</p>
<h2>Many reviewers, one text</h2>
<p>Each person highlights and replies as they read, and the notes appear for everyone. The host can allow up to 25 people on a single link and set when it expires.</p>
<h2>Keep the history</h2>
<p>Come back to the same room later. The host's browser keeps the session, and the review list shows every highlight and remark in order.</p>
<h2>Private to the group</h2>
<p>The document is sent from browser to browser, not stored on a ReadMesh server. For tighter control use a <a href="/document-review-tool/">protected room</a>.</p>
<h2>Where to find readers</h2>
<p>ReadMesh does not have a public directory of rooms. Share your link with your own group, in your newsletter or on your community channel. For a regular meeting, see <a href="/discussion-rooms/">discussion rooms</a> and <a href="/book-clubs/">book clubs</a>.</p>`,
    related: ['document-review-tool', 'discussion-rooms', 'notes-sharing'],
  },

  {
    slug: 'use-cases', short: 'Use cases', group: 'site', title: 'ReadMesh Use Cases: Book Clubs, Research, Education, Open Source',
    desc: 'See how book clubs, research groups, educators and open source communities use ReadMesh to read together in one shared session. Free, open source, browser-based, no accounts.',
    h1: 'Built for the way you learn together', lead: 'Read the same page, together. Turn reading into a shared experience.', video: true,
    body: `<h2>Choose how you read together</h2>
<ul class="usecases">
<li><a href="/use-cases/book-clubs/"><b>Book clubs</b><span>Read, reflect and discuss together.</span></a></li>
<li><a href="/use-cases/research/"><b>Academic research</b><span>Explore papers and discuss findings.</span></a></li>
<li><a href="/use-cases/education/"><b>Education and training</b><span>Guide shared reading sessions.</span></a></li>
<li><a href="/use-cases/open-source/"><b>Open source communities</b><span>Explore technical knowledge together.</span></a></li>
</ul>
<h2>One shared session, many ways to use it</h2>
<p>In every case the idea is the same: open a PDF, an EPUB or an audiobook, share a link, and everyone is on the same page. Highlight passages, leave remarks, reply in the margin and talk it through.</p>
<ul><li>Free and open source (MIT).</li><li>Runs in the browser. Nothing to install.</li><li>No accounts. Files travel directly between browsers instead of being stored on a ReadMesh server.</li></ul>
<h2>See it in action</h2>
<p>The <a href="/demo/">demo video</a> shows a session from start to finish.</p>`,
    related: ['demo', 'features', 'how-it-works'],
  },
  {
    slug: 'use-cases/book-clubs', short: 'Book clubs', group: 'usecase', title: 'Virtual Book Club Reading Sessions: Read Together | ReadMesh',
    desc: 'Bring your book club or reading community into one shared reading session. Highlight passages, exchange thoughts and discuss interpretations. Free, open source, no accounts.',
    h1: 'Book clubs: read together and share perspectives', lead: 'Read together. Share perspectives. Make every page a conversation.', image: 'epub-room', video: true,
    imageAlt: 'A book club reading an EPUB together with shared highlights and remarks',
    body: `<h2>A shared reading session for your club</h2>
<p>Bring book clubs, literary societies and reading communities together in one place. Everyone opens the same book at the same moment, so a discussion starts from the page and not from memory.</p>
<h2>Explore the book together</h2>
<p>Highlight a meaningful passage, add a remark and see how others read it. Replies sit next to the line they discuss, so different interpretations stay easy to follow.</p>
<h2>Discuss while you read</h2>
<p>Use the built-in call, or your own, and let the presenter move everyone to the page being talked about. Anyone can read ahead and rejoin with one tap.</p>
<h2>Listen as well</h2>
<p>Audiobook club? Play the same recording together, bookmark moments and leave remarks on the timeline. See <a href="/synchronized-listening/">synchronized listening</a>.</p>
<h2>Easy for every member</h2>
<p>Members open a link and type a name. There is nothing to install and no account to create. Free, open source and browser-based.</p>
<p>More: <a href="/book-clubs/">online book club software</a>, <a href="/epub-reader/">EPUB reader</a> and <a href="/annotations/">shared annotations</a>.</p>`,
    related: ['use-cases', 'epub-reader', 'discussion-rooms'],
  },
  {
    slug: 'use-cases/research', short: 'Academic research', group: 'usecase', title: 'Journal Club and Research Paper Reading Group Tool | ReadMesh',
    desc: 'Read research papers together in a shared session. Highlight findings, discuss methodology and revisit key passages with your journal club or academic reading group. Free, no accounts.',
    h1: 'Academic research: question findings together', lead: 'Read together. Question findings. Explore research collaboratively.', image: 'pdf-room', video: true,
    imageAlt: 'A research reading group discussing a paper with highlights and remarks',
    body: `<h2>A shared session for research groups</h2>
<p>Bring researchers, academic reading groups and journal clubs into one shared reading session. Open the paper as a PDF and everyone follows the same page.</p>
<h2>Review the paper in place</h2>
<p>Highlight key findings, challenge a claim where it is made and discuss methodology next to the paragraph it concerns. Remarks and replies stay attached to the passage.</p>
<h2>Revisit what mattered</h2>
<p>The review list gathers every highlight and remark in reading order, so the group can return to important passages in the next meeting. Write a short summary of a section and share it.</p>
<h2>Unpublished work stays between you</h2>
<p>The file goes from the host's browser to each reader's browser, and no ReadMesh server stores it. Invite links work once by default and expire. A protected room discourages copying but cannot prevent it, so keep that in mind for sensitive drafts. See <a href="/privacy/">privacy</a>.</p>
<h2>Free and browser-based</h2>
<p>No accounts and nothing to install. Open source under the MIT licence.</p>
<p>More: <a href="/document-review-tool/">document review tool</a>, <a href="/document-review-community/">document review community</a> and <a href="/pdf-reader/">collaborative PDF reader</a>.</p>`,
    related: ['use-cases', 'document-review-tool', 'pdf-reader'],
  },
  {
    slug: 'use-cases/education', short: 'Education and training', group: 'usecase', title: 'Shared Reading for Education and Training | ReadMesh',
    desc: 'Guide shared reading sessions for classes, training groups and study circles. Learners join with a link, no accounts. Teach from one page and review questions afterwards.',
    h1: 'Education and training: guide shared reading sessions', lead: 'Teach from one page, answer questions in the margin and keep every learner with you.', image: 'phone-reader', video: true,
    imageAlt: 'A learner following a shared text on a phone during a guided reading session',
    body: `<h2>Lead the session from one page</h2>
<p>As the presenter you move every learner to the page you are explaining. Learners can read ahead on their own and return with one tap.</p>
<h2>Learners join in seconds</h2>
<p>Learners open a link on a phone, tablet or laptop and type a name. There is nothing to install and no account to create.</p>
<h2>Questions where they arise</h2>
<p>A learner highlights the line they do not understand and asks right there. Replies stay with the passage, and the review list collects every question and note afterwards.</p>
<h2>Text and audio</h2>
<p>Use a PDF, an EPUB or an audiobook. Add an optional <a href="/ai-reading-assistant/">AI Assistant</a> to explain a hard passage; it is off by default.</p>
<h2>Control who joins</h2>
<p>Invite links work once by default and expire, and a host can allow a group for a set time or cancel open links. Check your own organisation's rules before using any tool with minors.</p>
<p>More: <a href="/classroom-reading/">classroom reading</a>, <a href="/study-groups/">study groups</a> and <a href="/study-rooms/">study rooms</a>.</p>`,
    related: ['use-cases', 'classroom-reading', 'study-rooms'],
  },
  {
    slug: 'use-cases/open-source', short: 'Open source communities', group: 'usecase', title: 'Open Source Reading Groups and Developer Study Circles | ReadMesh',
    desc: 'Bring developer communities and technical reading circles together to read documents, specs and papers. MIT-licensed, free, browser-based, no accounts.',
    h1: 'Open source communities: explore technical knowledge together', lead: 'Open source. Shared knowledge. Collaborative learning.', image: 'pdf-room', video: true,
    imageAlt: 'A developer reading circle working through a technical document together',
    body: `<h2>Reading circles for technical communities</h2>
<p>Bring developer communities, study groups and technical reading circles together through an open source collaborative reading experience.</p>
<h2>Work through documents together</h2>
<p>Open a specification, a paper, a handbook or documentation exported as PDF or EPUB. Highlight important concepts, exchange ideas and discuss each section while everyone is on the same page.</p>
<h2>Share knowledge, keep the discussion</h2>
<p>Remarks and replies stay with the passage and the review list keeps the thread, so newcomers can catch up on what the group already covered.</p>
<h2>Open all the way down</h2>
<p>ReadMesh is MIT-licensed and the code is public at <a href="${SITE.repo}" rel="noopener">${SITE.repo.replace('https://', '')}</a>. Read how it works, report issues and contribute. It is free to use, runs in the browser and needs no accounts.</p>
<p>More: <a href="/how-it-works/">how it works</a>, <a href="/about/">about</a> and <a href="/features/">features</a>.</p>`,
    related: ['use-cases', 'how-it-works', 'study-groups'],
  },
  {
    slug: 'demo', short: 'Demo video', group: 'site', title: 'ReadMesh Demo Video: Read Together in a Browser',
    desc: 'Watch ReadMesh in action: start a reading session, join from another device, follow the same page, highlight, discuss live and set up the optional assistant. Free and open source.',
    h1: 'ReadMesh demo: read the same page, together', lead: 'A 73-second walkthrough of a shared reading session from start to finish.', video: true,
    body: `<h2>What the video shows</h2>
<ul><li>Starting a reading session from a PDF in the browser.</li><li>Joining the same session from a second device with an invite link, with the document sent directly between the browsers.</li><li>Both screens showing the same page while the presenter moves through the book.</li><li>Highlights and remarks appearing for everyone, and a live discussion.</li><li>The Settings panel where the optional assistant is set up.</li></ul>
<h2>Try it yourself</h2>
<p>Everything in the video works in a normal browser. <a href="/">Start a reading room</a>, choose a PDF, EPUB or audiobook and send the link to a friend. It is free, open source and needs no account.</p>
<h2>Good to know</h2>
<ul><li>The video was recorded on an earlier build, so some screens look slightly different from the current app.</li><li>The video has narration and music. A text description is above for anyone who cannot play it.</li></ul>
<h2>Next</h2>
<p>See the <a href="/use-cases/">use cases</a>, read <a href="/how-it-works/">how it works</a> or check the <a href="/privacy/">privacy page</a> for what is and is not seen.</p>`,
    related: ['use-cases', 'features', 'how-it-works'],
  },
  {
    slug: 'how-it-works', group: 'site', title: 'How ReadMesh Works: Peer-to-Peer Reading Rooms',
    desc: 'ReadMesh turns your browser into a private reading room. Open a PDF, EPUB or audiobook, share a link and read together over an encrypted peer-to-peer connection. No accounts, no analytics.',
    h1: 'How ReadMesh works', lead: 'A reading room that lives in your browser, with no server in the middle.', image: 'home',
    imageAlt: 'The ReadMesh home page where a session is started',
    body: `<h2>1. Open a document</h2><p>Choose a PDF, EPUB or audio file and start a Reading Room. Your browser becomes the room: it keeps the file, the marks and the list of readers.</p>
<h2>2. Share the invite link</h2><p>The link carries your browser's cryptographic key, so guests only join your real room and not an impostor's. It also carries a one-time ticket. By default the link works for one person and expires after 24 hours. You can allow a few more people, shorten the time, or cancel open links at any moment.</p>
<h2>3. Read or listen at the same moment</h2><p>Guests receive the file straight from your browser over an encrypted WebRTC peer-to-peer connection, then read at their own pace, follow, or let the host present.</p>
<h2>4. Mark and discuss</h2><p>Add bookmarks, highlights and remarks. Share them with the room or keep them private.</p>
<h2>How peers find each other</h2>
<p>Browsers need a way to introduce themselves. ReadMesh uses public signaling relays (Nostr) and STUN servers for that. They can see connection details such as IP addresses and the room identifier, but never your documents or notes. If a network blocks direct connections, an optional TURN relay can carry the encrypted traffic.</p>
<h2>What this means for you</h2>
<ul><li>No account and no sign-in.</li><li>No analytics inside the app and no database of your reading.</li><li>The host keeps the tab open. The room ends when the host leaves.</li></ul>
<p>The exact list of what is and is not private is on the <a href="/privacy/">privacy page</a>.</p>`,
    related: ['collaborative-reading', 'features', 'privacy'],
  },
  {
    slug: 'about', group: 'site', title: 'About ReadMesh: A Collaborative Reading and Listening Platform',
    desc: 'ReadMesh Collaborator is a free, open source, private platform for reading and listening together. It runs in your browser with no accounts and no analytics inside the app.',
    h1: 'About ReadMesh', lead: 'Read together. Listen together. Learn together.',
    body: `<h2>What it is</h2>
<p><b>ReadMesh</b> is the brand. <b>ReadMesh Collaborator</b> is the product: a collaborative reading and listening platform for PDFs, EPUBs and audiobooks. People read the same page, or listen at the same moment, and mark up what matters together.</p>
<h2>Why it exists</h2>
<p>Reading together usually means making an account and handing your files and habits to a platform. ReadMesh is built on the opposite idea: your browser is the room, your file goes straight to the people you invite, and there is no ReadMesh server collecting anything.</p>
<h2>What it is not</h2>
<ul><li>Not a library. ReadMesh does not host books or audio. You bring the file.</li><li>Not a social network. There are no profiles, feeds or accounts.</li><li>Not anonymous. Connection helpers can see network details. The <a href="/privacy/">privacy page</a> explains.</li></ul>
<h2>Our aim</h2>
<p><b>Making collaborative reading more accessible through open source.</b> ReadMesh is a free, MIT-licensed project that brings people together to read, learn and exchange knowledge. Participants can share reading sessions, highlight passages and discuss documents without creating accounts. Files travel directly between browsers rather than being stored on a ReadMesh server.</p>
<h2>Open source and free</h2>
<p>ReadMesh is free to use and its code is public at <a href="${SITE.repo}" rel="noopener">${SITE.repo.replace('https://', '')}</a>. It is hosted on GitHub Pages.</p>
<h2>Learn more</h2>
<p><a href="/features/">Features</a>, <a href="/how-it-works/">how it works</a>, <a href="/faq/">FAQ</a> and <a href="/contact/">contact</a>.</p>`,
  },
  {
    slug: 'contact', group: 'site', title: 'Contact ReadMesh: Questions, Bugs and Ideas',
    desc: 'Ask a question, report a bug or suggest a feature for ReadMesh. The project is open source and handled through public GitHub issues.',
    h1: 'Contact ReadMesh', lead: 'Questions, bugs and ideas are all welcome.',
    body: `<h2>Open an issue on GitHub</h2>
<p>ReadMesh is an open source project and does not have a support inbox. The best way to reach us is a public issue: <a href="${SITE.issues}" rel="noopener">github.com/ReadMesh/readmesh.github.io/issues</a>. You need a free GitHub account.</p>
<h2>What to include</h2>
<ul><li>What you expected and what happened.</li><li>Your browser and device (for example, Safari on iPad).</li><li>The type and rough size of the file, if it is about reading or listening. Please do not attach private documents.</li></ul>
<h2>Security concerns</h2>
<p>If you find a security problem, please open an issue that describes the area affected without posting exploit details, and say that you would like a private channel.</p>
<h2>Before you write</h2>
<p>The <a href="/faq/">FAQ</a> and <a href="/features/">features</a> page answer the most common questions, including what is not built yet.</p>`,
  },
  {
    slug: 'privacy', group: 'site', title: 'Privacy: What ReadMesh Does and Does Not See',
    desc: 'No accounts, no analytics in the app and no server that stores your files or notes. What stays private, what connection helpers can see, what optional analytics and the AI send.',
    h1: 'Privacy: what ReadMesh does and does not see', lead: 'Plain facts, including the limits.',
    body: `<h2>What ReadMesh does not do</h2>
<ul><li>No accounts or sign-in.</li><li>No analytics or tracking scripts in the app or in any reading room.</li><li>No ReadMesh server that receives or stores your documents, audio, marks or reading activity.</li></ul>
<h2 id="analytics">Analytics on these information pages</h2>
<p>The home page and the information pages (never a reading room) count visits with <b>Google Analytics 4</b>. It is <b>on by default in a limited mode</b>: Google Consent Mode starts with cookies and advertising storage denied, so no analytics cookies are set and advertising features are off. Google still receives standard visit data such as the page, your IP address, device and browser details. If you press <b>Accept</b> on the banner, analytics cookies are allowed. If you press <b>Decline</b>, or your browser sends Do Not Track or Global Privacy Control, nothing more is sent to Google. Google never receives your documents, audio, notes or reading activity, because analytics is switched off as soon as you start or join a room, and it never runs on a room or invite link. You can change your choice at any time with the link at the bottom of the page.</p>
<h2>How your file travels</h2>
<p>The host's browser sends the file directly to each guest's browser over an encrypted WebRTC peer-to-peer connection. The host keeps the session in their own browser storage. Settings such as zoom, text size and playback speed stay on your device.</p>
<h2>What connection helpers can see</h2>
<p>To find each other, browsers use public signaling relays and STUN servers. They can see connection metadata such as IP addresses and the room identifier. They cannot read documents, audio or notes. If your network blocks direct connections, an optional TURN relay can carry the traffic, still encrypted between the readers.</p>
<h2>Optional features that involve third parties</h2>
<ul>
<li><b>AI Assistant:</b> off until you add a key or choose a model. When you use it, the text of the page you are on and your question go to the provider you chose: Anthropic (directly from your browser, using your own key) or Ollama (on your own device by default, or at an address you choose, with an optional key of its own). Nothing is sent unless you press a button. Not available for audio.</li>
<li><b>Call:</b> uses Jitsi, so voice and video go through Jitsi's servers, not the peer-to-peer link. Only if you start a call.</li>
</ul>
<h2>Protected rooms: what they do and do not do</h2>
<p>A host can switch on a protected room. Every reader's browser then puts that reader's name, the room code and the date faintly over the page (so a leaked capture shows who made it), hides the page while the window is not in front, and blocks copy, cut, print, save and the context menu. This <b>discourages</b> copying. A web page cannot detect or stop screenshots, screen recording or a photo of the screen, and every reader's browser holds the full file, so a determined reader can still copy it. Readers see a "Protected" label and a note on what it means.</p>
<h2>Hosting</h2>
<p>This website is served by GitHub Pages. Like any web host, GitHub can see ordinary request information for the pages. Fonts are served from this site, not from a third party.</p>
<h2>Search engines</h2>
<p>Only the public pages of this site are meant to be indexed. Reading rooms live at addresses that carry a <code>#</code> fragment, which search engines never request, and the app marks room views as not to be indexed. Your documents are never part of the site.</p>
<h2>Questions</h2>
<p>See the <a href="/faq/">FAQ</a>, <a href="/how-it-works/">how it works</a> or <a href="/contact/">contact</a>.</p>`,
  },
  {
    slug: 'faq', group: 'site', title: 'ReadMesh FAQ: Accounts, Files, Audiobooks, Privacy and Devices',
    desc: 'Answers about ReadMesh: no accounts, how files travel, supported PDF, EPUB and audio formats, synchronized listening, the AI Assistant, devices and what is private.',
    h1: 'Frequently asked questions', lead: 'Short answers about reading and listening together with ReadMesh.', faq: true,
    qa: [
      ['Do I need an account to use ReadMesh?', 'No. There are no accounts. Enter a name, open a document and share the link.'],
      ['Is my file uploaded to a server?', 'No ReadMesh server receives your file. It goes from the host\'s browser directly to each guest\'s browser over an encrypted peer-to-peer connection.'],
      ['What file types can I use?', 'PDF and EPUB files, and audio files in MP3, M4A, M4B, AAC, OGG, Opus, WAV or FLAC format (as far as your browser can play them), up to 100 MB each.'],
      ['Can we listen to an audiobook together?', 'Yes. The host presses Present and listeners press Follow. Playback, pauses and seeks are shared, and everyone stays within a few seconds of the presenter.'],
      ['Does the AI Assistant work on audiobooks?', 'Not yet. It needs text, and ReadMesh does not create transcripts yet. It works on PDFs and EPUBs.'],
      ['What happens when the host closes the tab?', 'The room ends, because the host\'s browser is the room. Guests can rejoin when the host reopens the session.'],
      ['Can I use ReadMesh on my phone or tablet?', 'Yes. It supports pinch zoom, swipe or edge-tap page turns, a reading mode that hides the controls, and a touch-friendly audio player.'],
      ['Can someone else reuse my invite link?', 'By default no. A link works for one person and expires after 24 hours. The host can allow up to 25 people, choose a shorter time, or cancel open links. People already in the session stay in.'],
      ['Can ReadMesh stop screenshots?', 'No, and no website can. Browsers give a page no way to detect or block screenshots, screen recording or a phone camera. A host can switch on a protected room, which watermarks each reader\'s name over the page, hides the page when the window loses focus, and blocks copy and print. That discourages copying and helps trace leaks. It does not prevent them.'],
      ['Is ReadMesh free?', 'Yes. It is free to use and open source.'],
      ['Is everything completely anonymous?', 'No. Public signaling relays and STUN servers can see connection details such as IP addresses, though never your documents or notes. The privacy page has the full picture.'],
      ['What does the AI Assistant send, and where?', 'Only after you set it up and press a button, it sends the text of the page you are on and your question to Anthropic (with your own key) or to Ollama, which runs on your own computer unless you enter another address (an optional Ollama key is supported for servers that need one).'],
      ['Where can I report a bug or ask for a feature?', 'On the public GitHub issues page, linked from the contact page.'],
    ],
  },
]

export const VIDEO = {
  file: '/video/readmesh-demo.mp4', poster: '/video/readmesh-demo.jpg', duration: 73, iso: 'PT1M13S', uploadDate: '2026-12-20',
  name: 'ReadMesh demo: read the same page, together',
  description: 'A walkthrough of ReadMesh: start a shared reading session, join from another device, follow the same page, highlight and discuss live. Free, open source and browser-based.',
}
