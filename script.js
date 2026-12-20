"use strict";

const INVITATION = Object.freeze({
  couple: Object.freeze({ first: "Sharanya", second: "Rohan" }),
  occasion: "Engagement Ceremony",
  localStart: "2027-01-27T19:00:00",
  time: "7:00 PM",
  timeZone: "Asia/Kolkata",
  durationHours: 2,
  venue: Object.freeze({
    name: "DSR Paradise",
    city: "Kadapa",
    state: "Andhra Pradesh",
    country: "India",
    mapsQuery: "DSR Paradise Kadapa Andhra Pradesh"
  }),
  description: "Join us to celebrate the engagement of Sharanya & Rohan.",
  canonicalUrl: "https://sharanya-rohan.vercel.app/"
});

const TRANSLATIONS = Object.freeze({
  en: Object.freeze({
    pageTitle: "Sharanya & Rohan — Engagement Ceremony",
    pageDescription: "Sharanya & Rohan invite you to celebrate their engagement on Wednesday, 27 January 2027, at 7:00 PM at DSR Paradise, Kadapa.",
    shareDescription: "Join us to celebrate the engagement of Sharanya & Rohan.",
    languageEyebrow: "A celebration of love and new beginnings",
    languageWelcome: "Welcome to the Engagement Celebration",
    languagePrompt: "Choose your preferred language.",
    languageLabel: "Choose language",
    invitationCardAria: "Engagement invitation",
    skipPage: "Skip to event details",
    monogramLabel: "Sharanya and Rohan",
    mastheadNote: "A promise, a beginning, a lifetime",
    welcomeEyebrow: "A note from our families",
    envelopeTitle: "A special invitation<br><em>awaits you.</em>",
    blessing: "With the blessings of our families",
    greetingGeneric: "",
    guestGreeting: (name) => `Dear ${name},`,
    warmInvitation: "You are warmly invited to celebrate this beautiful occasion with us.",
    invitationMessage: "“We joyfully invite you to celebrate the beginning of our forever.”",
    cardClosing: "Your presence will make our celebration even more special.",
    placeAwaiting: "A special place awaits. Discover it inside.",
    venueTeaser: "A grand entrance awaits. Open the doors when you are ready.",
    venueReveal: "Open the grand doors",
    venueRevealed: "Welcome to DSR Paradise",
    ringBell: "Ring the welcome bell",
    bellRung: "A warm welcome awaits you at DSR Paradise.",
    continue: "Continue to the celebration",
    openingAria: "Press and hold to open your invitation",
    holdToOpen: "Press and hold to open",
    holdHint: "Keep holding until the invitation opens",
    openingHint: "Press and hold to open your invitation",
    skip: "Skip to invitation",
    welcomeCaption: "A celebration of two hearts, held close by many.",
    dayEyebrow: "The beginning of forever",
    dayTitle: "Our <em>special</em> day",
    dayIntro: "Some moments ask to be shared. This is one of ours.<br>Join us as we celebrate a new beginning.",
    calendar: "Add to Calendar",
    calendarAria: "Add Sharanya and Rohan's engagement ceremony to Google Calendar",
    countdownEyebrow: "Until the day we say yes",
    countdownTitle: "A little closer<br>to <em>always.</em>",
    countdownNote: "Every second brings us closer to a day we’ll hold forever.",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    countdownAria: (days, hours, minutes, seconds) => `${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds remaining`,
    eventNowTitle: "Our day is<br><em>here.</em>",
    eventNowNote: "Our celebration is underway. We’re so glad you’re here.",
    eventPassedTitle: "A day held<br><em>forever.</em>",
    eventPassedNote: "With grateful hearts, thank you for celebrating this beautiful beginning with us.",
    venueEyebrow: "A place for our people",
    venueTitle: "A grand welcome<br><em>awaits you.</em>",
    directions: "Get Directions",
    directionsAria: "Get Google Maps directions to DSR Paradise, Kadapa",
    venueDisplay: "DSR Paradise",
    venueLocation: "Kadapa, Andhra Pradesh, India",
    venueNote: "We look forward to welcoming you.",
    farewellEyebrow: "Held close, shared with love",
    farewellCopy: "A little love goes a long way. Share the joy with someone dear.",
    share: "Share Invitation",
    shareAria: "Share Sharanya and Rohan's engagement invitation",
    copy: "Copy invitation link",
    copied: "Invitation link copied.",
    copyError: "Copy isn’t available right now. Select and copy the page address from your browser.",
    shareError: "Sharing isn’t available right now. You can copy the invitation link instead.",
    genericShare: "You are invited to celebrate Sharanya & Rohan.",
    diyaInstruction: "Light a diya",
    diyaDone: "A light for your new beginning",
    diyaLit: "May this light bring joy and blessings.",
    blessingsButton: "Send Your Blessings",
    blessingsThanks: "Thank you for being part of our happiness. Your blessings mean so much to us.",
    downloadInvitation: "Download invitation",
    reexperience: "Re-experience",
    downloadReady: "Your invitation image is ready.",
    downloadError: "Could not create the image. Please try again.",
    footer: "Made with love · Kadapa, Andhra Pradesh", downloadCard:"Download invitation", reexperience:"Re-experience", downloadDone:"Your invitation image is ready.",
    wishLove:"Love",wishProsperity:"Prosperity",wishJoy:"Lifelong joy",hostTitle:"Guest link builder",hostGuestLabel:"Guest name",hostLanguageLabel:"Default language",hostPreviewLabel:"Personalised link",hostCopyLink:"Copy link",hostCopyMessage:"Copy WhatsApp message",soundOn:"Turn sound off",soundOff:"Turn sound on",hostCopied:"Copied to clipboard.",hostCopyError:"Could not copy. Copy manually.",whatsappInvite:(name,url)=>`Dear ${name}, you are warmly invited to Sharanya & Rohan’s engagement on Wednesday, 27 January 2027 at 7:00 PM, DSR Paradise, Kadapa. ${url}`,

  }),
  te: Object.freeze({
    pageTitle: "Sharanya & Rohan — నిశ్చితార్థ వేడుక",
    pageDescription: "Sharanya & Rohan నిశ్చితార్థ వేడుకకు మిమ్మల్ని ఆహ్వానిస్తున్నారు. బుధవారం, 27 జనవరి 2027, సాయంత్రం 7:00 PM, DSR Paradise, కడప.",
    shareDescription: "Sharanya & Rohan నిశ్చితార్థ వేడుకలో పాల్గొనండి.",
    languageEyebrow: "ప్రేమ, కొత్త ఆరంభాల వేడుక",
    languageWelcome: "నిశ్చితార్థ వేడుకకు స్వాగతం",
    languagePrompt: "మీకు నచ్చిన భాషను ఎంచుకోండి.",
    languageLabel: "భాషను ఎంచుకోండి",
    invitationCardAria: "నిశ్చితార్థ ఆహ్వానం",
    skipPage: "వేడుక వివరాలకు వెళ్లండి",
    monogramLabel: "Sharanya మరియు Rohan",
    mastheadNote: "ఒక వాగ్దానం · ఒక ఆరంభం · ఒక జీవితకాలం",
    welcomeEyebrow: "మా కుటుంబాల ఆశీస్సులతో",
    envelopeTitle: "మీ కోసం ఒక ప్రత్యేక ఆహ్వానం<br><em>ఎదురుచూస్తోంది.</em>",
    blessing: "మా కుటుంబాల ఆశీస్సులతో",
    greetingGeneric: "",
    guestGreeting: (name) => `ప్రియమైన ${name},`,
    warmInvitation: "ఈ అందమైన సందర్భాన్ని మాతో కలిసి జరుపుకోవడానికి మీకు హృదయపూర్వక ఆహ్వానం.",
    invitationMessage: "“మా కొత్త జీవిత ఆరంభాన్ని మాతో కలిసి ఆనందంగా జరుపుకోవాలని ఆహ్వానిస్తున్నాము.”",
    cardClosing: "మీ రాక మా వేడుకను మరింత ప్రత్యేకంగా మారుస్తుంది.",
    placeAwaiting: "ఒక ప్రత్యేకమైన ప్రదేశం మీ కోసం వేచి ఉంది. లోపల తెలుసుకోండి.",
    venueTeaser: "ఒక అద్భుతమైన ప్రవేశద్వారం మీ కోసం వేచి ఉంది. సిద్ధమైనప్పుడు తలుపులు తెరవండి.",
    venueReveal: "ప్రధాన ద్వారాలను తెరవండి",
    venueRevealed: "DSR Paradise కు స్వాగతం",
    ringBell: "స్వాగత గంటను మోగించండి",
    bellRung: "DSR Paradise లో మీకు హృదయపూర్వక స్వాగతం.",
    continue: "వేడుక వివరాలు చూడండి",
    openingAria: "ఆహ్వానాన్ని తెరవడానికి నొక్కి పట్టుకోండి",
    holdToOpen: "తెరవడానికి నొక్కి పట్టుకోండి",
    holdHint: "ఆహ్వానం తెరుచుకునే వరకు పట్టుకోండి",
    openingHint: "ఆహ్వానాన్ని తెరవడానికి నొక్కి పట్టుకోండి",
    skip: "ఆహ్వానాన్ని నేరుగా చూడండి",
    welcomeCaption: "అనురాగంతో కలిసిన రెండు మనసుల వేడుక.",
    dayEyebrow: "ఒక అందమైన ఆరంభం",
    dayTitle: "మా <em>ప్రత్యేకమైన</em> రోజు",
    dayIntro: "కొన్ని క్షణాలు అందరితో పంచుకోవాలనిపిస్తాయి. ఇది అలాంటి సందర్భం.<br>మా కొత్త ఆరంభాన్ని జరుపుకోవడానికి రండి.",
    calendar: "క్యాలెండర్‌లో చేర్చండి",
    calendarAria: "Sharanya మరియు Rohan నిశ్చితార్థ వేడుకను Google క్యాలెండర్‌లో చేర్చండి",
    countdownEyebrow: "మా ప్రత్యేక రోజు కోసం",
    countdownTitle: "ప్రతి క్షణం<br><em>మమ్మల్ని చేరువ చేస్తోంది.</em>",
    countdownNote: "మరచిపోలేని ఆ రోజు కోసం ప్రతి క్షణం ఎదురుచూస్తున్నాము.",
    days: "రోజులు",
    hours: "గంటలు",
    minutes: "నిమిషాలు",
    seconds: "సెకన్లు",
    countdownAria: (days, hours, minutes, seconds) => `${days} రోజులు, ${hours} గంటలు, ${minutes} నిమిషాలు, ${seconds} సెకన్లు మిగిలి ఉన్నాయి`,
    eventNowTitle: "మా వేడుక<br><em>ఇప్పుడే.</em>",
    eventNowNote: "మా వేడుక మొదలైంది. మీరు మాతో ఉండటం ఎంతో ఆనందం.",
    eventPassedTitle: "మరచిపోలేని<br><em>మధుర జ్ఞాపకం.</em>",
    eventPassedNote: "మా ఆనందంలో భాగమైనందుకు హృదయపూర్వక ధన్యవాదాలు.",
    venueEyebrow: "మనవారందరి కలయిక",
    venueTitle: "ఘన స్వాగతం<br><em>మీ కోసం.</em>",
    directions: "దారి చూపించండి",
    directionsAria: "DSR Paradise, కడపకు Google మ్యాప్స్‌లో దారి చూపించండి",
    venueDisplay: "DSR Paradise",
    venueLocation: "కడప, ఆంధ్రప్రదేశ్, భారతదేశం",
    venueNote: "మీ రాక కోసం ఎదురుచూస్తున్నాము.",
    farewellEyebrow: "మనసుకు దగ్గరగా, ప్రేమతో పంచుకుంటూ",
    farewellCopy: "ఈ ఆనందాన్ని మీ ఆత్మీయులతో కూడా పంచుకోండి.",
    share: "ఆహ్వానాన్ని పంచుకోండి",
    shareAria: "Sharanya మరియు Rohan నిశ్చితార్థ ఆహ్వానాన్ని పంచుకోండి",
    copy: "ఆహ్వాన లింక్‌ను కాపీ చేయండి",
    copied: "ఆహ్వాన లింక్ కాపీ చేయబడింది.",
    copyError: "ఇక్కడ కాపీ చేయడం సాధ్యం కాలేదు. బ్రౌజర్‌లోని పేజీ చిరునామాను కాపీ చేయండి.",
    shareError: "ప్రస్తుతం పంచుకోవడం సాధ్యం కాలేదు. ఆహ్వాన లింక్‌ను కాపీ చేయండి.",
    genericShare: "Sharanya & Rohan నిశ్చితార్థ వేడుకకు మిమ్మల్ని ఆహ్వానిస్తున్నాము.",
    diyaInstruction: "దీపాన్ని వెలిగించండి",
    diyaDone: "మీ కొత్త ఆరంభానికి వెలుగు",
    diyaLit: "ఈ వెలుగు ఆనందాన్ని, ఆశీస్సులను తీసుకురావాలి.",
    blessingsButton: "మీ ఆశీస్సులు అందించండి",
    blessingsThanks: "మా ఆనందంలో భాగమైనందుకు ధన్యవాదాలు. మీ ఆశీస్సులు మాకు ఎంతో విలువైనవి.",
    downloadInvitation: "ఆహ్వానాన్ని డౌన్‌లోడ్ చేయండి",
    reexperience: "మళ్లీ అనుభవించండి",
    downloadReady: "మీ ఆహ్వాన చిత్రం సిద్ధంగా ఉంది.",
    downloadError: "చిత్రాన్ని సృష్టించలేకపోయాము. మళ్లీ ప్రయత్నించండి.",
    footer: "ప్రేమతో · కడప, ఆంధ్రప్రదేశ్", downloadCard:"ఆహ్వాన పత్రికను డౌన్‌లోడ్ చేయండి", reexperience:"మళ్లీ అనుభవించండి", downloadDone:"మీ ఆహ్వాన చిత్రం సిద్ధంగా ఉంది.",
    wishLove:"ప్రేమ",wishProsperity:"సంపద",wishJoy:"జీవితాంతం ఆనందం",hostTitle:"అతిథి ఆహ్వాన లింక్",hostGuestLabel:"అతిథి పేరు",hostLanguageLabel:"భాష",hostPreviewLabel:"వ్యక్తిగత ఆహ్వాన లింక్",hostCopyLink:"లింక్ కాపీ చేయండి",hostCopyMessage:"WhatsApp సందేశాన్ని కాపీ చేయండి",soundOn:"శబ్దాన్ని ఆపండి",soundOff:"శబ్దాన్ని ప్రారంభించండి",hostCopied:"కాపీ చేయబడింది.",hostCopyError:"కాపీ కాలేదు. మాన్యువల్‌గా కాపీ చేయండి.",whatsappInvite:(name,url)=>`ప్రియమైన ${name}, 2027 జనవరి 27 బుధవారం సాయంత్రం 7 గంటలకు DSR Paradise, కడపలో జరిగే Sharanya & Rohan నిశ్చితార్థ వేడుకకు ఆహ్వానం. ${url}`,

  }),
  kn: Object.freeze({
    pageTitle: "Sharanya & Rohan — ನಿಶ್ಚಿತಾರ್ಥ ಸಮಾರಂಭ",
    pageDescription: "Sharanya & Rohan ಅವರ ನಿಶ್ಚಿತಾರ್ಥ ಸಮಾರಂಭಕ್ಕೆ ನಿಮ್ಮನ್ನು ಆಹ್ವಾನಿಸುತ್ತೇವೆ. ಬುಧವಾರ, 27 ಜನವರಿ 2027, ಸಂಜೆ 7:00 PM, DSR Paradise, ಕಡಪ.",
    shareDescription: "Sharanya & Rohan ಅವರ ನಿಶ್ಚಿತಾರ್ಥ ಸಮಾರಂಭದಲ್ಲಿ ನಮ್ಮೊಂದಿಗೆ ಸೇರಿ.",
    languageEyebrow: "ಪ್ರೀತಿ ಮತ್ತು ಹೊಸ ಆರಂಭಗಳ ಸಂಭ್ರಮ",
    languageWelcome: "ನಿಶ್ಚಿತಾರ್ಥ ಸಮಾರಂಭಕ್ಕೆ ಸ್ವಾಗತ",
    languagePrompt: "ನಿಮ್ಮ ಇಷ್ಟದ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    languageLabel: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    invitationCardAria: "ನಿಶ್ಚಿತಾರ್ಥದ ಆಹ್ವಾನ",
    skipPage: "ಸಮಾರಂಭದ ವಿವರಗಳಿಗೆ ತೆರಳಿ",
    monogramLabel: "Sharanya ಮತ್ತು Rohan",
    mastheadNote: "ಒಂದು ಭರವಸೆ · ಒಂದು ಆರಂಭ · ಒಂದು ಜೀವನ",
    welcomeEyebrow: "ನಮ್ಮ ಕುಟುಂಬಗಳ ಆಶೀರ್ವಾದದೊಂದಿಗೆ",
    envelopeTitle: "ನಿಮಗಾಗಿ ಒಂದು ವಿಶೇಷ ಆಹ್ವಾನ<br><em>ಕಾಯುತ್ತಿದೆ.</em>",
    blessing: "ನಮ್ಮ ಕುಟುಂಬಗಳ ಆಶೀರ್ವಾದದೊಂದಿಗೆ",
    greetingGeneric: "",
    guestGreeting: (name) => `ಪ್ರಿಯ ${name},`,
    warmInvitation: "ಈ ಸುಂದರ ಸಂದರ್ಭವನ್ನು ನಮ್ಮೊಂದಿಗೆ ಆಚರಿಸಲು ನಿಮ್ಮನ್ನು ಆತ್ಮೀಯವಾಗಿ ಆಹ್ವಾನಿಸುತ್ತೇವೆ.",
    invitationMessage: "“ನಮ್ಮ ಹೊಸ ಬದುಕಿನ ಆರಂಭವನ್ನು ನಮ್ಮೊಂದಿಗೆ ಸಂತೋಷದಿಂದ ಆಚರಿಸಲು ಆಹ್ವಾನಿಸುತ್ತೇವೆ.”",
    cardClosing: "ನಿಮ್ಮ ಆಗಮನ ನಮ್ಮ ಸಂಭ್ರಮವನ್ನು ಇನ್ನಷ್ಟು ವಿಶೇಷವಾಗಿಸುತ್ತದೆ.",
    placeAwaiting: "ಒಂದು ವಿಶೇಷ ಸ್ಥಳ ನಿಮಗಾಗಿ ಕಾಯುತ್ತಿದೆ. ಒಳಗೆ ತಿಳಿದುಕೊಳ್ಳಿ.",
    venueTeaser: "ಭವ್ಯ ಪ್ರವೇಶದ್ವಾರ ನಿಮಗಾಗಿ ಕಾಯುತ್ತಿದೆ. ಸಿದ್ಧರಾದಾಗ ಬಾಗಿಲು ತೆರೆಯಿರಿ.",
    venueReveal: "ಭವ್ಯ ಬಾಗಿಲುಗಳನ್ನು ತೆರೆಯಿರಿ",
    venueRevealed: "DSR Paradise ಗೆ ಸ್ವಾಗತ",
    ringBell: "ಸ್ವಾಗತದ ಗಂಟೆ ಬಾರಿಸಿ",
    bellRung: "DSR Paradise ನಲ್ಲಿ ನಿಮಗೆ ಆತ್ಮೀಯ ಸ್ವಾಗತ.",
    continue: "ಸಮಾರಂಭದ ವಿವರಗಳನ್ನು ನೋಡಿ",
    openingAria: "ಆಹ್ವಾನ ತೆರೆಯಲು ಒತ್ತಿ ಹಿಡಿಯಿರಿ",
    holdToOpen: "ತೆರೆಯಲು ಒತ್ತಿ ಹಿಡಿಯಿರಿ",
    holdHint: "ಆಹ್ವಾನ ತೆರೆಯುವವರೆಗೆ ಹಿಡಿದುಕೊಳ್ಳಿ",
    openingHint: "ಆಹ್ವಾನ ತೆರೆಯಲು ಒತ್ತಿ ಹಿಡಿಯಿರಿ",
    skip: "ನೇರವಾಗಿ ಆಹ್ವಾನಕ್ಕೆ ತೆರಳಿ",
    welcomeCaption: "ಪ್ರೀತಿಯಿಂದ ಒಂದಾದ ಎರಡು ಮನಗಳ ಸಂಭ್ರಮ.",
    dayEyebrow: "ಒಂದು ಸುಂದರ ಆರಂಭ",
    dayTitle: "ನಮ್ಮ <em>ವಿಶೇಷ</em> ದಿನ",
    dayIntro: "ಕೆಲವು ಕ್ಷಣಗಳನ್ನು ಎಲ್ಲರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಬೇಕು. ಇದು ಅಂತಹ ಒಂದು ಸಂದರ್ಭ.<br>ನಮ್ಮ ಹೊಸ ಆರಂಭದ ಸಂಭ್ರಮಕ್ಕೆ ಬನ್ನಿ.",
    calendar: "ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ",
    calendarAria: "Sharanya ಮತ್ತು Rohan ಅವರ ನಿಶ್ಚಿತಾರ್ಥವನ್ನು Google ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ",
    countdownEyebrow: "ನಮ್ಮ ವಿಶೇಷ ದಿನದ ನಿರೀಕ್ಷೆಯಲ್ಲಿ",
    countdownTitle: "ಪ್ರತಿ ಕ್ಷಣವೂ<br><em>ನಮ್ಮನ್ನು ಹತ್ತಿರವಾಗಿಸುತ್ತದೆ.</em>",
    countdownNote: "ಮರೆಯಲಾಗದ ಆ ದಿನಕ್ಕಾಗಿ ಪ್ರತಿಕ್ಷಣವೂ ಕಾತರದಿಂದ ಕಾಯುತ್ತಿದ್ದೇವೆ.",
    days: "ದಿನಗಳು",
    hours: "ಗಂಟೆಗಳು",
    minutes: "ನಿಮಿಷಗಳು",
    seconds: "ಸೆಕೆಂಡುಗಳು",
    countdownAria: (days, hours, minutes, seconds) => `${days} ದಿನಗಳು, ${hours} ಗಂಟೆಗಳು, ${minutes} ನಿಮಿಷಗಳು, ${seconds} ಸೆಕೆಂಡುಗಳು ಬಾಕಿ ಇವೆ`,
    eventNowTitle: "ನಮ್ಮ ಸಂಭ್ರಮ<br><em>ಈಗ ಶುರುವಾಗಿದೆ.</em>",
    eventNowNote: "ನಮ್ಮ ಸಂಭ್ರಮ ಆರಂಭವಾಗಿದೆ. ನೀವು ನಮ್ಮೊಂದಿಗಿರುವುದು ಸಂತಸ.",
    eventPassedTitle: "ಮರೆಯಲಾಗದ<br><em>ಮಧುರ ನೆನಪು.</em>",
    eventPassedNote: "ನಮ್ಮ ಸಂಭ್ರಮದಲ್ಲಿ ಪಾಲ್ಗೊಂಡಿದ್ದಕ್ಕಾಗಿ ಹೃತ್ಪೂರ್ವಕ ಧನ್ಯವಾದಗಳು.",
    venueEyebrow: "ನಮ್ಮ ಆತ್ಮೀಯರೊಂದಿಗೆ",
    venueTitle: "ಭವ್ಯ ಸ್ವಾಗತ<br><em>ನಿಮಗಾಗಿ.</em>",
    directions: "ದಾರಿ ನೋಡಿ",
    directionsAria: "DSR Paradise, ಕಡಪಕ್ಕೆ Google Maps ದಾರಿ ನೋಡಿ",
    venueDisplay: "DSR Paradise",
    venueLocation: "ಕಡಪ, ಆಂಧ್ರಪ್ರದೇಶ, ಭಾರತ",
    venueNote: "ನಿಮ್ಮ ಆಗಮನಕ್ಕಾಗಿ ಕಾಯುತ್ತಿದ್ದೇವೆ.",
    farewellEyebrow: "ಪ್ರೀತಿಯಿಂದ ಹಂಚಿಕೊಂಡ ಸಂತಸ",
    farewellCopy: "ಈ ಸಂತಸದ ಸುದ್ದಿಯನ್ನು ನಿಮ್ಮ ಆತ್ಮೀಯರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಿ.",
    share: "ಆಹ್ವಾನ ಹಂಚಿಕೊಳ್ಳಿ",
    shareAria: "Sharanya ಮತ್ತು Rohan ಅವರ ನಿಶ್ಚಿತಾರ್ಥದ ಆಹ್ವಾನ ಹಂಚಿಕೊಳ್ಳಿ",
    copy: "ಆಹ್ವಾನದ ಲಿಂಕ್ ನಕಲಿಸಿ",
    copied: "ಆಹ್ವಾನದ ಲಿಂಕ್ ನಕಲಾಗಿದೆ.",
    copyError: "ಇಲ್ಲಿ ನಕಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬ್ರೌಸರ್‌ನಲ್ಲಿರುವ ಪುಟದ ವಿಳಾಸ ನಕಲಿಸಿ.",
    shareError: "ಈಗ ಹಂಚಿಕೊಳ್ಳಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಆಹ್ವಾನದ ಲಿಂಕ್ ನಕಲಿಸಿ.",
    genericShare: "Sharanya & Rohan ಅವರ ನಿಶ್ಚಿತಾರ್ಥಕ್ಕೆ ನಿಮ್ಮನ್ನು ಆಹ್ವಾನಿಸುತ್ತೇವೆ.",
    diyaInstruction: "ದೀಪವನ್ನು ಬೆಳಗಿಸಿ",
    diyaDone: "ನಿಮ್ಮ ಹೊಸ ಆರಂಭಕ್ಕೆ ಒಂದು ಬೆಳಕು",
    diyaLit: "ಈ ಬೆಳಕು ಸಂತೋಷ ಮತ್ತು ಆಶೀರ್ವಾದ ತರಲಿ.",
    blessingsButton: "ನಿಮ್ಮ ಆಶೀರ್ವಾದ ನೀಡಿ",
    blessingsThanks: "ನಮ್ಮ ಸಂತೋಷದಲ್ಲಿ ಭಾಗಿಯಾದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಆಶೀರ್ವಾದ ನಮಗೆ ಬಹಳ ಅಮೂಲ್ಯ.",
    downloadInvitation: "ಆಹ್ವಾನ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    reexperience: "ಮತ್ತೆ ಅನುಭವಿಸಿ",
    downloadReady: "ನಿಮ್ಮ ಆಹ್ವಾನದ ಚಿತ್ರ ಸಿದ್ಧವಾಗಿದೆ.",
    downloadError: "ಚಿತ್ರವನ್ನು ರಚಿಸಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    footer: "ಪ್ರೀತಿಯಿಂದ · ಕಡಪ, ಆಂಧ್ರಪ್ರದೇಶ", downloadCard:"ಆಮಂತ್ರಣ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ", reexperience:"ಮತ್ತೆ ಅನುಭವಿಸಿ", downloadDone:"ನಿಮ್ಮ ಆಮಂತ್ರಣ ಚಿತ್ರ ಸಿದ್ಧವಾಗಿದೆ.",
    wishLove:"ಪ್ರೀತಿ",wishProsperity:"ಸಮೃದ್ಧಿ",wishJoy:"ಜೀವಮಾನ ಸಂತೋಷ",hostTitle:"ಅತಿಥಿ ಆಹ್ವಾನ ಲಿಂಕ್",hostGuestLabel:"ಅತಿಥಿಯ ಹೆಸರು",hostLanguageLabel:"ಭಾಷೆ",hostPreviewLabel:"ವೈಯಕ್ತಿಕ ಆಹ್ವಾನ ಲಿಂಕ್",hostCopyLink:"ಲಿಂಕ್ ನಕಲಿಸಿ",hostCopyMessage:"WhatsApp ಸಂದೇಶ ನಕಲಿಸಿ",soundOn:"ಧ್ವನಿ ಆಫ್ ಮಾಡಿ",soundOff:"ಧ್ವನಿ ಆನ್ ಮಾಡಿ",hostCopied:"ನಕಲಿಸಲಾಗಿದೆ.",hostCopyError:"ನಕಲಿಸಲಾಗಲಿಲ್ಲ. ಕೈಯಾರೆ ನಕಲಿಸಿ.",whatsappInvite:(name,url)=>`ಪ್ರಿಯ ${name}, 2027 ಜನವರಿ 27 ಬುಧವಾರ ಸಂಜೆ 7 ಗಂಟೆಗೆ DSR Paradise, ಕಡಪದಲ್ಲಿ ನಡೆಯುವ Sharanya & Rohan ನಿಶ್ಚಿತಾರ್ಥಕ್ಕೆ ಆಹ್ವಾನ. ${url}`,

  })
});

