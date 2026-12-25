// Second round of guide rewrites. Each page owns ONE distinct intent (see docs/seo/strategy.md):
//   study-groups: the routine of a recurring peer group      classroom-reading: a teacher-led lesson
//   discussion-rooms: facilitating talk around a text         read-pdf-together: 60-second start and troubleshooting
//   document-review-community: open review rounds             notes-sharing: the kinds of notes and who sees them
// Facts were checked against the app on the review date. Change the date only after another check.
import { guide } from './guide-kit.mjs'

export const REVIEWED_3 = '2026-12-26'
const MDN = ['MDN: WebRTC API', 'https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API', 'the browser technology that sends the file between readers']
const WCAG = ['W3C: WCAG overview', 'https://www.w3.org/WAI/standards-guidelines/wcag/', 'the accessibility guidelines ReadMesh has not yet been audited against']
const CC = ['Creative Commons: licences', 'https://creativecommons.org/share-your-work/cclicenses/', 'what each open licence allows']
const STORAGE = ['MDN: Web Storage API', 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API', 'how a browser keeps data on your own device']

export const GUIDES_V3 = [
  {
    slug: 'study-groups', group: 'guide', reviewed: REVIEWED_3, article: true,
    title: 'Run a Peer Study Group Around One Shared Reading',
    desc: 'A repeatable routine for a recurring study group: prepare questions, meet on the same page, tick off what was discussed and send the notes afterwards. Free, no accounts.',
    h1: 'A routine for a peer study group', lead: 'Prepare, meet on the same page, close with the notes.', image: 'pdf-room',
    imageAlt: 'A study group reading a PDF with shared notes in ReadMesh',
    ...guide({
      q: 'How do we run a study group around one shared reading?',
      answer: 'Agree on one reading, let everyone leave questions as remarks beforehand, then meet in a ReadMesh room on the same page. Work through the Review tab, tick each note as discussed, and copy the list as text for the group afterwards. One person facilitates by pressing Present.',
      problem: ['A study group is a habit more than an event. The same few things go wrong each week: people arrive having read different amounts, the best questions surface halfway through and are forgotten, and nobody writes down what was settled.', 'A tool cannot fix preparation, but it can make the structure of the session cheap enough that groups actually keep to it.'],
      help: ['ReadMesh keeps the reading, the questions and the checklist in one place. Members leave remarks on the passages that puzzled them before the meeting. In the meeting, the facilitator uses Present while the group follows, and the Review tab turns the remarks into a "To discuss" list in document order.', 'Each note has a Discussed tick, so the group can see what is left. At the end, "Copy this list as text" produces a plain checklist you can paste into your group chat.'],
      stepsTitle: 'A weekly routine, step by step',
      steps: ['Choose the reading and one facilitator. The facilitator hosts: open the file, select "Create reading room", and make a link for the group in the People tab of the side panel.', 'Before the meeting, each member joins, reads at Own pace and leaves remarks on anything unclear. Use "Only me" for personal notes and leave the rest shared.', 'Start the meeting. The facilitator presses Present and the group chooses Follow, then moves through the passages with the most remarks.', 'Open the Review tab and work down "To discuss (n)". Tick "Discussed" as each point is settled. A note-taker can add a Summary of the page, a section or the document.', 'At the end, select "Copy this list as text" and send it to the group. Next week the host selects Resume under "Your sessions" and sends a new link if the old one has expired.'],
      examples: [
        ['A five-person weekly group', 'A group reading a textbook one chapter a week rotates the facilitator. Everyone posts questions during the week, and the meeting opens on the page with the most remarks.'],
        ['Exam revision', 'Four classmates share a past paper. Each leaves remarks on questions they could not solve, and the group works through them in order, ticking each as solved.'],
        ['A reading circle for a hard book', 'Members read a difficult text slowly, one section at a time, and the note-taker writes a Summary of each section so newcomers can catch up.'],
      ],
      table: {
        title: 'How groups keep track of what they studied',
        head: ['Approach', 'Questions stay with the passage?', 'Checklist of what was discussed?', 'Main trade-off'],
        rows: [
          ['Paper copies in a room', 'Yes, in the margin', 'By hand', 'Everyone must be in the same place.'],
          ['Group chat and separate files', 'No', 'No', 'Questions drift away from the text.'],
          ['Shared document with comments', 'Depends on the tool', 'Depends on the tool', 'Usually needs accounts and an upload.'],
          ['ReadMesh', 'Yes', 'Yes: "To discuss", "Discussed" and a copyable list', 'The host must keep the tab open; no accounts, rosters or file export.'],
        ],
      },
      limits: ['The host\'s tab must stay open during the meeting. If the host cannot attend, the room cannot run.', 'Notes live in the host\'s saved session. There is no account-based archive, and clearing the host\'s browser data deletes the session.', 'The list copies as plain text. There is no file export or reporting.', 'Names are whatever each member types, so you cannot verify who is who.', 'Use readings you are allowed to share with the group.'],
      faq: [
        ['How many people can a study group have?', 'Each invite link allows 1, 5 or 25 people, and the host can make more links. The host sends the file to every member, so very large groups depend on the host\'s connection.'],
        ['Can someone join late?', 'Yes, with a link that has not expired or been used up. The host can make a new one at any time.'],
        ['Do we need to be online at the same time?', 'For reading together, yes. Members can leave remarks while the host has the session open, which is useful in the days before the meeting.'],
      ],
      sources: [STORAGE, MDN],
    }),
    related: ['study-rooms', 'notes-sharing', 'classroom-reading', 'discussion-rooms'],
  },
  {
    slug: 'classroom-reading', group: 'guide', reviewed: REVIEWED_3, article: true,
    title: 'Teacher-Led Reading in the Classroom: Lesson Flow in ReadMesh',
    desc: 'A before, during and after lesson flow for reading one text with a class on shared or personal devices, with no accounts. Includes limits for schools and unsupervised use.',
    h1: 'Teacher-led reading in the classroom', lead: 'Plan the lesson around one shared page.', image: 'phone-reader',
    imageAlt: 'A ReadMesh reading view on a tablet',
    ...guide({
      q: 'How can a teacher read one text with a whole class using ReadMesh?',
      answer: 'The teacher opens the text in ReadMesh and sends the class an invite link. Students join from any browser without an account, and the teacher presses Present so everyone follows the same page. Students can add remarks as responses, and the teacher reviews them afterwards in the Review tab.',
      problem: ['In a lesson built around one text, the first minutes often go on getting everyone to the same page, and the quietest students rarely get to respond. Handouts can be lost, and a projected page cannot be read at each student\'s own pace.'],
      help: ['The teacher hosts the room from their own device. Students open the link on whatever device they have. While the teacher presents, students follow; for an independent task, a student switches to Own pace and the reading rail shows the teacher where each student is.', 'Remarks give every student a quiet way to respond, and the Review tab lists them in document order so the teacher can pick which to discuss.'],
      stepsTitle: 'A lesson flow',
      steps: ['Before the lesson: choose a text you may share with the class, open it in ReadMesh, select "Create reading room" and make a link in the side panel\'s People tab. Choose "Up to 25 people" and a lifetime that covers the lesson.', 'At the start: send the link by your usual class channel. Students type their name and join. Check the People tab to see who is in.', 'Teaching: press Present and read or explain a passage. Ask students to leave a Remark answering a question, then look at the remarks together.', 'Independent task: ask students to switch to Own pace and highlight evidence for a claim. Watch the reading rail to see who is where.', 'After the lesson: open the Review tab, tick the remarks you discussed, and use "Copy this list as text" to keep a record outside ReadMesh.'],
      examples: [
        ['A poetry lesson', 'A teacher presents a poem and asks each student to leave a remark naming one image. The class reads the remarks side by side and picks two to discuss.'],
        ['A remote lesson', 'A teacher joins students at home on a call. The text sits in the room and the teacher turns pages for everyone who follows.'],
        ['Source analysis', 'Students highlight evidence in a short document and write a Summary of the page. The teacher compares summaries.'],
      ],
      table: {
        title: 'Ways to put a class on one text',
        head: ['Approach', 'Same page for all?', 'Student responses captured?', 'Needs accounts?', 'Main trade-off'],
        rows: [
          ['Printed handouts', 'Only if told the page', 'On paper', 'No', 'Cost, loss and no live view.'],
          ['Projecting one screen', 'Yes, one view', 'Verbally', 'No', 'Students cannot read at their own pace.'],
          ['LMS file download', 'No', 'Depends on the LMS', 'Yes', 'Good for storage; not a shared reading position.'],
          ['ReadMesh', 'Yes when following', 'Remarks, highlights and Summaries', 'No', 'Teacher\'s tab must stay open; no rosters, SSO or LMS link.'],
        ],
      },
      limits: ['ReadMesh has no accounts, class rosters, attendance or LMS integration. Names are whatever students type.', 'Students\' devices must run a current browser and be able to make a peer-to-peer connection. School networks that block direct connections can prevent joining; no relay server is configured by default.', 'It is a tool for adults to organise. Follow your school\'s rules on students\' devices and online tools; ReadMesh makes no claim about suitability for children.', 'Accessibility has not been audited. Check that it suits your learners.', 'The teacher\'s tab must stay open, and files are limited to 100 MB.'],
      faq: [
        ['Do students need accounts or email addresses?', 'No. They type a name and join with the link.'],
        ['What if a student\'s device cannot join?', 'They can read the same file separately and still follow the discussion. Ask the host for a new link first, in case the old one expired.'],
        ['Can students see each other\'s remarks?', 'Remarks are shared by default. A student can tick "Only me" to keep a note private.'],
      ],
      sources: [WCAG, ['W3C: Web Accessibility Initiative', 'https://www.w3.org/WAI/', 'guidance for reviewing any tool you adopt'], MDN],
    }),
    related: ['study-rooms', 'use-cases/education', 'open-educational-resources', 'notes-sharing'],
  },
  {
    slug: 'discussion-rooms', group: 'guide', reviewed: REVIEWED_3, article: true,
    title: 'Discuss a Document Live: Facilitating a Reading Discussion',
    desc: 'Techniques for a live discussion around a shared page: anchor remarks to passages, reply in threads, use the call and keep the conversation moving. Free, no accounts.',
    h1: 'Facilitating a discussion around a text', lead: 'Keep the conversation attached to the page it is about.', image: 'pdf-room',
    imageAlt: 'Remarks and replies beside a PDF page in ReadMesh',
    ...guide({
      q: 'How can a group discuss a document while everyone looks at the same page?',
      answer: 'Open the document in ReadMesh, share an invite link and start a call. The facilitator presses Present to put everyone on the passage under discussion, and people reply to remarks left on that passage. The discussion stays attached to the text instead of drifting into a chat log.',
      problem: ['Discussions of a text tend to lose their anchor. Someone refers to "the paragraph about costs" and half the group is looking elsewhere, or a good comment in chat is separated from the sentence it was about.', 'A facilitator needs three things: a way to bring everyone to the same passage, a place for comments that stay with the text, and a little control over who is in the room.'],
      help: ['In ReadMesh a remark is pinned to a passage and can be replied to, so each thread stays beside the words it concerns. Present moves everyone to the passage, and "Go to" in the Review tab jumps to any remark.', 'The host controls who can join through limited, expiring invite links, and the host can delete remarks. A Call tab (provided by Jitsi) is built in, or you can keep using any other call tool.'],
      stepsTitle: 'How to facilitate a discussion',
      steps: ['Choose the passages beforehand and tell the group which sections you will cover.', 'Open the file, select "Create reading room", and send an invite link from the People tab. Start a call, either in the Call tab or in your usual tool.', 'Press Present and go to the first passage. Ask for responses as Remarks rather than speaking over each other.', 'Select Reply under a remark to answer it. Switch to Own pace only for quiet reading time.', 'Close by opening the Review tab: tick "Discussed" on the points you covered and note which ones are left.'],
      examples: [
        ['A community seminar', 'A community group discusses a public policy paper. The facilitator presents one section at a time, and members who cannot speak leave a remark instead.'],
        ['A technical walkthrough', 'A team discusses a specification. Replies under each remark record the decision beside the clause.'],
        ['A reading society', 'A society debates a short essay. The host keeps the invite link limited to members and cancels any unused link after the session.'],
      ],
      table: {
        title: 'Where a document discussion can happen',
        head: ['Venue', 'Comments tied to a passage?', 'Everyone on the same page?', 'Main trade-off'],
        rows: [
          ['A forum thread', 'No', 'No', 'Discussion is separate from the text.'],
          ['Video call with screen sharing', 'No', 'Yes, by watching one screen', 'Comments vanish when the call ends.'],
          ['Comments in a shared document', 'Yes', 'No', 'Usually needs accounts and an uploaded file.'],
          ['ReadMesh', 'Yes, with replies', 'Yes when following', 'No accounts, but the host must stay online and there is no persistent archive.'],
        ],
      },
      limits: ['Replies are one level deep: you reply to a remark, not to a reply.', 'Remarks are shared by default. Anyone in the room can read shared remarks, so tell people what is being kept private with "Only me".', 'The host\'s tab must stay open. There are no accounts, so names are self-chosen and unverified.', 'The optional Call uses Jitsi, so audio and video pass through Jitsi\'s servers, not the peer-to-peer connection.', 'There is no moderation toolkit beyond limited invites and the host deleting remarks.'],
      faq: [
        ['Can the host remove a remark?', 'Yes. The author can delete their own remarks, and the host can delete remarks in their room.'],
        ['Do I have to use the built-in call?', 'No. Use any call tool and keep ReadMesh for the shared text.'],
        ['Can people join and leave during the session?', 'Yes. People who have joined can come and go while the host keeps the room open.'],
      ],
      sources: [MDN, ['Jitsi', 'https://jitsi.org/', 'the call service used by the optional Call tab']],
    }),
    related: ['study-rooms', 'notes-sharing', 'document-review-community', 'book-clubs'],
  },
  {
    slug: 'read-pdf-together', group: 'guide', reviewed: REVIEWED_3, article: true,
    title: 'Read a PDF With Someone Right Now: Quick Start and Fixes',
    desc: 'The shortest path to reading a PDF with another person in ReadMesh, plus fixes for the common problems: expired links, reconnecting, large files and scanned pages.',
    h1: 'Quick start: read a PDF with someone now', lead: 'Five steps to a shared page, and what to do when something goes wrong.', image: 'pdf-room',
    imageAlt: 'A PDF open in a ReadMesh reading room',
    ...guide({
      q: 'What is the fastest way to read a PDF with someone right now?',
      answer: 'Open readmesh.github.io, type your name, choose the PDF and select "Create reading room". Show the side panel, copy the link from the People tab and send it. Your reader opens it in a browser and joins in a few seconds. Press Present if you want them to follow you.',
      problem: ['You do not need a guide to a tool you will use once. You need the short path, and a plain answer when the link does not work.'],
      help: ['The path below has no sign-up and no install. The file stays in your browser and goes straight to your reader. The table after it covers the problems people meet most, using the messages the app shows.'],
      helpTitle: 'What happens behind the scenes',
      stepsTitle: 'The five-step quick start',
      steps: ['Open readmesh.github.io and type your name.', 'Choose your PDF under "Start a session" (up to 100 MB).', 'Select "Create reading room".', 'Select "Show side panel", open the People tab, and select "Copy link".', 'Send the link. Your reader opens it, types a name and joins. Press Present to bring them to your page.'],
      examples: [
        ['Helping a colleague', 'You need a colleague to check one page of a report. You send a one-person link that expires in an hour and press Present on the page.'],
        ['Reading with a parent', 'A parent has the same PDF on their tablet. You send a link and read a letter together.'],
        ['Studying with a friend', 'Two friends open the same lecture notes, and each leaves remarks beside the slides that confuse them.'],
      ],
      table: {
        title: 'Common problems and what to try',
        head: ['What you see', 'Likely cause', 'What to try'],
        rows: [
          ['"This invite link has expired" or "has already been used"', 'The link\'s lifetime or use limit ended.', 'Ask the host for a new link. A link works for one person for 24 hours by default.'],
          ['"The host cancelled this invite link"', 'The host used "Cancel open links".', 'Ask for a new link.'],
          ['"This invite link is out of date" or "not valid"', 'The link was copied incompletely or the host\'s session changed.', 'Copy the full link again.'],
          ['"Reconnecting…" stays on screen', 'The host closed the tab, or a network is blocking the connection.', 'Ask the host to keep the tab open. Try another network.'],
          ['"Nobody is presenting yet" on Follow', 'Nobody has pressed Present.', 'Ask the host to press Present.'],
          ['"file is larger than 100 MB"', 'The file is over the limit.', 'Compress or split the PDF.'],
          ['You cannot select text to highlight', 'The PDF is a scan with no text layer.', 'Leave a remark on the page instead.'],
        ],
      },
      limits: ['The host must keep the tab open for the whole session.', 'No relay server for blocked networks is configured by default, so some strict networks cannot connect.', 'The file is sent in full before reading starts.', 'Anyone who gets a live link can use it until it is used up or expires. Send it only to the person it is for.'],
      faq: [
        ['Do I need to install anything?', 'No. Use a current browser on a computer, phone or tablet.'],
        ['Can we read the same PDF without using a call?', 'Yes. The room does not need a call. Add the optional Call tab or any other call tool if you want to talk.'],
        ['What if I only want to read it myself?', 'Create the room and read. Invite someone later, or not at all.'],
      ],
      sources: [MDN, ['MDN: RTCPeerConnection', 'https://developer.mozilla.org/en-US/docs/Web/API/RTCPeerConnection', 'why some networks block direct connections']],
    }),
    related: ['pdf-reader', 'faq', 'how-it-works', 'personal-reading'],
  },
  {
    slug: 'document-review-community', group: 'guide', reviewed: REVIEWED_3, article: true,
    title: 'Open Review Rounds: Review a Public Draft With a Community',
    desc: 'How a community or open-source group can run a live review round of a public draft: control who joins, triage remarks, record what was decided. Honest limits for strangers.',
    h1: 'Open review rounds for a community', lead: 'Run a time-boxed review of a public draft with volunteers.', image: 'epub-room',
    imageAlt: 'An EPUB under review with remarks in ReadMesh',
    ...guide({
      q: 'How can a community review a public draft together in real time?',
      answer: 'Open the draft in ReadMesh and share limited invite links with the volunteers. Reviewers leave remarks while the moderator presents each section, and the Review tab sorts remarks into "To discuss" and "Discussed". Afterwards, copy the list as text and post a summary where the community can see it.',
      problem: ['Open review of a public draft, such as documentation, a proposal or a community charter, usually happens in comment threads spread over weeks. Real-time rounds can resolve disagreements faster, but they raise a new problem: who is in the room?'],
      help: ['ReadMesh lets a moderator run a short, time-boxed round. The moderator controls how many people each link admits and how long it lasts, and can cancel unused links. Remarks stay beside the text and the Review tab keeps the agenda.', 'This page is about drafts you are happy to be read by volunteers. For private team review, see the document review tool guide.'],
      stepsTitle: 'How to run a review round',
      steps: ['Announce the round, the draft and the time. Only share a draft you own or that carries a licence allowing sharing.', 'Open the file and select "Create reading room". In the People tab, make links for "Up to 25 people" that last as long as the round. Send each link to the people you expect, not to a public channel.', 'Start the round. The moderator presses Present on the section under review and reviewers leave Remarks.', 'Work through "To discuss (n)" in the Review tab and tick each item "Discussed" when it is settled.', 'Close the round with "Cancel open links". Select "Copy this list as text" and post the outcome in your normal public channel.'],
      examples: [
        ['An open-source documentation round', 'Maintainers share a draft guide with contributors who volunteered. Remarks flag unclear steps, and the moderator records fixes in the project\'s issue tracker afterwards.'],
        ['A community charter', 'A neighbourhood group reviews a draft charter in an hour-long round and lists the clauses that need a vote.'],
        ['A translation check', 'Volunteers read a translated manual and leave remarks on awkward phrases.'],
      ],
      table: {
        title: 'Channels for reviewing an open draft',
        head: ['Channel', 'Real-time?', 'Comments tied to a passage?', 'Who can take part?', 'Main trade-off'],
        rows: [
          ['Issue tracker or pull request comments', 'No', 'Yes, in code review tools', 'Anyone with an account', 'Slow, and needs a hosting account.'],
          ['Shared document with suggestions', 'Partly', 'Yes', 'Anyone with the link or an account', 'Needs an uploaded copy.'],
          ['ReadMesh round', 'Yes', 'Yes', 'People you give a link to', 'No archive; the moderator must stay online.'],
        ],
        note: 'General comparison of approaches; features of third-party tools vary.',
      },
      limits: ['Reviewers are people you may not know, and names are self-chosen and unverified.', 'Do not post live invite links publicly. Anyone who gets one can join until it is used up or expires, and the first people to arrive take the places.', 'A round is not an archive. Record decisions somewhere durable (copy the list as text).', 'Not suitable for confidential or regulated drafts. See the document review tool guide for team review limits.', 'The moderator\'s tab must stay open.'],
      faq: [
        ['How many people can review at once?', 'Each link admits 1, 5 or 25 people, and the moderator can make several links. The moderator\'s connection sends the file to every reviewer.'],
        ['Can reviewers stay anonymous?', 'They choose their own names, but relays and STUN servers can see connection details such as IP addresses, so ReadMesh does not offer anonymity.'],
        ['Can I use it for a licensed document?', 'Check the licence permits sharing a copy with the group. Creative Commons licences describe what is allowed.'],
      ],
      sources: [CC, MDN],
    }),
    related: ['document-review-tool', 'discussion-rooms', 'use-cases/open-source', 'notes-sharing'],
  },
  {
    slug: 'notes-sharing', group: 'guide', reviewed: REVIEWED_3, article: true,
    title: 'Share Notes While You Read: Highlights, Remarks and Summaries',
    desc: 'What each kind of note in ReadMesh does, who can see it and how to switch between shared and private. Includes the Review list and how to copy it as text.',
    h1: 'Share notes while you read', lead: 'Four kinds of notes, and you choose who sees each one.', image: 'epub-room',
    imageAlt: 'The Marks panel next to an EPUB page in ReadMesh',
    ...guide({
      q: 'How do I share notes on a PDF or book with the other readers?',
      answer: 'Open the Marks tab and choose a note type: Highlight selected text, write a Remark, add a Summary or save a Bookmark. Notes are shared with the room unless you tick "Only me". Each note stays attached to the passage, and anyone can reply to a remark.',
      problem: ['Notes made on a private copy cannot help the people you are reading with, and notes sent separately lose the passage they were about. Many tools solve this with accounts and uploads.'],
      help: ['Every note is anchored to a place in the document: a highlighted quote, a page, or a moment in an audio file. Notes show in the author\'s colour, so you can see who said what at a glance.', 'You can change your mind later. A note you made can be switched between private and shared, and the Review tab collects everything into a list the group can work through.'],
      stepsTitle: 'How to add and share a note',
      steps: ['Select "Show side panel" and open the Marks tab.', 'To highlight, select text on the page and press Highlight. To comment, type in the box, choose Remark or Summary, and press Post.', 'Tick "Only me" before posting to keep a note private. Otherwise it is shared with everyone in the room.', 'To change your mind, use "Make private" or "Share with everyone" on one of your own notes.', 'To answer someone, press Reply under their remark. Open the Review tab to see all notes, and use "Copy this list as text" to take them with you.'],
      examples: [
        ['A seminar group', 'Students highlight definitions and leave remarks with questions, so the group can see which passages worry them.'],
        ['A listening club', 'Listeners use Bookmark and Remark to note moments in an audiobook, since audio has no text to highlight.'],
        ['Private study, shared question', 'A reader keeps their own summary private and shares one question for the group.'],
      ],
      table: {
        title: 'The kinds of notes',
        head: ['Note', 'What it is for', 'Works on', 'Can others reply?'],
        rows: [
          ['Highlight', 'Mark a quote you selected', 'PDF and EPUB (needs text)', 'No'],
          ['Remark', 'A comment or question on a page or passage', 'PDF, EPUB and audio', 'Yes'],
          ['Summary', 'A short summary of a page, a section or the document', 'PDF, EPUB and audio', 'No'],
          ['Bookmark', 'Save a place to return to', 'PDF, EPUB and audio', 'No'],
        ],
        note: 'Any note you made can be switched between private and shared. Highlighting needs selectable text, so it is not available for audio.',
      },
      limits: ['Notes live in the host\'s saved session. If the host clears their browser data, the notes are gone.', 'The Review tab copies as plain text. There is no PDF, Word or other file export.', 'Shared notes are visible to everyone in the room, including people who join later.', 'Replies go under a remark, one level deep.', 'A protected room discourages copying text but does not stop people writing notes down or taking screenshots.'],
      faq: [
        ['Can I delete a note?', 'You can delete your own notes. The host can delete remarks in their room.'],
        ['Does the Assistant write notes?', 'Only if you use it. Its summaries are labelled as the Assistant\'s, and it is off until you set it up.'],
        ['Are notes saved after the session?', 'In the host\'s browser, yes, so the host can resume the session. Guests do not keep a copy of other people\'s notes.'],
      ],
      sources: [STORAGE, MDN],
    }),
    related: ['annotations', 'study-groups', 'discussion-rooms', 'classroom-reading'],
  },
]
