// Rewritten and new audience guides (see docs/seo/). Every claim here must match the app; limits are stated on each page.
// `reviewed` is the date a person actually reviewed the page against the product. Change it only after a real review.
import { guide } from './guide-kit.mjs'

export const REVIEWED = '2026-12-25'
const MDN = ['MDN: WebRTC API', 'https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API', 'the browser technology that sends the file directly between readers']
const WCAG = ['W3C: WCAG overview', 'https://www.w3.org/WAI/standards-guidelines/wcag/', 'the accessibility guidelines ReadMesh has not yet been audited against']
const GUT = ['Project Gutenberg: permissions', 'https://www.gutenberg.org/policy/permission.html', 'what you may do with public-domain ebooks']
const CC = ['Creative Commons: licences', 'https://creativecommons.org/share-your-work/cclicenses/', 'what each open licence allows']
const OWN_PACE = 'Own pace, Follow and Present'

const SETUP = [
  'Open readmesh.github.io and type your name in the "Your name" box.',
  'Under "Start a session", choose a file (PDF, EPUB or audio, up to 100 MB) or drop it on the box.',
  'Select "Create reading room". The file stays in your browser.',
  'Select "Show side panel" and open the People tab. Under "Invite someone", pick how many people may use the link and how long it lasts, then select "Copy link" and send it.',
  'Your reader opens the link, or pastes it under "Join a session" and selects "Join session". The file arrives from your browser.',
]