const EVENT_DATE_PARTS = Object.freeze({ year: 2027, month: 1, day: 27 });
const $ = (selector) => document.querySelector(selector);
const page = $("#page");
const ribbon = $("#ribbon-control");
const celebration = $("#celebration");
const languageGate = $("#language-gate");
const eventStart = zonedDateTimeToUtc(INVITATION.localStart, INVITATION.timeZone);
const eventEnd = zonedDateTimeToUtc(addLocalHours(INVITATION.localStart, INVITATION.durationHours), INVITATION.timeZone);
const fullVenue = [
  INVITATION.venue.name,
  INVITATION.venue.city,
  INVITATION.venue.state,
  INVITATION.venue.country
].join(", ");
const languageSelect = $("#language-select");
const shareStatus = $("#share-status");

document.body.classList.add("is-sealed");
let shareStatusKey = "";
let openingComplete;

function zonedDateTimeToUtc(localDateTime, timeZone) {
  const [date, time] = localDateTime.split("T");
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute, second = "0"] = time.split(":").map(Number);
  const desiredUtc = Date.UTC(year, month - 1, day, hour, minute, second);
  let timestamp = desiredUtc;

  for (let iteration = 0; iteration < 3; iteration += 1) {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }).formatToParts(timestamp);
    const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
    const representedUtc = Date.UTC(
      Number(values.year),
      Number(values.month) - 1,
      Number(values.day),
      Number(values.hour),
      Number(values.minute),
      Number(values.second)
    );
    const offset = representedUtc - timestamp;
    const corrected = desiredUtc - offset;
    if (corrected === timestamp) break;
    timestamp = corrected;
  }

  return new Date(timestamp);
}

