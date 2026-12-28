export type Flashcard = { term: string; def: string; topic: string };

export const FLASHCARDS: Flashcard[] = [
  { topic: "course-overview", term: "HCI", def: "The study, design and evaluation of interactive computing systems for human use." },
  { topic: "course-overview", term: "Usability", def: "How easy, efficient and satisfying a system is for a specified user to use to reach a goal." },
  { topic: "course-overview", term: "User-Centred Design", def: "A design approach that keeps real user needs at the centre at every stage." },
  { topic: "course-overview", term: "Interaction", def: "The two-way communication between a person and a computer through input and output." },
  { topic: "course-overview", term: "UX", def: "User Experience: the overall feeling a person has while using a product." },
  { topic: "historical-evolution", term: "Batch Processing", def: "Jobs are submitted together (e.g., punched cards) and run without live user interaction." },
  { topic: "historical-evolution", term: "CLI", def: "Command-Line Interface: users type text commands at a prompt." },
  { topic: "historical-evolution", term: "GUI", def: "Graphical User Interface: windows, icons, menus and pointers (WIMP)." },
  { topic: "historical-evolution", term: "VUI", def: "Voice User Interface: users speak commands and the system responds by voice." },
  { topic: "historical-evolution", term: "BCI", def: "Brain-Computer Interface: reads brain signals to control a device." },
  { topic: "the-human", term: "Sensory Memory", def: "Very brief storage (under a second) of raw sensory input." },
  { topic: "the-human", term: "Short-Term Memory", def: "Holds about 7 ± 2 chunks of information for roughly 20–30 seconds without rehearsal." },
  { topic: "the-human", term: "Long-Term Memory", def: "Practically unlimited storage of knowledge and skills over long periods." },
  { topic: "the-human", term: "Cognitive Load", def: "The mental effort needed to process information and perform a task." },
  { topic: "the-human", term: "Slip vs Mistake", def: "A slip is a correct plan with a wrong action; a mistake is a wrong plan." },
  { topic: "the-computer", term: "Input Device", def: "Hardware that sends data from the user to the computer (keyboard, mouse, mic)." },
  { topic: "the-computer", term: "Output Device", def: "Hardware that presents results to the user (monitor, speaker, printer)." },
  { topic: "the-computer", term: "Haptic Device", def: "A device that communicates through touch, force or vibration." },
  { topic: "the-computer", term: "Capacitive Touchscreen", def: "A screen that senses a finger by changes in an electrical field." },
  { topic: "the-computer", term: "Sensor", def: "A component that measures physical quantities like light, motion or temperature." },
  { topic: "the-interaction", term: "Affordance", def: "The action possibilities that an object offers to a user." },
  { topic: "the-interaction", term: "Signifier", def: "A perceivable cue that shows where and how an action should happen." },
  { topic: "the-interaction", term: "Direct Manipulation", def: "Acting on visible objects with continuous, reversible feedback." },
  { topic: "the-interaction", term: "Feedback", def: "Information the system returns after a user action, confirming what happened." },
  { topic: "the-interaction", term: "Gesture", def: "A body movement, such as swipe or pinch, mapped to an action." },
];

export type ImportantQ = {
  type: "Definition" | "Short Answer" | "Long Answer" | "Difference" | "Diagram" | "University";
  q: string;
  a: string[];
};