export const GUIDES_V2 = [
  {
    slug: 'pdf-reader', group: 'guide', reviewed: REVIEWED, article: true,
    title: 'Read a PDF Together Online: Free Collaborative PDF Reader',
    desc: 'Read a PDF with friends, classmates or colleagues on the same page at the same moment. Highlight, reply in the margin and compare options. Free, open source, no sign-up.',
    h1: 'Read a PDF together online', lead: 'Share one link and everyone is on the same page of the same PDF.', image: 'pdf-room',
    imageAlt: 'A PDF open in a ReadMesh room with a shared highlight and a remark in the side panel',
    ...guide({
      q: 'How can two people read the same PDF online?',
      answer: 'Open the PDF in ReadMesh, create a reading room and send the invite link. Your friend opens the link in a browser and the file travels straight from your browser to theirs, so you both see the same PDF. Press Present and they can follow page by page. No accounts are needed.',
      problem: ['A PDF is built for one reader. When two or more people need to discuss it, they usually end up saying "which page are you on?" over a call, or each reading a separate copy and comparing notes later.', 'The usual fixes each cost something: screen sharing means everyone watches one person scroll, email means separate copies, and shared annotation platforms often want accounts and a file upload first.'],
      help: ['ReadMesh turns the PDF into a room. The host opens the file in the browser and invites readers with a link. Each reader gets their own copy of the page view, so they can read at their own pace, follow the page the presenter is on, or take the lead themselves.', 'Highlights and remarks appear for everyone as soon as they are made, or stay private if you choose. A reading rail shows where each reader is in the document. On phones and tablets you can pinch to zoom and swipe or tap the page edge to turn pages.'],
      stepsTitle: 'How to read a PDF together, step by step',
      steps: [...SETUP, 'In the bar above the page, choose Own pace, Follow or Present. Select text to highlight it, or add a remark from the Marks tab.'],
      examples: [
        ['Two friends in different cities', 'One friend hosts a paper they both need to discuss. They stay on a voice call, the host presses Present at each section, and either of them leaves a remark on a sentence instead of reading the page number aloud.'],
        ['A tutor and a student', 'A tutor opens a past exam paper. The student works at their own pace, and the tutor uses the reading rail to see which page the student is on and switches to Present to explain a question.'],
        ['A three-person team', 'A small team walks through a draft report. Each person highlights in their own colour, and afterwards the Review tab lists every remark so nothing said in the call is lost.'],
      ],
      table: {
        title: 'Ways to read a PDF with other people',
        head: ['Approach', 'Same page for everyone?', 'Account or upload needed?', 'Marks shared?', 'Main trade-off'],
        rows: [
          ['Each person reads alone', 'No', 'No', 'No', 'No shared context.'],
          ['Email the PDF', 'No, separate copies', 'No', 'Only in each copy', 'Page numbers and versions get confused.'],
          ['Screen sharing', 'Yes, by watching one screen', 'Depends on the call tool', 'Only the sharer marks', 'Viewers cannot read at their own pace or mark the document.'],
          ['Shared annotation platform', 'Varies by product', 'Usually an account and an upload', 'Yes', 'Stronger saving and admin features, but the file is held by the provider. Check each product.'],
          ['ReadMesh', 'Yes when following, free otherwise', 'No account; the file goes browser to browser', 'Yes, shared or private', 'The host must keep the tab open; no library; 100 MB limit.'],
        ],
        note: 'General comparison of approaches, not of named products. Features of third-party tools vary and change.',
      },
      limits: ['The host\'s browser is the room. If the host closes the tab, the room ends until they reopen the session.', 'Files up to 100 MB. The whole file is transferred before reading starts.', 'There are no accounts, so names are whatever each person types. ReadMesh cannot verify who someone is.', 'Signaling relays and STUN servers can see connection details such as IP addresses, never the document.', 'Scanned PDFs without a text layer display fine, but you cannot select text in them to highlight; use a remark on the page instead.', 'A protected room discourages copying. It cannot stop screenshots or a photo of the screen.'],
      faq: [
        ['Is the PDF uploaded anywhere?', 'No ReadMesh server receives it. The host\'s browser sends it to each reader over an encrypted WebRTC connection.'],
        ['Do readers need to install anything?', 'No. A current browser is enough, on a computer, phone or tablet.'],
        ['Can I read the PDF alone first?', 'Yes. Create the room and read; invite people later from the People tab in the side panel.'],
        ['What happens to our highlights afterwards?', 'The host\'s browser saves the session, including marks, so the host can resume it. Guests can join only while the host has it open.'],
        ['Is there an AI option?', 'Optionally. The Assistant can summarise the page you are on, and it sends that page text to the provider you choose. It is off until you set it up.'],
      ],
      sources: [MDN, ['MDN: RTCPeerConnection', 'https://developer.mozilla.org/en-US/docs/Web/API/RTCPeerConnection', 'how a direct browser connection is established']],
    }),
    related: ['read-pdf-together', 'annotations', 'notes-sharing', 'document-review-tool', 'study-rooms'],
  },
  {
    slug: 'study-rooms', group: 'guide', reviewed: REVIEWED, article: true,
    title: 'Online Study Rooms for Group Reading: Free, No Accounts',
    desc: 'How students, lecturers and study groups can read the same text together online: step-by-step setup, three realistic scenarios, a comparison and honest limits. Free and open source.',
    h1: 'Study rooms for reading together', lead: 'Open a room, share the link, and study the same page with your group.', image: 'phone-reader',
    imageAlt: 'A ReadMesh study session open on a phone',
    ...guide({
      q: 'How can students study a reading together online?',
      answer: 'One person opens the PDF or EPUB in ReadMesh and shares an invite link. Everyone opens the same page in their browser, with no accounts. The group can follow the lead reader or move at their own pace, highlight passages, reply to each other\'s remarks and review every note afterwards.',
      problem: ['Group study often fails on logistics. Students have different copies of a text, spend the first ten minutes finding the page, and lose the questions raised during discussion as soon as the call ends.', 'Teaching staff face a version of the same problem: a reading that everyone has "downloaded" is not the same as a reading that everyone has discussed.'],
      help: ['A ReadMesh study room puts the whole group in one document. The person leading uses Present so everyone can Follow, while anyone can drop back to Own pace to check something. Highlights and remarks are attached to the text, so a question stays where it was asked.', 'The Review tab lists the group\'s notes, which makes it quick to see which passages caused the most discussion. A voice and video Call tab (provided by Jitsi) is built into the room if the group has no other call open.'],
      stepsTitle: 'How to set up a study room',
      steps: [...SETUP, 'Pick one reader to Present for the section under discussion; everyone else chooses Follow, or stays on Own pace to look ahead. Use the Marks tab for questions and the Review tab at the end of the session.'],
      examples: [
        ['A postgraduate reading session', 'A lecturer opens a journal article they have the right to share, presents the methods section, and students leave remarks on points they want to question. The lecturer reviews the remark list afterwards and opens the next session with the unanswered ones.'],
        ['A peer study group', 'Four classmates preparing for an exam read the same textbook chapter. They agree on one colour each, highlight definitions, and use remarks for practice questions.'],
        ['A tutoring centre', 'A tutor opens a worksheet in a room with one student. The student reads at their own pace, and the tutor sees their page on the reading rail before stepping in.'],
      ],
      table: {
        title: 'Ways a group can study one reading',
        head: ['Approach', 'Everyone on the same page?', 'Needs accounts?', 'Notes kept with the text?', 'Main trade-off'],
        rows: [
          ['Download the reading, study alone', 'No', 'Depends on the source', 'Only in your own copy', 'Discussion and reading are separate.'],
          ['Video call with screen sharing', 'Yes, by watching one screen', 'Depends on the call tool', 'Only the sharer\'s', 'Others cannot move or mark the text.'],
          ['Shared document or LMS file', 'No', 'Usually yes', 'Depends on the tool', 'Good for storage and rosters; not a shared reading position.'],
          ['ReadMesh', 'Yes when following', 'No', 'Yes, shared or private', 'Host must stay online; no rosters, sign-in or LMS link.'],
        ],
      },
      limits: ['ReadMesh has no accounts, class rosters, single sign-on or LMS integration. It works beside an LMS, not inside one.', 'The host must keep the tab open. If the host loses connection, readers wait for the host to return.', 'Accessibility has not been audited. Do not assume it meets any accessibility standard until your own review says so.', 'Use texts you are allowed to share with your group. A room sends a copy of the file to every participant.', 'Institutional use may need technical, legal and accessibility review by your organisation.', 'ReadMesh is for adults organising sessions. It is not designed for children to use unsupervised.'],
      faq: [
        ['Does ReadMesh work without an LMS?', 'Yes. It does not connect to any LMS. Share the invite link by whatever channel your group already uses.'],
        ['How many people can join?', 'The host chooses 1, 5 or 25 people per invite link, and can make new links. Larger groups depend on the host\'s connection because the host sends the file.'],
        ['Can I see who has joined?', 'Yes. The People tab lists the people in the room by the names they entered.'],
        ['Can students keep the notes?', 'The notes live in the host\'s saved session. Each person can also keep private marks in their own view.'],
        ['Is it free for schools?', 'ReadMesh is free and MIT-licensed, with no paid tier or support contract.'],
      ],
      sources: [MDN, WCAG, ['W3C: Web Accessibility Initiative', 'https://www.w3.org/WAI/', 'guidance for an accessibility review of any tool you adopt']],
    }),
    related: ['study-groups', 'classroom-reading', 'use-cases/education', 'open-educational-resources'],
  },
  {
    slug: 'book-clubs', group: 'guide', reviewed: REVIEWED, article: true,
    title: 'Online Book Club Tool: Read Together Without Accounts',
    desc: 'Run a virtual book club in your browser. Read the same EPUB or PDF together, or listen to an audiobook at the same moment, with shared margin notes. Free and open source.',
    h1: 'Run an online book club', lead: 'Same book, same moment, margin notes everyone sees. No platform, no feed.', image: 'epub-room',
    imageAlt: 'An EPUB book open in a ReadMesh room with the Marks panel beside it',
    ...guide({
      q: 'Can I run an online book club without everyone making an account?',
      answer: 'Yes. Open an EPUB, PDF or audiobook file in ReadMesh and send members the invite link. They join from a browser with no account. The club can read the same chapter at the same moment, share margin notes and talk over a call, while the file passes directly between browsers.',
      problem: ['Most book clubs read alone and meet to talk. That works until someone wants to point at a sentence, or a member says "I haven\'t got to that part yet" and the conversation stalls.', 'Dedicated reading platforms add feeds, profiles and sign-ups that many members never wanted, and not every format is covered. A book club needs the text, the notes and a way to talk, nothing more.'],
      help: ['ReadMesh supports a club in two modes. In a read-along, the host presses Present and members Follow, so the club moves through the chapter together. In independent reading, members stay on Own pace and the reading rail shows where everyone is, so nobody is spoiled by being ahead.', 'Members mark passages and reply to each other, and the Review tab collects the notes for the meeting. For audiobooks, the host presents and listeners follow, with play, pause and seeking shared within a few seconds.'],
      stepsTitle: 'How to host a book club session',
      steps: ['Choose the book file you are allowed to share with the club, such as a public-domain EPUB or your own text.', ...SETUP.slice(0, 4), 'Send members the link, or post it in your club\'s chat. Choose "Up to 25 people" and a lifetime long enough for the meeting.', 'Press Present at the start of each reading, and use Marks for quotes and questions. Open the Review tab to run the discussion.'],
      examples: [
        ['A monthly fiction club', 'Members read a chapter during the week at their own pace. At the meeting the host presents the chapter, and the club discusses the remarks left on the pages.'],
        ['A public-domain read-along', 'A group reads a classic from Project Gutenberg together aloud on a call, with everyone Following the host\'s page.'],
        ['An audiobook evening', 'A host with a legally obtained audiobook file presents playback and the group listens in step, pausing to talk.'],
      ],
      table: {
        title: 'Ways to read a book as a club',
        head: ['Approach', 'Same text at the same moment?', 'Account needed?', 'Shared margin notes?', 'Main trade-off'],
        rows: [
          ['Read alone, meet to talk', 'No', 'No', 'No', 'Discussion depends on memory and page numbers.'],
          ['Group chat with quotes', 'No', 'Depends on the chat app', 'Quotes only', 'Context from the page is lost.'],
          ['Social reading platform', 'Varies', 'Usually yes', 'Usually yes', 'Feeds and profiles; supported formats vary.'],
          ['ReadMesh', 'Yes when following', 'No', 'Yes', 'Host must stay online; one file per room; no club library.'],
        ],
      },
      limits: ['Only share files you have the right to share. A room sends a copy of the file to each participant. Public-domain ebooks and your own writing are safe starting points; check permissions for anything else.', 'ReadMesh does not host books or audiobooks, and there is no club library or reading history.', 'Silent-reading rooms with timers and dedicated focus modes are not built. They are ideas for the future, not features.', 'Audiobooks transfer in full before playback and are limited to 100 MB.', 'The host\'s tab must stay open during the session.'],
      faq: [
        ['Which formats work?', 'EPUB, PDF, and audio files in MP3, M4A, M4B, AAC, OGG, Opus, WAV or FLAC, as far as the browser can play them.'],
        ['Can members read ahead?', 'Yes. Choose Own pace. The reading rail shows where everyone is, and you can return to the presenter with Follow.'],
        ['Is there a built-in call?', 'Yes, a Call tab provided by Jitsi, so audio and video use Jitsi\'s servers. You can use any other call tool instead.'],
        ['Do we need to install an app?', 'No. It runs in a current browser on a computer, phone or tablet.'],
      ],
      sources: [GUT, CC, MDN],
    }),
    related: ['epub-reader', 'audiobook-player', 'use-cases/book-clubs', 'family-reading'],
  },
  {
    slug: 'document-review-tool', group: 'guide', reviewed: '2026-12-26', article: true,
    title: 'Collaborative PDF Review Tool for Teams and Researchers',
    desc: 'Review a PDF with a team on the same page without uploading it to a platform. Steps, comparison, protected-room limits and when a specialised document system is the better choice.',
    h1: 'A tool for reviewing documents together', lead: 'Go through a draft, paper or handbook with your team on the same page, without uploading it.', image: 'pdf-room',
    imageAlt: 'A PDF under review in a ReadMesh room with remarks in the side panel',
    ...guide({
      q: 'Can a team review a PDF together without uploading it to a platform?',
      answer: 'Yes, for discussion-style review. The host opens the PDF in ReadMesh and sends a one-time invite link. Reviewers open it in a browser, the file goes browser to browser, and everyone highlights and replies in the margin. It is not a formal approval or audit system.',
      problem: ['Review meetings often start by establishing which version everyone has and which page you are on, and end with comments scattered across email, chat and the meeting itself.', 'Formal document systems solve versions and approvals, but they ask for accounts, uploads and set-up that a quick walk-through of a draft rarely justifies.'],
      help: ['ReadMesh gives a review meeting one copy of the document and one place for the comments. The host controls access with one-time invite links: each link works for one person by default and expires after 24 hours, and the host can cancel open links at any time.', 'Remarks, highlights and replies stay attached to the text and are collected in the Review tab. A host can switch on a protected room, which puts each reader\'s name over the page, hides the page when the window loses focus and blocks copy and print, to discourage casual copying.'],
      stepsTitle: 'How to run a document review session',
      steps: ['Decide who may see the document. Check your organisation\'s rules before sharing it by any tool.', ...SETUP.slice(0, 2), 'Tick "Protected room" if you want names over the page and copy and print blocked, then select "Create reading room".', 'Select "Show side panel", open the People tab, choose "One person" or a small group and a short lifetime, copy the link and send it to each reviewer.', 'Present each section in turn. Reviewers add remarks in the Marks tab; use the Review tab to go through them at the end.'],
      examples: [
        ['An engineering design walk-through', 'An engineer presents a design document section by section. Colleagues leave remarks on specific paragraphs, and the author works through the Review list after the meeting.'],
        ['A research group on a manuscript', 'A research group reads a draft paper together before submission. Each member highlights in their own colour and replies to each other\'s remarks.'],
        ['A trainer and a policy handbook', 'A trainer walks a small group through a handbook. The group asks questions on the page, and the trainer sees which passages drew the most remarks.'],
      ],
      table: {
        title: 'Ways to review a document with others',
        head: ['Approach', 'Everyone on the same page?', 'Accounts or upload?', 'Comments attached to text?', 'Main trade-off'],
        rows: [
          ['Email with tracked comments', 'No', 'No', 'Yes, per copy', 'Merging comments and versions takes effort.'],
          ['Screen sharing in a call', 'Yes, by watching', 'Depends on the call tool', 'No', 'Comments are lost unless someone writes them down.'],
          ['Enterprise document system', 'Yes', 'Yes', 'Yes', 'Strong audit and permissions, with set-up, cost and a stored copy.'],
          ['ReadMesh', 'Yes when following', 'No account; browser-to-browser transfer', 'Yes', 'No audit trail, approvals or admin; host must stay online.'],
        ],
      },
      limits: ['ReadMesh is not a formal review system. There are no approvals, audit trails, retention rules, document versions or administrator controls.', 'It is not suitable on its own for legally privileged, medical, financial or other regulated documents. Use a system your organisation has approved for those.', 'A protected room discourages copying but cannot prevent screenshots, screen recording or a photo of the screen.', 'Signaling relays and STUN servers see connection metadata. The optional Call uses Jitsi. The optional Assistant sends page text to the provider you choose.', 'Invite links are one-time secrets, but anyone who receives a live link can use it, so send it only to the person it is for.', 'Files are limited to 100 MB and the host\'s tab must stay open.'],
      faq: [
        ['Is the document stored by ReadMesh?', 'No ReadMesh server stores it. The host\'s browser keeps the session, and each reader\'s browser holds a copy while reading.'],
        ['Can I limit who joins?', 'Yes. Each invite link has a use limit (1, 5 or 25 people) and a lifetime (15 minutes to 7 days), and "Cancel open links" closes any that are unused.'],
        ['Can reviewers export their comments?', 'The Review tab lists the notes in the room and can copy the list as plain text. There is no file export or reporting feature today.'],
        ['Is it compliant with my industry rules?', 'ReadMesh makes no compliance claims. Ask your compliance team before using any new tool with sensitive documents.'],
      ],
      sources: [MDN, ['MDN: RTCPeerConnection', 'https://developer.mozilla.org/en-US/docs/Web/API/RTCPeerConnection', 'how the direct connection works']],
    }),
    related: ['read-pdf-together', 'document-review-community', 'use-cases/research', 'privacy'],
  },
]