function addLocalHours(localDateTime, hours) {
  const [date, time] = localDateTime.split("T");
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute, second = 0] = time.split(":").map(Number);
  const next = new Date(Date.UTC(year, month - 1, day, hour + hours, minute, second));
  const pad = (value) => String(value).padStart(2, "0");
  return `${next.getUTCFullYear()}-${pad(next.getUTCMonth() + 1)}-${pad(next.getUTCDate())}T${pad(next.getUTCHours())}:${pad(next.getUTCMinutes())}:${pad(next.getUTCSeconds())}`;
}

function getGuestName() {
  const rawName = new URLSearchParams(window.location.search).get("to");
  if (!rawName) return "";
  return Array.from(rawName.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim())
    .slice(0, 80)
    .join("");
}

const guestName = getGuestName();

function currentLanguage() {
  const params = new URLSearchParams(window.location.search);
  const requested = params.get("lang");
  if (Object.hasOwn(TRANSLATIONS, requested)) return requested;

  try {
    const saved = window.sessionStorage.getItem("invitation-language");
    if (Object.hasOwn(TRANSLATIONS, saved)) return saved;
  } catch {
    // The page can still use its English default when storage is disabled.
  }
  return "en";
}

let language = currentLanguage();
let countdownInterval;
let lastCountdown = "";
let countdownState = "upcoming";
let opened = false;
let dragged = false;
let pointerStart;