export const IMPORTANT_QUESTIONS: ImportantQ[] = [
  { type: "Definition", q: "Define Human Computer Interaction (HCI).", a: ["HCI is a multidisciplinary field that studies how people interact with computers, and how to design computing systems that are usable, safe and enjoyable.", "It combines computer science, psychology, design and ergonomics."] },
  { type: "Definition", q: "Define usability.", a: ["Usability is how easily and efficiently a specified user can achieve a goal with a system, with satisfaction.", "Common attributes: learnability, efficiency, memorability, errors and satisfaction."] },
  { type: "Definition", q: "Define affordance and signifier.", a: ["Affordance: the action possibilities an object suggests (a button affords pressing).", "Signifier: a visible cue that tells the user where and how to act (an underlined link)."] },
  { type: "Definition", q: "What is sensory memory?", a: ["Sensory memory is the very brief store of raw sensory input (about 0.25–0.5 s for vision). Information not attended to is lost quickly."] },
  { type: "Definition", q: "What is a Brain-Computer Interface?", a: ["A BCI reads electrical or other signals from the brain and translates them into commands for a computer, useful for accessibility and future AR/VR control."] },
  { type: "Short Answer", q: "Why do we study HCI?", a: ["To reduce user errors, shorten training time, increase productivity and satisfaction, and make products accessible.", "Poor interfaces cause wasted time, frustration and even safety failures."] },
  { type: "Short Answer", q: "List any four objectives of HCI.", a: ["1. Make systems easy to learn.", "2. Make systems efficient and productive.", "3. Prevent and recover from errors.", "4. Make systems accessible and enjoyable."] },
  { type: "Short Answer", q: "What is Miller's Law?", a: ["Short-term memory can hold about 7 ± 2 chunks of information. Designers therefore keep menus and lists short and grouped."] },
  { type: "Short Answer", q: "Why are icons easier to recognise than text?", a: ["The visual system recognises shapes and pictures quickly, and well-known icons need no reading or recall."] },
  { type: "Short Answer", q: "What is direct manipulation? Give an example.", a: ["Direct manipulation means users act on visible objects with immediate, reversible feedback. Example: dragging a file to the trash."] },
  { type: "Long Answer", q: "Explain the three components of HCI with a diagram.", a: ["HCI has three parts: the Human (perception, memory, attention, motor skills), the Computer (input, output, processing, storage) and the Interaction (dialogue, styles, feedback) connecting them.", "Diagram: Human ⇄ Interaction ⇄ Computer, with a feedback loop from computer back to human.", "A good design balances all three parts."] },
  { type: "Long Answer", q: "Describe the historical evolution of HCI from batch processing to intelligent interfaces.", a: ["Batch processing (punched cards) had no live interaction. CLI (1960s–70s) allowed typed commands. GUI (Xerox Alto, Macintosh 1984) introduced WIMP and direct manipulation.", "Personal computing made GUIs common; the web added browser-based interfaces; mobile and touch (iPhone 2007) moved interaction to fingers; voice (Alexa, Siri) and AI interfaces adapt to users; AR, VR, MR and BCI are the future."] },
  { type: "Long Answer", q: "Explain how human memory affects interface design.", a: ["Sensory memory is brief, so important feedback must be shown promptly.", "Short-term memory holds about 7 ± 2 chunks, so menus should be short, grouped and not overcrowded.", "Long-term memory favours consistent layouts and familiar patterns, which users learn once and reuse."] },
  { type: "Difference", q: "Difference between CLI and GUI.", a: ["CLI: user types exact commands, needs memory and syntax, powerful for experts, low visual overhead.", "GUI: user recognises icons and menus, uses a pointer, easier to learn, more visual but may be slower for experts."] },
  { type: "Difference", q: "Difference between sensory memory and short-term memory.", a: ["Sensory memory: holds raw input for under a second, very large capacity.", "Short-term memory: holds about 7 ± 2 chunks for 20–30 seconds, needs attention and rehearsal to keep."] },
  { type: "Difference", q: "Difference between a slip and a mistake.", a: ["Slip: right plan, wrong action (tapping the wrong button).", "Mistake: wrong plan from the start (choosing the wrong command because of misunderstanding)."] },
  { type: "Difference", q: "Difference between input and output devices.", a: ["Input devices send data into the computer (keyboard, mouse, microphone).", "Output devices present results to the user (monitor, speaker, printer)."] },
  { type: "Diagram", q: "Draw and explain the HCI triangle.", a: ["Draw three nodes: Human at the top-left, Computer at the top-right and Interaction at the bottom, connected by arrows.", "Explain that the human acts through input devices, the computer responds through output, and interaction is the continuous loop between them."] },
  { type: "Diagram", q: "Draw the evolution timeline of interaction styles.", a: ["Draw a horizontal line with: Batch Processing → CLI → GUI → Web → Mobile/Touch → Voice → AI → AR/VR/BCI.", "Label each stage with one key development year or device."] },
  { type: "University", q: "Explain the importance of HCI in software development. (Unit 1, 8 marks)", a: ["Introduce HCI and user-centred design.", "Give reasons: reduced errors, faster learning, higher productivity, customer satisfaction, accessibility.", "Describe the design cycle: analyse users, design, prototype, evaluate, iterate.", "Conclude with an example such as an ATM or online banking."] },
  { type: "University", q: "Describe the human factors that influence interface design. (Unit 1, 8 marks)", a: ["Perception: vision, hearing, touch.", "Memory: sensory, short-term (7 ± 2 chunks), long-term.", "Attention and learning, problem solving.", "Human errors: slips and mistakes. Give design guidelines for each."] },
  { type: "University", q: "Classify the interaction styles with one example each. (Unit 1, 6 marks)", a: ["Command-line: typing commands (ls, dir).", "Menu-based: choosing from lists (restaurant menu).", "Form-based: filling fields (registration).", "Direct manipulation: drag and drop.", "Touch, voice and gesture: swipe, 'Hey Siri', pinch-to-zoom."] },
  { type: "University", q: "Describe the components of a computer system from an HCI perspective. (Unit 1, 6 marks)", a: ["Input: keyboard, mouse, touch, microphone, sensors.", "Output: display, speakers, haptic devices.", "Processing: CPU and GPU.", "Storage: RAM, SSD, HDD.", "Platforms: desktop, laptop, tablet, smartphone, wearables."] },
];