export const NEW_PAGES = [
  {
    slug: 'personal-reading', group: 'guide', reviewed: REVIEWED, article: true,
    title: 'Focused Reading in Your Browser: PDF and EPUB, No Sign-Up',
    desc: 'Read a PDF, EPUB or audiobook alone in your browser with no account. What the Reading mode does, what it cannot do about distractions, and how to invite someone later.',
    h1: 'Focused reading in your browser', lead: 'Open a file, read, and bring someone in only if you want to.', image: 'phone-reader',
    imageAlt: 'A ReadMesh reading view on a phone',
    ...guide({
      q: 'Is there a PDF reader that needs no sign-up and keeps the page uncluttered?',
      answer: 'ReadMesh opens PDFs, EPUBs and audio files in your browser with no account. You can read alone, and Reading mode hides the controls so the page fills the screen. It cannot block other tabs or apps, so staying focused still depends on your device settings.',
      problem: ['Reading on a screen competes with notifications, tabs and apps. Many tools add to the noise with sign-ups, libraries and recommendations before you reach the first page.', 'Some people also want a way to read with a partner or study group on occasion, without moving to a different tool.'],
      help: ['In ReadMesh you choose a file and open it. There is no account, feed or library to browse. Zoom, fit width or whole page, text size for EPUBs and playback speed for audio are remembered on your device. Reading mode hides the controls so the page gets the whole screen.', 'When you want company, the same room becomes a shared one: open the People tab and send an invite link. Until then you are simply reading.'],
      stepsTitle: 'How to read on your own',
      steps: ['Open readmesh.github.io and type a name. It is only shown to others if you invite them.', 'Choose your file under "Start a session" (PDF, EPUB or audio, up to 100 MB).', 'Select "Create reading room" and read. Choose a fit mode and zoom, or EPUB text size.', 'Turn on Reading mode to hide the controls. Use Bookmark in the Marks tab to save your place.', 'Later, select your session under "Your sessions" and choose Resume to continue where you left off.'],
      examples: [
        ['An exam aspirant', 'A student opens a study PDF, switches on Reading mode and keeps their notes as private remarks. They invite a friend for one revision session before the exam.'],
        ['A commuter on a tablet', 'A reader opens an EPUB, sets a larger text size and bookmarks where they stopped. They resume on the same device the next day.'],
        ['A researcher', 'A researcher reads a long paper alone with highlights for themselves, then shares the same room with a colleague to discuss it.'],
      ],
      table: {
        title: 'What focused reading in ReadMesh does today',
        head: ['Feature', 'Available now?', 'Detail'],
        rows: [
          ['Read a PDF or EPUB without an account', 'Yes', 'Open the file in the browser; up to 100 MB.'],
          ['Reading mode', 'Yes', 'Hides the controls so the page uses the whole screen.'],
          ['Private marks', 'Yes', 'Highlights, bookmarks and remarks can be kept private.'],
          ['Blocking other apps and tabs', 'No', 'A web page cannot do this; use your device\'s focus settings.'],
          ['Focus timer, personal library, cross-device sync', 'No', 'Ideas for the future, not built.'],
        ],
      },
      limits: ['ReadMesh cannot stop notifications, other tabs or other apps. Use do-not-disturb or focus modes on your device.', 'There is no personal library or sync. Your session is saved in this browser only, and clearing browser data removes it.', 'A focus timer and dedicated quiet-reading rooms are not built.', 'Files are limited to 100 MB.'],
      faq: [
        ['Does it work offline?', 'ReadMesh does not promise offline use. The page needs to load from the web first.'],
        ['Does it track my reading?', 'No analytics run in the app. The home and information pages count visits, as the privacy page explains.'],
        ['Can I use it on a phone?', 'Yes. It supports pinch zoom, swipe or edge-tap page turns and a touch-friendly audio player.'],
      ],
      sources: [MDN, ['MDN: Web storage', 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API', 'how browsers keep data on your device']],
    }),
    related: ['pdf-reader', 'epub-reader', 'audiobook-player', 'read-pdf-together'],
  },
  {
    slug: 'family-reading', group: 'guide', reviewed: REVIEWED, article: true,
    title: 'Read Together Remotely: Parent-Led Family Reading Online',
    desc: 'How an adult can organise remote reading with family: share an ebook, PDF or audiobook at the same moment, use a call, and what ReadMesh does and does not do for children.',
    h1: 'Family reading from a distance', lead: 'An adult sets up the room; the family reads the same page, wherever they are.', image: 'epub-room',
    imageAlt: 'A shared EPUB open in a ReadMesh room',
    ...guide({
      q: 'How can a family read together when they live in different places?',
      answer: 'An adult opens an ebook, PDF or audiobook in ReadMesh and sends the family an invite link. Everyone opens it in a browser, with no accounts, and sees the same page. A call, built in or separate, lets people talk while the host turns the pages for everyone.',
      problem: ['Families spread across cities and countries still want shared moments, such as a grandparent reading a story or a relative listening along. A video call alone has no shared text, and mailing books or files adds delay.'],
      help: ['The adult who organises the session hosts the room and presses Present, so the page turns for everyone who follows. Anyone can stay on Own pace to look at a picture a little longer.', 'The room has a Call tab (provided by Jitsi) for voice and video, or the family can keep using whatever call app they prefer. For listening, an audiobook file the host owns plays in step across the family.'],
      stepsTitle: 'How to organise a family reading session',
      steps: ['Choose a book you have the right to share, such as a public-domain ebook or a file you own.', ...SETUP.slice(0, 3), 'Show the side panel, open the People tab, choose "Up to 5 people" and a lifetime that covers the session, then send the link to the adults who will help each relative join.', 'Start a call, then press Present and read together. Use a highlight or remark for a word or picture you want to talk about.'],
      examples: [
        ['A grandparent reading aloud', 'A parent hosts a public-domain story and a grandparent follows. They talk on a call while the parent presents each page.'],
        ['A cousin catch-up', 'Adults in two households choose a short story, read it together on the same page and use remarks for questions to ask the children afterwards.'],
        ['A family audiobook', 'A parent presents an audiobook file they own and the family listens in step, pausing for questions.'],
      ],
      table: {
        title: 'Ways to read with family far away',
        head: ['Approach', 'Same text for everyone?', 'Needs accounts?', 'Main trade-off'],
        rows: [
          ['Video call, book on camera', 'Only what the camera shows', 'Depends on the call tool', 'Small, hard to read.'],
          ['Everyone has their own copy', 'Yes, if they find the page', 'Depends', 'Coordinating pages by voice.'],
          ['ReadMesh', 'Yes when following', 'No', 'Needs a browser and a host who keeps the tab open.'],
        ],
      },
      limits: ['ReadMesh is for adults organising sessions. It has no parental controls, content filtering or monitoring, and it makes no safety claims for children.', 'Do not share invite links publicly. Anyone who receives a live link can use it until it is used up or expires.', 'The optional Call uses Jitsi, a third party, so audio and video go through its servers.', 'Only use books and audio you have the right to share. A room sends a copy of the file to each participant.', 'The host\'s tab must stay open, and files are limited to 100 MB.'],
      faq: [
        ['Is ReadMesh safe for children?', 'ReadMesh makes no safety claims for children. It has no parental controls, so an adult should organise, supervise and decide whether it suits their family.'],
        ['Do relatives need accounts?', 'No. They open the link in a browser and type a name.'],
        ['Can we listen to an audiobook together?', 'Yes, with an audio file the host owns. The host presents and everyone follows.'],
      ],
      sources: [GUT, ['Jitsi', 'https://jitsi.org/', 'the call service used by the optional Call tab']],
    }),
    related: ['book-clubs', 'audiobook-player', 'epub-reader', 'privacy'],
  },
  {
    slug: 'open-educational-resources', group: 'guide', reviewed: REVIEWED, article: true,
    title: 'Read Open Educational Resources Together Online',
    desc: 'How educators can read authorised open educational resources as a group in ReadMesh: find the file, check the licence, run the session. No integration with any repository.',
    h1: 'Reading open educational resources together', lead: 'Access to knowledge is the beginning. Shared understanding is the next step.', image: 'pdf-room',
    imageAlt: 'A PDF open in a shared ReadMesh reading room',
    ...guide({
      q: 'Can I read open educational resources together in ReadMesh?',
      answer: 'Yes, if you have the file and the right to share it with your group. Download it from its official source, check its licence, open it in ReadMesh and invite your learners. ReadMesh is not connected to any repository or learning platform; it only gives your group one shared page.',
      problem: ['Open educational resources make high-quality material available, but a download is only the start of learning. Learners still need a way to read, question and discuss the same passage together, especially at a distance.', 'Access is not the same as permission. Whether you may pass a file to a class depends on its licence or the repository\'s terms.'],
      help: ['ReadMesh acts as a collaborative reading layer. It does not store content, replace an LMS or connect to a repository. You bring a file from its official source and the room gives everyone the same page, shared notes and a place to discuss it.', 'Because there are no accounts, a group can start quickly, and the host decides who joins and for how long.'],
      stepsTitle: 'How to read an open resource with a group',
      steps: ['Identify a resource whose licence allows sharing with your group, such as one under a Creative Commons licence or in the public domain.', 'Download it from its official source rather than a third-party copy.', ...SETUP.slice(0, 3), 'Show the side panel, open the People tab, make a link for your group and send it.', 'Present each section, use remarks for questions, and use the Review tab to see what the group discussed.', 'Ask learners afterwards what worked and what did not. Your notes are the evidence for whether it suits your course.'],
      examples: [
        ['A postgraduate reading session', 'A lecturer opens a research article published under an open licence and leads a discussion in which students leave remarks.'],
        ['A library reading group', 'A library facilitator reads a public-domain text with a community group that joins from home.'],
        ['Adult distance learners', 'Distance learners enrolled in the same open course meet to read the course notes together and note questions for the tutor.'],
      ],
      table: {
        title: 'Places to find open and public-domain material',
        head: ['Source', 'What it is', 'Note'],
        rows: [
          ['OpenStax', 'Openly licensed textbooks', 'Check the licence for each book.'],
          ['Project Gutenberg', 'Public-domain ebooks', 'Terms differ by country and title.'],
          ['SWAYAM', 'Indian national platform for online courses', 'Terms vary by course.'],
          ['NPTEL', 'Course materials from Indian institutes', 'Check the usage terms.'],
          ['National Digital Library of India', 'Digital library of study material', 'Terms vary by item.'],
          ['e-PG Pathshala', 'Postgraduate e-content', 'Check the terms.'],
          ['DIKSHA', 'Indian school education platform', 'Check the terms.'],
          ['UNESCO OER', 'Information on open educational resources', 'Guidance, not a content library.'],
        ],
        note: 'ReadMesh has no integration with, affiliation with or endorsement from any of these. They are listed as places to look. Always check the licence and the official usage terms of the specific resource.',
      },
      limits: ['ReadMesh does not integrate with SWAYAM, NPTEL, e-PG Pathshala, DIKSHA, any other repository or any LMS. A future "Read Together" button is only a proposal.', 'Being publicly accessible does not mean a resource may be redistributed. A room sends a copy of the file to each participant, so check the licence first.', 'There are no accounts, rosters or attendance records.', 'Accessibility has not been audited. Check that any resource and tool you use suit your learners.', 'The host\'s tab must stay open, and files are limited to 100 MB.'],
      faq: [
        ['Which licences allow sharing a file with a class?', 'It depends on the licence. Creative Commons licences describe what is permitted; read the one on your resource, and ask the publisher if unsure.'],
        ['Can ReadMesh open a resource directly from a repository?', 'No. Download the file from its official source first, then open it in ReadMesh.'],
        ['Is ReadMesh endorsed by any of these projects?', 'No. There is no affiliation or endorsement.'],
      ],
      sources: [CC, ['UNESCO: Open educational resources', 'https://www.unesco.org/en/open-educational-resources', 'background on OER'], ['OpenStax: licence', 'https://openstax.org/license', 'an example of an openly licensed textbook publisher'], GUT, ['SWAYAM', 'https://swayam.gov.in/', 'Indian national online courses platform'], ['NPTEL', 'https://nptel.ac.in/', 'course materials from Indian institutes'], ['National Digital Library of India', 'https://ndl.iitkgp.ac.in/', 'digital library of study material'], ['e-PG Pathshala', 'https://epgp.inflibnet.ac.in/', 'postgraduate e-content'], ['DIKSHA', 'https://diksha.gov.in/', 'school education platform']],
    }),
    related: ['study-rooms', 'use-cases/education', 'classroom-reading', 'privacy'],
  },
]