function ensureLanguageFont(nextLanguage) {
  if (nextLanguage === "te") {
    return document.fonts.load('400 18px "Noto Sans Telugu"', "తెలుగు ఆహ్వానం");
  }
  if (nextLanguage === "kn") {
    return document.fonts.load('400 18px "Noto Sans Kannada"', "ಕನ್ನಡ ಆಹ್ವಾನ");
  }
  return Promise.resolve();
}

function languageWasChosen() {
  try {
    return window.sessionStorage.getItem("invitation-language-selected") === "yes";
  } catch {
    return false;
  }
}

function setLocalizedHtml(element, html) {
  element.innerHTML = html;
}

function formatEventDate(locale) {
  const localeTag = locale === "te" ? "te-IN-u-ca-gregory" :
    locale === "kn" ? "kn-IN-u-ca-gregory" : "en-GB";
  return new Intl.DateTimeFormat(localeTag, {
    timeZone: INVITATION.timeZone,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(eventStart);
}

function formatLocalCalendarDate(date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: INVITATION.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}${values.month}${values.day}T${values.hour}${values.minute}00`;
}

function updateCalendarAndDirections() {
  const calendarUrl = new URL("https://calendar.google.com/calendar/render");
  calendarUrl.searchParams.set("action", "TEMPLATE");
  calendarUrl.searchParams.set("text", "Engagement Ceremony — Sharanya & Rohan");
  calendarUrl.searchParams.set(
    "dates",
    `${formatLocalCalendarDate(eventStart)}/${formatLocalCalendarDate(eventEnd)}`
  );
  calendarUrl.searchParams.set("details", INVITATION.description);
  calendarUrl.searchParams.set("location", fullVenue);
  calendarUrl.searchParams.set("ctz", INVITATION.timeZone);
  $("#calendar-link").href = calendarUrl.toString();

  $("#directions-link").href =
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(INVITATION.venue.mapsQuery).replaceAll("%20", "+")}`;
}

function renderLanguage(nextLanguage, { updateUrl = false } = {}) {
  language = Object.hasOwn(TRANSLATIONS, nextLanguage) ? nextLanguage : "en";
  const copy = TRANSLATIONS[language];
  refreshSound();
  const html = document.documentElement;
  html.lang = language;
  document.title = copy.pageTitle;
  document.querySelector('meta[name="description"]').content = copy.pageDescription;
  document.querySelector('meta[property="og:title"]').content = copy.pageTitle;
  document.querySelector('meta[property="og:description"]').content = copy.pageDescription;
  document.querySelector('meta[property="og:url"]').content = INVITATION.canonicalUrl;
  document.querySelector('link[rel="canonical"]').href = INVITATION.canonicalUrl;

  for (const element of document.querySelectorAll("[data-i18n]")) {
    const value = copy[element.dataset.i18n];
    if (typeof value === "string") setLocalizedHtml(element, value);
  }
  const diyaLabel = $("#diya-button .diya-label");
  diyaLabel.textContent = $("#diya-button").getAttribute("aria-pressed") === "true" ? copy.diyaDone : copy.diyaInstruction;

  document.querySelectorAll("[data-language-choice]").forEach((button) => {
    const selected = button.dataset.languageChoice === language;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  
  $("#skip-to-celebration").textContent = copy.skipPage;
  $(".monogram").setAttribute("aria-label", copy.monogramLabel);
  languageSelect.setAttribute("aria-label", copy.languageLabel);
  $("#invitation-card").setAttribute("aria-label", copy.invitationCardAria);
  $("#hold-open-control").setAttribute("aria-label", copy.openingAria);
  $("#calendar-link").setAttribute("aria-label", copy.calendarAria);
  $("#directions-link").setAttribute("aria-label", copy.directionsAria);
  $("#share-button").setAttribute("aria-label", copy.shareAria);
  $("#date-weekday").textContent = new Intl.DateTimeFormat(
    language === "te" ? "te-IN-u-ca-gregory" : language === "kn" ? "kn-IN-u-ca-gregory" : "en-GB",
    { timeZone: INVITATION.timeZone, weekday: "long" }
  ).format(eventStart);
  $("#date-day").textContent = new Intl.NumberFormat(language === "en" ? "en-GB" : `${language}-IN`, {
    useGrouping: false
  }).format(EVENT_DATE_PARTS.day);
  $("#date-month").textContent = new Intl.DateTimeFormat(language === "te" ? "te-IN-u-ca-gregory" : language === "kn" ? "kn-IN-u-ca-gregory" : "en-GB", {
    timeZone: INVITATION.timeZone,
    month: "long"
  }).format(eventStart);
  $("#date-year").textContent = new Intl.NumberFormat(language === "en" ? "en-GB" : `${language}-IN`, {
    useGrouping: false
  }).format(EVENT_DATE_PARTS.year);
  $("#occasion-label").textContent = language === "en" ? INVITATION.occasion :
    language === "te" ? "నిశ్చితార్థ వేడుక" : "ನಿಶ್ಚಿತಾರ್ಥ ಸಮಾರಂಭ";
  $("#card-date").textContent = formatEventDate(language);
  $("#card-event").textContent = language === "en" ? INVITATION.occasion :
    language === "te" ? "నిశ్చితార్థ వేడుక" : "ನಿಶ್ಚಿತಾರ್ಥ ಸಮಾರಂಭ";
  $("#card-time").textContent = INVITATION.time;
  $("#venue-door-name").textContent = copy.venueDisplay;
  $("#venue-door-address").textContent = copy.venueLocation;
  $("#directions-link").innerHTML = `${copy.directions} <span aria-hidden="true">↗</span>`;

  const greeting = guestName ? copy.guestGreeting(guestName) : copy.greetingGeneric;
  $("#guest-greeting").textContent = greeting;
  $("#guest-greeting").setAttribute("aria-label", greeting.replace("\n", " "));

  if (language === "en") {
    $("#rohan-name").textContent = INVITATION.couple.second;
    $("#couple-ampersand").textContent = "&";
    $("#farewell-ampersand").textContent = "&";
    $("#farewell-rohan").textContent = INVITATION.couple.second;
  } else {
    $("#rohan-name").textContent = INVITATION.couple.second;
    $("#couple-ampersand").textContent = "&";
    $("#farewell-ampersand").textContent = "&";
    $("#farewell-rohan").textContent = INVITATION.couple.second;
  }

  if (lastCountdown && countdownState === "upcoming") {
    const [days, hours, minutes, seconds] = lastCountdown.split(":");
    $("#countdown").setAttribute("aria-label", copy.countdownAria(days, hours, minutes, seconds));
  } else if (countdownState === "ongoing") {
    $("#countdown").setAttribute("aria-label", copy.eventNowNote);
  } else if (countdownState === "passed") {
    $("#countdown").setAttribute("aria-label", copy.eventPassedNote);
  } else {
    $("#countdown").setAttribute("aria-label", copy.countdownNote);
  }

  try {
    window.sessionStorage.setItem("invitation-language", language);
  } catch {
    // URL state keeps the selected language shareable when session storage is disabled.
  }
  if (shareStatusKey) shareStatus.textContent = copy[shareStatusKey];
  languageSelect.value = language;
  if (updateUrl) {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("lang", language);
    if (guestName) nextUrl.searchParams.set("to", guestName);
    else nextUrl.searchParams.delete("to");
    window.history.replaceState({}, "", nextUrl);
  }
  updateCalendarAndDirections();
}

function updateCountdown() {
  const now = Date.now();
  const remaining = eventStart.getTime() - now;
  const copy = TRANSLATIONS[language];
  const values = {};
  const state = remaining > 0 ? "upcoming" : now < eventEnd.getTime() ? "ongoing" : "passed";
  if (remaining > 0) {
    const totalSeconds = Math.floor(remaining / 1000);
    values.days = String(Math.floor(totalSeconds / 86400)).padStart(2, "0");
    values.hours = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0");
    values.minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    values.seconds = String(totalSeconds % 60).padStart(2, "0");
    setLocalizedHtml($("#countdown-title"), copy.countdownTitle);
    $("#countdown-note").textContent = copy.countdownNote;
  } else {
    Object.assign(values, { days: "00", hours: "00", minutes: "00", seconds: "00" });
    if (now < eventEnd.getTime()) {
      setLocalizedHtml($("#countdown-title"), copy.eventNowTitle);
      $("#countdown-note").textContent = copy.eventNowNote;
    } else {
      setLocalizedHtml($("#countdown-title"), copy.eventPassedTitle);
      $("#countdown-note").textContent = copy.eventPassedNote;
    }
  }

  const currentCountdown = Object.values(values).join(":");
  for (const [unit, value] of Object.entries(values)) {
    const number = $(`#${unit}`);
    if (number.textContent !== value) {
      number.textContent = value;
      number.classList.remove("is-changing");
      void number.offsetWidth;
      number.classList.add("is-changing");
    }
  }
  if (currentCountdown !== lastCountdown || state !== countdownState) {
    const countdownLabel = state === "upcoming"
      ? copy.countdownAria(values.days, values.hours, values.minutes, values.seconds)
      : state === "ongoing" ? copy.eventNowNote : copy.eventPassedNote;
    $("#countdown").setAttribute("aria-label", countdownLabel);
    lastCountdown = currentCountdown;
    countdownState = state;
  }
  if (state === "passed" && countdownInterval) {
    window.clearInterval(countdownInterval);
    countdownInterval = undefined;
  }
}

function createOpeningBurst() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const host = $(".welcome");
  const halo = document.createElement("span");
  halo.className = "opening-halo";
  halo.setAttribute("aria-hidden", "true");
  host.append(halo);
  window.setTimeout(() => halo.remove(), 1500);
  for (let index = 0; index < 24; index += 1) {
    const angle = (index / 24) * Math.PI * 2;
    const distance = 92 + (index % 4) * 24;
    const petal = document.createElement("span");
    petal.className = "opening-petal";
    petal.setAttribute("aria-hidden", "true");
    petal.style.setProperty("--dx", `${Math.round(Math.cos(angle) * distance)}px`);
    petal.style.setProperty("--dy", `${Math.round(Math.sin(angle) * distance)}px`);
    petal.style.setProperty("--turn", `${index * 31}deg`);
    petal.style.setProperty("--delay", `${(index % 6) * 22}ms`);
    host.append(petal);
    window.setTimeout(() => petal.remove(), 2300);
  }
}

function openInvitation(focusCard = true) {
  if (opened) return openingComplete || Promise.resolve();
  opened = true;
  const holdControl = document.querySelector("#hold-open-control");
  if (holdControl) holdControl.disabled = true;
  document.body.classList.remove("is-sealed");
  createOpeningBurst();
  page.classList.add("is-opening");
  openingComplete = new Promise((resolve) => {
    const finish = () => {
      if (page.classList.contains("is-open")) return;
      page.classList.remove("page--sealed", "is-opening");
      page.classList.add("is-open");
      celebration.inert = false;
      $("#invitation-card").inert = false;
      const openingControls = $(".opening-controls");
      openingControls.inert = true;
      openingControls.setAttribute("aria-hidden", "true");
      if (focusCard) $("#invitation-card").focus({ preventScroll: true });
      resolve();
    };
    const onTransition = (event) => {
      if (event.target !== $("#invitation-card") || event.propertyName !== "opacity") return;
      $("#invitation-card").removeEventListener("transitionend", onTransition);
      finish();
    };
    $("#invitation-card").addEventListener("transitionend", onTransition);
    window.setTimeout(() => {
      $("#invitation-card").removeEventListener("transitionend", onTransition);
      finish();
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 520);
  });
  return openingComplete;
}

let languageSelectionInProgress = false;
async function selectLanguage(nextLanguage) {
  if (languageSelectionInProgress) return;
  languageSelectionInProgress = true;
  document.querySelectorAll("[data-language-choice]").forEach((button) => {
    button.disabled = true;
  });
  try { await ensureLanguageFont(nextLanguage); } catch (error) {
    // A font download failure must never trap guests on the language gate.
    console.warn("Optional language font could not be loaded.", error);
  }
  renderLanguage(nextLanguage, { updateUrl: true });
  try {
    window.sessionStorage.setItem("invitation-language-selected", "yes");
  } catch {
    // The current selection still applies when storage is disabled.
  }
  document.body.classList.add("language-selected");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Hide the gate after its fade; keep a hard fallback if animation events are interrupted.
  window.setTimeout(() => {
    languageGate.hidden = true;
    ribbon.focus({ preventScroll: true });
  }, reducedMotion ? 0 : 650);
}

function buildInvitationUrl() {
  const url = new URL(window.location.href);
  url.hash = "";
  url.searchParams.set("lang", language);
  if (guestName) url.searchParams.set("to", guestName);
  else url.searchParams.delete("to");
  return url.toString();
}

function showShareStatus(messageKey) {
  shareStatusKey = messageKey;
  shareStatus.textContent = TRANSLATIONS[language][messageKey];
}

async function copyInvitationLink() {
  try {
    const url = buildInvitationUrl();
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
    } else {
      const field = document.createElement("textarea");
      field.value = url;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.append(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("Copy command was unsuccessful.");
    }
    showShareStatus("copied");
  } catch {
    showShareStatus("copyError");
  }
}

function initScrollReveal() {
  const sections = document.querySelectorAll(".chapter, .countdown-inner, .venue-art, .venue-copy, .farewell");
  if (!("IntersectionObserver" in window)) {
    sections.forEach((section) => section.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });
  sections.forEach((section) => {
    section.classList.add("reveal-on-scroll");
    observer.observe(section);
  });
}

languageSelect.addEventListener("change", async () => {
  await ensureLanguageFont(languageSelect.value);
  renderLanguage(languageSelect.value, { updateUrl: true });
  updateCountdown();
});
document.querySelectorAll("[data-language-choice]").forEach((button) => {
  button.addEventListener("click", () => selectLanguage(button.dataset.languageChoice));
});
function scrollToChapter(target) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mastheadHeight = $(".masthead").getBoundingClientRect().height;
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - mastheadHeight - 12);
  target.querySelector("h2")?.focus({ preventScroll: true });
  window.requestAnimationFrame(() => {
    window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
  });
}

$("#card-continue").addEventListener("click", (event) => {
  event.preventDefault();
  scrollToChapter($("#our-day"));
});


$("#skip-to-celebration").addEventListener("click", async (event) => {
  event.preventDefault();
  if (!document.body.classList.contains("language-selected")) {
    $("#language-title").focus();
    return;
  }
  if (opened) {
    scrollToChapter($("#our-day"));
    return;
  }
  await openInvitation(false);
  scrollToChapter($("#our-day"));
});
const holdOpenControl = $("#hold-open-control");
let holdTimer;
let holdPointerId;
let holdStarted = false;
const HOLD_DURATION = 1100;
function cancelHold() {
  if (holdTimer) window.clearTimeout(holdTimer);
  holdTimer = undefined;
  holdPointerId = undefined;
  holdStarted = false;
  holdOpenControl.classList.remove("is-holding");
  holdOpenControl.style.setProperty("--hold-progress", "0");
  holdOpenControl.setAttribute("aria-pressed", "false");
}
holdOpenControl.addEventListener("pointerdown", (event) => {
  if (opened || holdStarted) return;
  event.preventDefault();
  holdStarted = true;
  holdPointerId = event.pointerId;
  holdOpenControl.setPointerCapture(event.pointerId);
  holdOpenControl.classList.add("is-holding");
  holdOpenControl.style.setProperty("--hold-progress", "1");
  holdOpenControl.setAttribute("aria-pressed", "true");
  holdTimer = window.setTimeout(() => {
    holdTimer = undefined;
    holdOpenControl.classList.add("is-complete");
    holdOpenControl.classList.remove("is-holding");
    holdOpenControl.disabled = true;
    holdOpenControl.setAttribute("aria-label", "Invitation opening");
    openInvitation();
    holdPointerId = undefined;
    holdStarted = false;
  }, HOLD_DURATION);
});
holdOpenControl.addEventListener("pointerup", (event) => {
  if (holdPointerId === event.pointerId && holdTimer) cancelHold();
});
holdOpenControl.addEventListener("pointercancel", cancelHold);
holdOpenControl.addEventListener("lostpointercapture", () => {
  if (holdTimer) cancelHold();
});
holdOpenControl.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && !event.repeat && !opened) {
    event.preventDefault();
    holdOpenControl.classList.add("is-complete");
    openInvitation();
  }
});

const diyaButton = $("#diya-button");
const diyaStatus = $("#diya-status");
const blessingsButton = $("#blessings-button");
const blessingsStatus = $("#blessings-status");

diyaButton.addEventListener("click", () => {
  if (diyaButton.getAttribute("aria-pressed") === "true") return;
  diyaButton.setAttribute("aria-pressed", "true");
  playCeremonialChime("diya");
  diyaButton.classList.add("is-lit");
  diyaButton.querySelector(".diya-label").textContent = TRANSLATIONS[language].diyaDone;
  diyaStatus.textContent = TRANSLATIONS[language].diyaLit;
  const dateReveal = $("#date-reveal");
  dateReveal.hidden = false;
  dateReveal.classList.add("is-revealed");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Bring the newly revealed date and calendar into view on small screens.
  window.setTimeout(() => {
    const mastheadHeight = $(".masthead").getBoundingClientRect().height;
    const revealTop = dateReveal.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: Math.max(0, revealTop - mastheadHeight - 24),
      behavior: reducedMotion ? "auto" : "smooth"
    });
  }, reducedMotion ? 0 : 180);
  if (!reducedMotion) {
    for (let index = 0; index < 14; index += 1) {
      const spark = document.createElement("span");
      spark.className = "diya-spark";
      spark.setAttribute("aria-hidden", "true");
      spark.style.setProperty("--spark-angle", `${index * (360 / 14)}deg`);
      spark.style.setProperty("--spark-distance", `${42 + (index % 3) * 12}px`);
      diyaButton.append(spark);
      window.setTimeout(() => spark.remove(), 1500);
    }
  }
});

let blessingCooldown = false;
function launchBlessing(kind) {
 if (blessingCooldown) return;
 blessingCooldown = true;
 blessingsButton.classList.add("is-celebrating");
 blessingsStatus.textContent = kind ? TRANSLATIONS[language][kind] : TRANSLATIONS[language].blessingsThanks;
 playCeremonialChime("blessing");
 try { if (!matchMedia("(prefers-reduced-motion: reduce)").matches && navigator.vibrate) navigator.vibrate(18); } catch {}
 if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const host = blessingsButton.closest(".farewell");
  for(let i=0;i<16;i++){const p=document.createElement("span");p.className=i%4===0?"blessing-lantern":"blessing-petal";p.setAttribute("aria-hidden","true");p.style.setProperty("--dx",((i-8)*15)+"px");p.style.setProperty("--angle",(i*23)+"deg");p.style.setProperty("--float-delay",(i%5*65)+"ms");host.append(p);setTimeout(()=>p.remove(),3200);}
 }
 setTimeout(()=>{blessingCooldown=false;blessingsButton.classList.remove("is-celebrating");},1250);
}
blessingsButton.addEventListener("click",()=>launchBlessing());
document.querySelectorAll("[data-wish]").forEach(b=>b.addEventListener("click",()=>launchBlessing(b.dataset.wish==="love"?"wishLove":b.dataset.wish==="prosperity"?"wishProsperity":"wishJoy")));


$("#venue-reveal-button").addEventListener("click", () => {
  const button = $("#venue-reveal-button");
  const details = $("#venue-details");
  const section = $("#venue");
  if (button.disabled) return;
  button.disabled = true;
  button.classList.add("is-unveiling");
  playCeremonialChime("doors");
  section.classList.add("is-unveiling");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealDelay = reducedMotion ? 0 : 2050;
  if (!reducedMotion) {
    const host = $("#door-sparkles");
    for (let index = 0; index < 28; index += 1) {
      const spark = document.createElement("i");
      spark.className = "door-spark";
      spark.style.setProperty("--spark-x", `${(index * 37) % 100}%`);
      spark.style.setProperty("--spark-delay", `${(index % 9) * 85}ms`);
      spark.style.setProperty("--spark-rise", `${34 + (index % 5) * 17}px`);
      host.append(spark);
      window.setTimeout(() => spark.remove(), 2600);
    }
  }
  window.setTimeout(() => {
    details.hidden = false;
    details.classList.add("is-revealed");
    button.hidden = true;
    $("#venue-title").focus({ preventScroll: true });
  }, revealDelay);
});

$("#welcome-bell-button").addEventListener("click", () => {
  const button = $("#welcome-bell-button");
  if (button.classList.contains("is-rung")) return;
  button.classList.add("is-rung");
  playCeremonialChime("bell");
  $("#bell-status").textContent = TRANSLATIONS[language].bellRung;
  const section = $("#venue");
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (let index = 0; index < 16; index += 1) {
      const petal = document.createElement("i");
      petal.className = "bell-petal";
      const angle = index * Math.PI / 8;
      petal.style.setProperty("--petal-dx", `${Math.cos(angle) * 120}px`);
      petal.style.setProperty("--petal-dy", `${Math.sin(angle) * 95 + 70}px`);
      section.append(petal);
      window.setTimeout(() => petal.remove(), 2300);
    }
  }
});



function safeSvgText(value){return String(value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function downloadInvitationArtwork(){
 const date=new Intl.DateTimeFormat(language==="te"?"te-IN":language==="kn"?"kn-IN":"en-GB",{timeZone:INVITATION.timeZone,weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(eventStart);
 const labels=language==="te"?["నిశ్చితార్థ వేడుక",["మా కుటుంబాల ఆశీస్సులతో","మిమ్మల్ని హృదయపూర్వకంగా ఆహ్వానిస్తున్నాము."],"సాయంత్రం 7:00","వేదిక","కడప, ఆంధ్రప్రదేశ్, భారతదేశం"]:language==="kn"?["ನಿಶ್ಚಿತಾರ್ಥ ಸಮಾರಂಭ",["ನಮ್ಮ ಕುಟುಂಬಗಳ ಆಶೀರ್ವಾದದೊಂದಿಗೆ","ನಿಮ್ಮನ್ನು ಆತ್ಮೀಯವಾಗಿ ಆಹ್ವಾನಿಸುತ್ತೇವೆ."],"ಸಂಜೆ 7:00","ಸ್ಥಳ","ಕಡಪ, ಆಂಧ್ರಪ್ರದೇಶ, ಭಾರತ"]:["ENGAGEMENT CEREMONY",["With the blessings of our families,","we joyfully invite you to celebrate."],"7:00 PM","VENUE","Kadapa, Andhra Pradesh, India"];
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1600" viewBox="0 0 1200 1600"><rect width="1200" height="1600" fill="#fbf7eb"/><rect x="54" y="54" width="1092" height="1492" fill="none" stroke="#b49a62" stroke-width="3"/><rect x="72" y="72" width="1056" height="1456" fill="none" stroke="#d7c8a5" stroke-width="1.5"/><path d="M440 205 Q600 285 760 205 M470 205 Q600 340 730 205" fill="none" stroke="#b49a62" stroke-width="2"/><circle cx="600" cy="258" r="8" fill="#a44d49"/><text x="600" y="420" text-anchor="middle" fill="#9a7c43" font-family="Arial" font-size="28" letter-spacing="8">'+safeSvgText(labels[0])+'</text><text x="600" y="555" text-anchor="middle" fill="#164b3a" font-family="Georgia" font-size="92">Sharanya <tspan fill="#a44d49">&amp;</tspan> Rohan</text><text x="600" y="690" text-anchor="middle" fill="#6f7467" font-family="Georgia,serif" font-size="32"><tspan x="600" dy="0">'+safeSvgText(labels[1][0])+'</tspan><tspan x="600" dy="48">'+safeSvgText(labels[1][1])+'</tspan></text><path d="M330 865 H870" stroke="#c9b68a" stroke-width="2"/><text x="600" y="1000" text-anchor="middle" fill="#164b3a" font-family="Georgia" font-size="48">'+safeSvgText(date)+'</text><text x="600" y="1080" text-anchor="middle" fill="#9a514b" font-family="Arial" font-size="30">'+safeSvgText(labels[2])+'</text><text x="600" y="1210" text-anchor="middle" fill="#9a7c43" font-family="Arial" font-size="24" letter-spacing="6">'+safeSvgText(labels[3])+'</text><text x="600" y="1280" text-anchor="middle" fill="#164b3a" font-family="Georgia" font-size="58">DSR Paradise</text><text x="600" y="1345" text-anchor="middle" fill="#6f7467" font-family="Arial" font-size="30">'+safeSvgText(labels[4])+'</text><text x="600" y="1460" text-anchor="middle" fill="#9a7c43" font-family="Georgia" font-size="27" font-style="italic">A promise, a beginning, a lifetime</text></svg>';
 const url=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="Sharanya-and-Rohan-Engagement-Invitation.svg";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);$("#download-status").textContent=TRANSLATIONS[language].downloadDone;
}
$("#download-card-button").addEventListener("click",downloadInvitationArtwork);
$("#reexperience-button").addEventListener("click",()=>{blessingsStatus.textContent="";blessingCooldown=false;blessingsButton.disabled=false;blessingsButton.classList.remove("is-celebrating");document.querySelectorAll(".blessing-petal,.blessing-lantern").forEach(n=>n.remove());try{sessionStorage.removeItem("invitation-language-selected");sessionStorage.removeItem("invitation-language");}catch{}const url=new URL(INVITATION.canonicalUrl);if(guestName)url.searchParams.set("to",guestName);window.location.assign(url.toString());});
$("#copy-button").addEventListener("click", copyInvitationLink);
$("#share-button").addEventListener("click", async () => {
  const copy = TRANSLATIONS[language];
  if (!navigator.share) {
    await copyInvitationLink();
    return;
  }
  try {
    await navigator.share({
      title: copy.pageTitle,
      text: copy.shareDescription,
      url: buildInvitationUrl()
    });
  } catch (error) {
    if (error instanceof Error && error.name !== "AbortError") {
      showShareStatus("shareError");
    }
  }
});


let soundEnabled=true,audioContext;
function playCeremonialChime(kind){
 if(!soundEnabled)return;
 try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audioContext||=new AC();if(audioContext.state==="suspended")audioContext.resume();
 const tones={diya:[392,494,587],doors:[349,440,523,659],bell:[523,659,784],blessing:[659,784,988]}[kind]||[659,784];
 const t=audioContext.currentTime;tones.forEach((hz,i)=>{const o=audioContext.createOscillator(),g=audioContext.createGain();o.type=kind==="bell"?"sine":"triangle";o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(kind==="bell"?.07:.03,t+.03+i*.02);g.gain.exponentialRampToValueAtTime(.0001,t+1.25);o.connect(g);g.connect(audioContext.destination);o.start(t+i*.03);o.stop(t+1.3);});}catch{}
}
const soundToggle=$("#sound-toggle");
function refreshSound(){if(!soundToggle)return;soundToggle.textContent=soundEnabled?"♪":"♩";soundToggle.setAttribute("aria-pressed",String(soundEnabled));soundToggle.setAttribute("aria-label",TRANSLATIONS[language][soundEnabled?"soundOn":"soundOff"]);}
soundToggle?.addEventListener("click",()=>{soundEnabled=!soundEnabled;refreshSound();if(soundEnabled)playCeremonialChime("blessing");});
(function(){const frame=$(".card-frame");if(!frame||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let pending=false,x=50,y=35;frame.addEventListener("pointermove",e=>{if(e.pointerType==="touch")return;const r=frame.getBoundingClientRect();x=(e.clientX-r.left)/r.width*100;y=(e.clientY-r.top)/r.height*100;if(!pending){pending=true;requestAnimationFrame(()=>{frame.style.setProperty("--foil-x",x+"%");frame.style.setProperty("--foil-y",y+"%");pending=false;});}},{passive:true});frame.addEventListener("pointerleave",()=>{frame.style.setProperty("--foil-x","50%");frame.style.setProperty("--foil-y","35%");},{passive:true});})();
(function(){if(new URLSearchParams(location.search).get("host")!=="1")return;const drawer=$("#host-drawer"),guest=$("#host-guest"),lang=$("#host-language"),preview=$("#host-preview"),status=$("#host-status");const url=()=>{const u=new URL("https://sharanya-rohan.vercel.app/");if(guest.value.trim())u.searchParams.set("to",guest.value.trim().replace(/\s+/g," ").slice(0,80));u.searchParams.set("lang",lang.value);return u.href;};const refresh=()=>preview.value=url();drawer.hidden=false;guest.addEventListener("input",refresh);lang.addEventListener("change",refresh);$("#host-close").addEventListener("click",()=>drawer.hidden=true);$("#host-copy-link").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(url());status.textContent=TRANSLATIONS[language].hostCopied;}catch{status.textContent=TRANSLATIONS[language].hostCopyError;}});$("#host-copy-message").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(TRANSLATIONS[lang.value].whatsappInvite(guest.value.trim()||"there",url()));status.textContent=TRANSLATIONS[language].hostCopied;}catch{status.textContent=TRANSLATIONS[language].hostCopyError;}});refresh();})();

renderLanguage(language);
refreshSound();
updateCountdown();
countdownInterval = window.setInterval(updateCountdown, 1000);
initScrollReveal();
if (languageWasChosen()) {
  ensureLanguageFont(language).then(() => {
    document.body.classList.add("language-selected");
    languageGate.hidden = true;
  });
}
