import React from "react";
import { LANGUAGES, useI18n } from "./i18n.jsx";

const WP_I18N = {
  en: {
    brandTitle: "Event Seating Studio",
    brandSub: "Smart event layouts",
    navHome: "Home",
    navFeatures: "Features",
    navAbout: "About",
    navHelp: "Help",
    btnBuilder: "Layout Builder",
    btnOpenStudio: "Open Studio",
    eyebrow: "Four Dedicated Allocation Engines · Custom Floor Plan Studio",
    heroTitle: "Design Your Event. Organise Your Guests. Perfect Every Seat.",
    heroSub: "An intelligent event seating management platform to plan, design and optimise seating arrangements for every occasion.",
    ctaExplore: "Explore Event Themes",
    ctaBuild: "Build Your Own Layout",
    themesKicker: "Event Workspaces",
    themesTitle: "Choose your event theme",
    themesSub: "Each theme opens an isolated workspace with its own registration categories, allocation algorithm, dashboard metrics, and floor plan rules.",
    builderKicker: "Custom Design Studio",
    builderTitle: "Build Your Own Layout",
    builderSub: "Create your event floor plan from scratch or import an existing hall layout and customise it.",
    builderOpen: "Open Layout Builder",
    builderMandap: "Mandap Hall Layout",
    builderCourtyard: "Courtyard Hall Layout",
    weddingTitle: "Wedding",
    weddingDesc: "Organise families, relatives, friends and VIP guests.",
    weddingCta: "Explore Wedding",
    officeTitle: "Office",
    officeDesc: "Manage corporate hierarchy, VIPs, employees and important customers.",
    officeCta: "Explore Office",
    concertTitle: "Concert",
    concertDesc: "Organise ticket-based seating with Front, Middle and Rear sections.",
    concertCta: "Explore Concert",
    banquetTitle: "Banquet",
    banquetDesc: "Manage dining tables, families, corporate groups and VIP guests.",
    banquetCta: "Explore Banquet",
  },
  hi: {
    brandTitle: "इवेंट सीटिंग स्टूडियो",
    brandSub: "स्मार्ट इवेंट लेआउट",
    navHome: "होम",
    navFeatures: "विशेषताएँ",
    navAbout: "हमारे बारे में",
    navHelp: "सहायता",
    btnBuilder: "लेआउट बिल्डर",
    btnOpenStudio: "स्टूडियो खोलें",
    eyebrow: "चार स्वतंत्र आवंटन इंजन · कस्टम फ्लोर प्लान स्टूडियो",
    heroTitle: "अपना इवेंट डिज़ाइन करें। मेहमानों को व्यवस्थित करें। हर सीट सही बनाएँ।",
    heroSub: "हर अवसर के लिए बैठने की व्यवस्था की योजना, डिज़ाइन और अनुकूलन करने वाला स्मार्ट मंच।",
    ctaExplore: "इवेंट थीम देखें",
    ctaBuild: "अपना लेआउट बनाएँ",
    themesKicker: "इवेंट वर्कस्पेस",
    themesTitle: "अपनी इवेंट थीम चुनें",
    themesSub: "हर थीम अपनी अलग पंजीकरण श्रेणियों, आवंटन नियम और फ्लोर प्लान के साथ खुलती है।",
    builderKicker: "कस्टम डिज़ाइन स्टूडियो",
    builderTitle: "अपना लेआउट बनाएँ",
    builderSub: "नए सिरे से फ्लोर प्लान बनाएँ या मौजूदा हॉल लेआउट इम्पोर्ट कर कस्टमाइज़ करें।",
    builderOpen: "लेआउट बिल्डर खोलें",
    builderMandap: "मंडप हॉल लेआउट",
    builderCourtyard: "आँगन हॉल लेआउट",
    weddingTitle: "शादी",
    weddingDesc: "परिवारों, रिश्तेदारों, दोस्तों और VIP मेहमानों की व्यवस्था करें।",
    weddingCta: "शादी देखें",
    officeTitle: "ऑफिस",
    officeDesc: "कॉर्पोरेट पदानुक्रम, VIP, कर्मचारियों और महत्वपूर्ण ग्राहकों का प्रबंधन करें।",
    officeCta: "ऑफिस देखें",
    concertTitle: "कॉन्सर्ट",
    concertDesc: "आगे, मध्य और पीछे के सेक्शन में टिकट-आधारित सीटिंग व्यवस्थित करें।",
    concertCta: "कॉन्सर्ट देखें",
    banquetTitle: "बैंक्वेट",
    banquetDesc: "डाइनिंग टेबल, परिवार, कॉर्पोरेट समूह और VIP मेहमानों की व्यवस्था करें।",
    banquetCta: "बैंक्वेट देखें",
  },
  kn: {
    brandTitle: "ಈವೆಂಟ್ ಸೀಟಿಂಗ್ ಸ್ಟುಡಿಯೋ",
    brandSub: "ಸ್ಮಾರ್ಟ್ ಈವೆಂಟ್ ಲೇಔಟ್",
    navHome: "ಮುಖಪುಟ",
    navFeatures: "ವೈಶಿಷ್ಟ್ಯಗಳು",
    navAbout: "ಕುರಿತು",
    navHelp: "ಸಹಾಯ",
    btnBuilder: "ಲೇಔಟ್ ಬಿಲ್ಡರ್",
    btnOpenStudio: "ಸ್ಟುಡಿಯೋ ತೆರೆಯಿರಿ",
    eyebrow: "ನಾಲ್ಕು ಸ್ವತಂತ್ರ ಎಂಜಿನ್‌ಗಳು · ಕಸ್ಟಮ್ ಫ್ಲೋರ್ ಪ್ಲಾನ್ ಸ್ಟುಡಿಯೋ",
    heroTitle: "ನಿಮ್ಮ ಕಾರ್ಯಕ್ರಮವನ್ನು ವಿನ್ಯಾಸಗೊಳಿಸಿ. ಅತಿಥಿಗಳನ್ನು ಸಂಘಟಿಸಿ. ಪ್ರತಿ ಆಸನವನ್ನೂ ಪರಿಪೂರ್ಣಗೊಳಿಸಿ.",
    heroSub: "ಪ್ರತಿ ಸಂದರ್ಭಕ್ಕೂ ಆಸನ ವ್ಯವಸ್ಥೆಯನ್ನು ಯೋಜಿಸಲು, ವಿನ್ಯಾಸಗೊಳಿಸಲು ಮತ್ತು ಉತ್ತಮಗೊಳಿಸಲು ಸ್ಮಾರ್ಟ್ ವೇದಿಕೆ.",
    ctaExplore: "ಈವೆಂಟ್ ಥೀಮ್‌ಗಳನ್ನು ನೋಡಿ",
    ctaBuild: "ನಿಮ್ಮ ಲೇಔಟ್ ರಚಿಸಿ",
    themesKicker: "ಈವೆಂಟ್ ವರ್ಕ್‌ಸ್ಪೇಸ್",
    themesTitle: "ನಿಮ್ಮ ಈವೆಂಟ್ ಥೀಮ್ ಆಯ್ಕೆಮಾಡಿ",
    themesSub: "ಪ್ರತಿ ಥೀಮ್ ತನ್ನದೇ ಆದ ನೋಂದಣಿ ವರ್ಗಗಳು, ನಿಯಮಗಳು ಮತ್ತು ಫ್ಲೋರ್ ಪ್ಲಾನ್‌ನೊಂದಿಗೆ ತೆರೆಯುತ್ತದೆ.",
    builderKicker: "ಕಸ್ಟಮ್ ಡಿಸೈನ್ ಸ್ಟುಡಿಯೋ",
    builderTitle: "ನಿಮ್ಮ ಲೇಔಟ್ ರಚಿಸಿ",
    builderSub: "ಹೊಸ ಫ್ಲೋರ್ ಪ್ಲಾನ್ ರಚಿಸಿ ಅಥವಾ ಹಳೆಯ ಹಾಲ್ ಲೇಔಟ್ ಆಮದು ಮಾಡಿ ಕಸ್ಟಮೈಜ್ ಮಾಡಿ.",
    builderOpen: "ಲೇಔಟ್ ಬಿಲ್ಡರ್ ತೆರೆಯಿರಿ",
    builderMandap: "ಮಂಟಪ ಹಾಲ್ ಲೇಔಟ್",
    builderCourtyard: "ಕೋರ್ಟ್‌ಯಾರ್ಡ್ ಹಾಲ್ ಲೇಔಟ್",
    weddingTitle: "ಮದುವೆ",
    weddingDesc: "ಕುಟುಂಬಗಳು, ಸಂಬಂಧಿಕರು, ಸ್ನೇಹಿತರು ಮತ್ತು VIP ಅತಿಥಿಗಳನ್ನು ವ್ಯವಸ್ಥೆಗೊಳಿಸಿ.",
    weddingCta: "ಮದುವೆ ತೆರೆಯಿರಿ",
    officeTitle: "ಕಚೇರಿ",
    officeDesc: "ಕಾರ್ಪೊರೇಟ್ ಶ್ರೇಣಿ, VIP, ಉದ್ಯೋಗಿಗಳು ಮತ್ತು ಮುಖ್ಯ ಗ್ರಾಹಕರನ್ನು ನಿರ್ವಹಿಸಿ.",
    officeCta: "ಕಚೇರಿ ತೆರೆಯಿರಿ",
    concertTitle: "ಕಾನ್ಸರ್ಟ್",
    concertDesc: "ಮುಂದಿನ, ಮಧ್ಯ ಮತ್ತು ಹಿಂದಿನ ವಿಭಾಗಗಳಲ್ಲಿ ಟಿಕೆಟ್ ಆಧಾರಿತ ಸೀಟಿಂಗ್.",
    concertCta: "ಕಾನ್ಸರ್ಟ್ ತೆರೆಯಿರಿ",
    banquetTitle: "ಬ್ಯಾಂಕ್ವೆಟ್",
    banquetDesc: "ಡೈನಿಂಗ್ ಟೇಬಲ್, ಕುಟುಂಬಗಳು, ಕಾರ್ಪೊರೇಟ್ ಗುಂಪುಗಳು ಮತ್ತು VIP ಅತಿಥಿಗಳು.",
    banquetCta: "ಬ್ಯಾಂಕ್ವೆಟ್ ತೆರೆಯಿರಿ",
    metric1: "ಸ್ವತಂತ್ರ ಈವೆಂಟ್ ಎಂಜಿನ್‌ಗಳು",
    metric2: "CP-SAT ಮತ್ತು ಗ್ರೀಡಿ ವಾರ್ಮ್-ಸ್ಟಾರ್ಟ್",
    metric3: "ಲೈವ್ ಫ್ಲೋರ್ ಪ್ಲಾನ್ + ದೃಷ್ಟಿರೇಖೆ",
    metric4Title: "7 ಭಾಷೆಗಳು",
    metric4: "ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಭಾರತೀಯ ಲಿಪಿಗಳು",
    previewLabel: "ಸ್ಟುಡಿಯೋ ವರ್ಕ್‌ಸ್ಪೇಸ್ · ಲೈವ್ ಪೂರ್ವವೀಕ್ಷಣೆ",
    weddingTag: "ಕುಟುಂಬ & ಮಂಟಪ",
    weddingHighlights: ["ಮುಂಭಾಗದ ಮಂಟಪ ದೃಷ್ಟಿರೇಖೆ", "ವೀಲ್‌ಚೇರ್ & ಹಿರಿಯರ ಸೌಕರ್ಯ", "ವಿರೋಧಿಗಳ ಪ್ರತ್ಯೇಕತೆ"],
    officeTag: "ಶ್ರೇಣಿ & VIP",
    officeHighlights: ["ಅಧ್ಯಕ್ಷರಿಂದ ಸಿಬ್ಬಂದಿವರೆಗೆ ಶ್ರೇಣಿ", "ಮುಂದಿನ ಸಾಲಿನ VIP ಆದ್ಯತೆ", "ತಡ RSVP ಕನಿಷ್ಠ ಬದಲಾವಣೆ"],
    concertTag: "ಪಾವತಿ ಹಂತಗಳು",
    concertHighlights: ["VIP ಪ್ಲಾಟಿನಂ, ಗೋಲ್ಡ್ & ಹೈ", "ಪಾವತಿ ಖಚಿತಪಡಿಸಿದ ಪ್ರವೇಶ", "ಮರುಪಾವತಿ & ಸೀಟು ಬಿಡುಗಡೆ"],
    banquetTag: "ಡೈನಿಂಗ್ ಗುಂಪುಗಳು",
    banquetHighlights: ["ಅತ್ಯುತ್ತಮ ಟೇಬಲ್ ಬಳಕೆ", "ಗುಂಪು & VIP ಜೋಡಣೆ", "ಸುಗಮ ಡೈನಿಂಗ್ ಮಾರ್ಗಗಳು"],
    builderPills: ["ದುಂಡು, ಆಯತ & ಚೌಕ ಮೇಜುಗಳು", "ವೇದಿಕೆ & ಮಂಟಪ", "ಬಾಗಿಲು, ಗೋಡೆ & ವಿಭಜನೆ", "PNG / JPG / SVG / PDF ಆಮದು", "ತಿರುಗಿಸಿ, ಗಾತ್ರ ಬದಲಿಸಿ & ಹೊಂದಿಸಿ", "PNG & PDF ರಫ್ತು"],
    featKicker: "ವೇದಿಕೆ ಸಾಮರ್ಥ್ಯಗಳು",
    featTitle: "ನೈಜ ಆಯೋಜಕರು ಮತ್ತು ಸಂಕೀರ್ಣ ನಿಯಮಗಳಿಗಾಗಿ ನಿರ್ಮಿತ",
    feats: [
      ["ಹಂಚಿದ ಆಪ್ಟಿಮೈಸೇಶನ್ ಎಂಜಿನ್", "ಗ್ರೀಡಿ ವಾರ್ಮ್-ಸ್ಟಾರ್ಟ್ + OR-Tools CP-SAT ನಕಲಿ ಹಂಚಿಕೆ ಇಲ್ಲದ, ಕಠಿಣ ನಿಯಮಗಳ ಖಚಿತತೆಯ ವೇಗದ ಫಲಿತಾಂಶ ನೀಡುತ್ತದೆ."],
      ["ತಡ RSVP ಮರುಹಂಚಿಕೆ", "ಬದಲಾವಣೆಗಳನ್ನು ಅನ್ವಯಿಸುವ ಮೊದಲು ಕನಿಷ್ಠ ಸೀಟು ಚಲನೆಗಳನ್ನು ಪೂರ್ವವೀಕ್ಷಿಸಿ. VIP ಮತ್ತು ಪಾವತಿ ಮಾಡಿದ ಅತಿಥಿಗಳನ್ನು ಹಿಂದೆ ಕಳಿಸುವುದಿಲ್ಲ."],
      ["ಡೈನಾಮಿಕ್ ನೋಂದಣಿ", "ಥೀಮ್-ನಿರ್ದಿಷ್ಟ ವರ್ಗಗಳು, ಕುಟುಂಬ/ಗುಂಪು ಬಿಲ್ಡರ್, ಕಸ್ಟಮ್ ಫೀಲ್ಡ್‌ಗಳು ಮತ್ತು CSV/JSON ಆಮದಿನೊಂದಿಗೆ ಬಹು-ಹಂತದ ನೋಂದಣಿ."],
      ["2D ಮತ್ತು 3D ದೃಶ್ಯ ಪರಿಶೀಲನೆ", "ಸ್ಪಷ್ಟ 2D SVG ಅಥವಾ ಸಂವಾದಾತ್ಮಕ 3D Three.js ವೀಕ್ಷಣೆಯಲ್ಲಿ ದೃಷ್ಟಿರೇಖೆ, ವೀಲ್‌ಚೇರ್ ಮಾರ್ಗ ಮತ್ತು ಮೇಜು ಪಟ್ಟಿ ನೋಡಿ."],
    ],
    aboutKicker: "ಕುರಿತು",
    aboutTitle: "ನಾಲ್ಕು ಸ್ವತಂತ್ರ ತಂತ್ರಗಳು, ಯಾವುದೇ ಗೊಂದಲವಿಲ್ಲ",
    aboutBody: "ಮದುವೆ ಯೋಜಕರು ಕುಟುಂಬ ಒಟ್ಟಿಗೆ ಇರುವುದು, ಹಿರಿಯರ ಉಷ್ಣತೆ, ವೀಲ್‌ಚೇರ್ ಮಾರ್ಗ ಮತ್ತು ಮಂಟಪ ದೃಷ್ಟಿಯನ್ನು ಗಮನಿಸುತ್ತಾರೆ. ಕಚೇರಿ ತಂಡಗಳು ಅಧ್ಯಕ್ಷರಿಂದ ಸಿಬ್ಬಂದಿವರೆಗಿನ ಶ್ರೇಣಿ ಮತ್ತು ಗ್ರಾಹಕ ಗೌರವಕ್ಕೆ ಆದ್ಯತೆ ನೀಡುತ್ತವೆ. ಕಾನ್ಸರ್ಟ್‌ಗಳು ಪಾವತಿ ದೃಢೀಕರಣ ಆಧಾರಿತ ಮುಂದಿನ, ಮಧ್ಯ ಮತ್ತು ಹಿಂದಿನ ವಿಭಾಗಗಳನ್ನು ಅನುಸರಿಸುತ್ತವೆ. ಬ್ಯಾಂಕ್ವೆಟ್‌ಗಳು ಡೈನಿಂಗ್ ಗುಂಪುಗಳನ್ನು ಸಮರ್ಥವಾಗಿ ಜೋಡಿಸುತ್ತವೆ.",
    helpKicker: "ತ್ವರಿತ ಸಹಾಯ",
    helpTitle: "ಪ್ರಾರಂಭಿಸುವ ವಿಧಾನ",
    help1: "ಮೇಲಿನ ನಾಲ್ಕು ಈವೆಂಟ್ ಥೀಮ್‌ಗಳಲ್ಲಿ ಒಂದನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ನಿಮ್ಮ ಲೇಔಟ್ ರಚಿಸಿ ಕ್ಲಿಕ್ ಮಾಡಿ.",
    help2: "ಎಡ ಸೈಡ್‌ಬಾರ್ ಮೂಲಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್, ಫ್ಲೋರ್ ಪ್ಲಾನ್, ನೋಂದಣಿ, ಅತಿಥಿ ಪಟ್ಟಿ, ಆಸನ ಹಂಚಿಕೆ, ತಡ RSVP, ಲೇಔಟ್ ಬಿಲ್ಡರ್ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳಿಗೆ ಬದಲಿಸಿ.",
    help3: "ಉತ್ತಮ ಜೋಡಣೆಗಾಗಿ ಆಸನ ಹಂಚಿಕೆ ರನ್ ಮಾಡಿ, ತಡ RSVP ಬದಲಾವಣೆಗಳನ್ನು ಅನುಮೋದಿಸುವ ಮೊದಲು ಪೂರ್ವವೀಕ್ಷಿಸಿ.",
    footerLeft: "ಈವೆಂಟ್ ಸೀಟಿಂಗ್ ನಿರ್ವಹಣಾ ವ್ಯವಸ್ಥೆ",
    footerRight: "ಮದುವೆ · ಕಚೇರಿ · ಕಾನ್ಸರ್ಟ್ · ಬ್ಯಾಂಕ್ವೆಟ್",
  },
  te: {
    brandTitle: "ఈవెంట్ సీటింగ్ స్టూడియో",
    brandSub: "స్మార్ట్ ఈవెంట్ లేఅవుట్",
    navHome: "హోమ్",
    navFeatures: "ఫీచర్లు",
    navAbout: "గురించి",
    navHelp: "సహాయం",
    btnBuilder: "లేఅవుట్ బిల్డర్",
    btnOpenStudio: "స్టూడియో తెరవండి",
    eyebrow: "నాలుగు స్వతంత్ర ఇంజిన్లు · కస్టమ్ ఫ్లోర్ ప్లాన్ స్టూడియో",
    heroTitle: "మీ ఈవెంట్‌ను డిజైన్ చేయండి. అతిథులను నిర్వహించండి. ప్రతి సీటును పరిపూర్ణం చేయండి.",
    heroSub: "ప్రతి సందర్భానికి సీటింగ్ ఏర్పాట్లను ప్లాన్ చేయడానికి, డిజైన్ చేయడానికి మరియు ఆప్టిమైజ్ చేయడానికి స్మార్ట్ ప్లాట్‌ఫారమ్.",
    ctaExplore: "ఈవెంట్ థీమ్‌లను చూడండి",
    ctaBuild: "మీ లేఅవుట్ నిర్మించండి",
    themesKicker: "ఈవెంట్ వర్క్‌స్పేస్",
    themesTitle: "మీ ఈవెంట్ థీమ్ ఎంచుకోండి",
    themesSub: "ప్రతి థీమ్ తన స్వంత రిజిస్ట్రేషన్ వర్గాలు, నియమాలు మరియు ఫ్లోర్ ప్లాన్‌తో తెరుచుకుంటుంది.",
    builderKicker: "కస్టమ్ డిజైన్ స్టూడియో",
    builderTitle: "మీ లేఅవుట్ నిర్మించండి",
    builderSub: "మొదటి నుండి ఫ్లోర్ ప్లాన్ రూపొందించండి లేదా ఉన్న హాల్ లేఅవుట్ దిగుమతి చేసుకోండి.",
    builderOpen: "లేఅవుట్ బిల్డర్ తెరవండి",
    builderMandap: "మండపం హాల్ లేఅవుట్",
    builderCourtyard: "కోర్ట్‌యార్డ్ హాల్ లేఅవుట్",
    weddingTitle: "వివాహం",
    weddingDesc: "కుటుంబాలు, బంధువులు, స్నేహితులు మరియు VIP అతిథులను నిర్వహించండి.",
    weddingCta: "వివాహం చూడండి",
    officeTitle: "ఆఫీస్",
    officeDesc: "కార్పొరేట్ స్థాయిలు, VIPలు, ఉద్యోగులు మరియు ముఖ్యమైన క్లయింట్లను నిర్వహించండి.",
    officeCta: "ఆఫీస్ చూడండి",
    concertTitle: "కాన్సర్ట్",
    concertDesc: "ఫ్రంట్, మిడిల్ మరియు రియర్ విభాగాలలో టికెట్ ఆధారిత సీటింగ్.",
    concertCta: "కాన్సర్ట్ చూడండి",
    banquetTitle: "బాంక్వెట్",
    banquetDesc: "డైనింగ్ టేబుళ్లు, కుటుంబాలు, కార్పొరేట్ గ్రూపులు మరియు VIP అతిథులు.",
    banquetCta: "బాంక్వెట్ చూడండి",
  },
  ta: {
    brandTitle: "இவென்ட் சீட்டிங் ஸ்டுடியோ",
    brandSub: "ஸ்மார்ட் நிகழ்வு லேஅவுட்",
    navHome: "முகப்பு",
    navFeatures: "அம்சங்கள்",
    navAbout: "பற்றி",
    navHelp: "உதவி",
    btnBuilder: "லேஅவுட் பில்டர்",
    btnOpenStudio: "ஸ்டுடியோ திற",
    eyebrow: "நான்கு தனித்தனி இயந்திரங்கள் · தனிப்பயன் தரைத் திட்டம்",
    heroTitle: "நிகழ்வை வடிவமையுங்கள். விருந்தினர்களை ஒழுங்குபடுத்துங்கள். ஒவ்வொரு இருக்கையும் சரியாக்குங்கள்.",
    heroSub: "ஒவ்வொரு நிகழ்விற்கும் இருக்கை ஏற்பாடுகளைத் திட்டமிடவும் மேம்படுத்தவும் ஒரு நுண்ணறிவு தளம்.",
    ctaExplore: "நிகழ்வு தீம்களைப் பார்",
    ctaBuild: "உங்கள் லேஅவுட்டை உருவாக்குங்கள்",
    themesKicker: "நிகழ்வு பணித்தளம்",
    themesTitle: "உங்கள் நிகழ்வு தீமைத் தேர்ந்தெடுக்கவும்",
    themesSub: "ஒவ்வொரு தீமும் அதன் சொந்த வகைகள், விதிகள் மற்றும் தரைத் திட்டத்துடன் திறக்கிறது.",
    builderKicker: "தனிப்பயன் வடிவமைப்பு ஸ்டுடியோ",
    builderTitle: "உங்கள் லேஅவுட்டை உருவாக்குங்கள்",
    builderSub: "புதிய தரைத் திட்டத்தை உருவாக்குங்கள் அல்லது ஏற்கனவே உள்ள மண்டப வரைபடத்தை இறக்குமதி செய்யுங்கள்.",
    builderOpen: "லேஅவுட் பில்டர் திற",
    builderMandap: "மண்டபம் ஹால் லேஅவுட்",
    builderCourtyard: "முற்றம் ஹால் லேஅவுட்",
    weddingTitle: "திருமணம்",
    weddingDesc: "குடும்பங்கள், உறவினர்கள், நண்பர்கள் மற்றும் VIP விருந்தினர்கள்.",
    weddingCta: "திருமணத்தைத் திற",
    officeTitle: "அலுவலகம்",
    officeDesc: "நிறுவன படிநிலை, VIPக்கள், ஊழியர்கள் மற்றும் முக்கிய வாடிக்கையாளர்கள்.",
    officeCta: "அலுவலகத்தைத் திற",
    concertTitle: "இசை நிகழ்ச்சி",
    concertDesc: "முன், நடு மற்றும் பின் பிரிவுகளில் டிக்கெட் அடிப்படையிலான இருக்கைகள்.",
    concertCta: "இசை நிகழ்ச்சியைத் திற",
    banquetTitle: "விருந்து",
    banquetDesc: "உணவு மேசைகள், குடும்பங்கள், நிறுவன குழுக்கள் மற்றும் VIPக்கள்.",
    banquetCta: "விருந்தைத் திற",
  },
  mr: {
    brandTitle: "इव्हेंट सीटिंग स्टुडिओ",
    brandSub: "स्मार्ट इव्हेंट लेआउट",
    navHome: "मुख्यपृष्ठ",
    navFeatures: "वैशिष्ट्ये",
    navAbout: "बद्दल",
    navHelp: "मदत",
    btnBuilder: "लेआउट बिल्डर",
    btnOpenStudio: "स्टुडिओ उघडा",
    eyebrow: "चार स्वतंत्र इंजिने · कस्टम फ्लोअर प्लॅन स्टुडिओ",
    heroTitle: "तुमचा इव्हेंट डिझाइन करा. पाहुण्यांचे नियोजन करा. प्रत्येक आसन परिपूर्ण करा.",
    heroSub: "प्रत्येक प्रसंगासाठी आसनव्यवस्थेचे नियोजन, डिझाइन आणि ऑप्टिमायझेशन करणारे स्मार्ट व्यासपीठ.",
    ctaExplore: "इव्हेंट थीम पहा",
    ctaBuild: "तुमचा लेआउट बनवा",
    themesKicker: "इव्हेंट वर्कस्पेस",
    themesTitle: "तुमची इव्हेंट थीम निवडा",
    themesSub: "प्रत्येक थीम स्वतःच्या नोंदणी श्रेणी, नियम आणि फ्लोअर प्लॅनसह उघडते.",
    builderKicker: "कस्टम डिझाइन स्टुडिओ",
    builderTitle: "तुमचा लेआउट बनवा",
    builderSub: "नव्याने फ्लोअर प्लॅन तयार करा किंवा अस्तित्वातील हॉल लेआउट इम्पोर्ट करा.",
    builderOpen: "लेआउट बिल्डर उघडा",
    builderMandap: "मंडप हॉल लेआउट",
    builderCourtyard: "अंगण हॉल लेआउट",
    weddingTitle: "लग्न",
    weddingDesc: "कुटुंबे, नातेवाईक, मित्र आणि VIP पाहुण्यांची व्यवस्था करा.",
    weddingCta: "लग्न पहा",
    officeTitle: "ऑफिस",
    officeDesc: "कॉर्पोरेट पदानुक्रम, VIP, कर्मचारी आणि महत्त्वाचे ग्राहक व्यवस्थापित करा.",
    officeCta: "ऑफिस पहा",
    concertTitle: "कॉन्सर्ट",
    concertDesc: "पुढील, मध्य आणि मागील विभागांमध्ये तिकीट-आधारित आसनव्यवस्था.",
    concertCta: "कॉन्सर्ट पहा",
    banquetTitle: "बँक्वेट",
    banquetDesc: "डायनिंग टेबल, कुटुंबे, कॉर्पोरेट गट आणि VIP पाहुणे.",
    banquetCta: "बँक्वेट पहा",
  },
  bn: {
    brandTitle: "ইভেন্ট সিটিং স্টুডিও",
    brandSub: "স্মার্ট ইভেন্ট লেআউট",
    navHome: "হোম",
    navFeatures: "বৈশিষ্ট্য",
    navAbout: "সম্পর্কে",
    navHelp: "সহায়তা",
    btnBuilder: "লেআউট বিল্ডার",
    btnOpenStudio: "স্টুডিও খুলুন",
    eyebrow: "চারটি স্বতন্ত্র ইঞ্জিন · কাস্টম ফ্লোর প্ল্যান স্টুডিও",
    heroTitle: "আপনার ইভেন্ট ডিজাইন করুন। অতিথিদের সাজান। প্রতিটি আসন নিখুঁত করুন।",
    heroSub: "প্রতিটি অনুষ্ঠানের আসন বিন্যাস পরিকল্পনা, ডিজাইন ও অপ্টিমাইজ করার বুদ্ধিমান প্ল্যাটফর্ম।",
    ctaExplore: "ইভেন্ট থিম দেখুন",
    ctaBuild: "নিজের লেআউট বানান",
    themesKicker: "ইভেন্ট ওয়ার্কস্পেস",
    themesTitle: "আপনার ইভেন্ট থিম বেছে নিন",
    themesSub: "প্রতিটি থিম নিজস্ব রেজিস্ট্রেশন বিভাগ, নিয়ম ও ফ্লোর প্ল্যান নিয়ে খোলে।",
    builderKicker: "কাস্টম ডিজাইন স্টুডিও",
    builderTitle: "নিজের লেআউট বানান",
    builderSub: "শুরু থেকে ফ্লোর প্ল্যান তৈরি করুন বা বিদ্যমান হল লেআউট ইম্পোর্ট করে সাজান।",
    builderOpen: "লেআউট বিল্ডার খুলুন",
    builderMandap: "মন্ডপ হল লেআউট",
    builderCourtyard: "কোর্টইয়ার্ড হল লেআউট",
    weddingTitle: "বিয়ে",
    weddingDesc: "পরিবার, আত্মীয়, বন্ধু ও VIP অতিথিদের সাজান।",
    weddingCta: "বিয়ে দেখুন",
    officeTitle: "অফিস",
    officeDesc: "কর্পোরেট পদক্রম, VIP, কর্মচারী ও গুরুত্বপূর্ণ ক্লায়েন্ট ব্যবস্থাপনা।",
    officeCta: "অফিস দেখুন",
    concertTitle: "কনসার্ট",
    concertDesc: "সামনে, মাঝে ও পিছনের বিভাগে টিকিট-ভিত্তিক আসন।",
    concertCta: "কনসার্ট দেখুন",
    banquetTitle: "ব্যাংকোয়েট",
    banquetDesc: "ডাইনিং টেবিল, পরিবার, কর্পোরেট দল ও VIP অতিথিরা।",
    banquetCta: "ব্যাংকোয়েট দেখুন",
  },
};

const THEME_CARDS = [
  {
    id: "wedding",
    title: "Wedding",
    cta: "Explore Wedding",
    accent: "#c4412a",
    soft: "#fceae4",
    tag: "Family & Mandap",
    description: "Organise families, relatives, friends and VIP guests.",
    highlights: ["Front-centre Mandap sightlines", "Wheelchair & elderly comfort", "Conflict separation"],
  },
  {
    id: "corporate",
    title: "Office",
    cta: "Explore Office",
    accent: "#1e4d78",
    soft: "#e6eef6",
    tag: "Hierarchy & VIP",
    description: "Manage corporate hierarchy, VIPs, employees and important customers.",
    highlights: ["Chairman to Staff ranking", "Front Row VIP priority", "Late RSVP minimal-move"],
  },
  {
    id: "concert",
    title: "Concert",
    cta: "Explore Concert",
    accent: "#6d2d6e",
    soft: "#f3e6f4",
    tag: "Payment Tiers",
    description: "Organise ticket-based seating with Front, Middle and Rear sections.",
    highlights: ["VIP Platinum, Gold & High", "Verified Paid-only gating", "Refund & seat release"],
  },
  {
    id: "festive",
    title: "Banquet",
    cta: "Explore Banquet",
    accent: "#1e6b52",
    soft: "#e4f2ec",
    tag: "Dining Groups",
    description: "Manage dining tables, families, corporate groups and VIP guests.",
    highlights: ["High-packing table bins", "Group & VIP placement", "Accessible dining paths"],
  },
];

function BrandLogo() {
  return (
    <img
      src="/logo.png"
      alt="CooLAce"
      className="wp-logo-img"
    />
  );
}

function ThemeIllustration({ id }) {
  if (id === "wedding") {
    return (
      <svg viewBox="0 0 280 128" className="wp-card-art" aria-hidden="true">
        <defs>
          <linearGradient id="wedBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff3ea" />
            <stop offset="100%" stopColor="#f9decb" />
          </linearGradient>
        </defs>
        <rect width="280" height="128" rx="10" fill="url(#wedBg)" />
        {/* Mandap canopy front-centre */}
        <rect x="96" y="12" width="88" height="32" rx="6" fill="#fffdf8" stroke="#c4412a" strokeWidth="1.6" />
        <rect x="116" y="17" width="48" height="22" rx="4" fill="#f7be65" opacity="0.55" stroke="#b8442f" strokeWidth="1.2" />
        <circle cx="140" cy="28" r="5" fill="#c4412a" opacity="0.85" />
        {/* Main aisle */}
        <rect x="133" y="44" width="14" height="76" rx="2" fill="#c4412a" opacity="0.14" />
        {/* Fan dining tables */}
        {[
          [56, 66, "#c4412a"], [94, 60, "#c4412a"], [186, 60, "#18707a"], [224, 66, "#18707a"],
          [44, 98, "#c4412a"], [88, 94, "#c4412a"], [192, 94, "#18707a"], [236, 98, "#18707a"],
        ].map(([cx, cy, col], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="15" fill="#fffdf8" stroke={col} strokeWidth="1.6" />
            {[0, 60, 120, 180, 240, 300].map((ang) => {
              const rad = (ang * Math.PI) / 180;
              return (
                <circle
                  key={ang}
                  cx={cx + Math.cos(rad) * 18.5}
                  cy={cy + Math.sin(rad) * 18.5}
                  r="2.1"
                  fill={col}
                  opacity="0.45"
                />
              );
            })}
            <circle cx={cx} cy={cy} r="5.5" fill={col} opacity="0.22" />
          </g>
        ))}
        {/* Corner heaters */}
        <circle cx="16" cy="16" r="5" fill="#e68a2e" opacity="0.6" />
        <circle cx="264" cy="16" r="5" fill="#e68a2e" opacity="0.6" />
      </svg>
    );
  }

  if (id === "corporate") {
    return (
      <svg viewBox="0 0 280 128" className="wp-card-art" aria-hidden="true">
        <defs>
          <linearGradient id="offBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#eff4fa" />
            <stop offset="100%" stopColor="#d9e5f2" />
          </linearGradient>
        </defs>
        <rect width="280" height="128" rx="10" fill="url(#offBg)" />
        {/* Executive stage / podium */}
        <rect x="88" y="11" width="104" height="22" rx="4" fill="#1e4d78" />
        <text x="140" y="25" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700" letterSpacing="1.2">PODIUM</text>
        {/* 4 hierarchy bands */}
        <rect x="24" y="42" width="232" height="17" rx="4" fill="#c98520" opacity="0.2" stroke="#c98520" strokeWidth="1" />
        <rect x="24" y="63" width="232" height="17" rx="4" fill="#1e4d78" opacity="0.16" stroke="#1e4d78" strokeWidth="1" />
        <rect x="24" y="84" width="232" height="17" rx="4" fill="#2b7a72" opacity="0.15" stroke="#2b7a72" strokeWidth="1" />
        <rect x="24" y="105" width="232" height="15" rx="4" fill="#64748b" opacity="0.16" />
        {/* Executive dots */}
        {[60, 100, 140, 180, 220].map((cx) => (
          <rect key={`f${cx}`} x={cx - 10} y="46" width="20" height="9" rx="4.5" fill="#c98520" opacity="0.88" />
        ))}
        {[52, 92, 140, 188, 228].map((cx) => (
          <rect key={`s${cx}`} x={cx - 10} y="67" width="20" height="9" rx="4.5" fill="#1e4d78" opacity="0.82" />
        ))}
        {[46, 84, 122, 158, 196, 234].map((cx) => (
          <rect key={`m${cx}`} x={cx - 9} y="88" width="18" height="9" rx="4.5" fill="#2b7a72" opacity="0.72" />
        ))}
        {[42, 74, 106, 140, 174, 206, 238].map((cx) => (
          <circle key={`r${cx}`} cx={cx} cy="112.5" r="4" fill="#64748b" opacity="0.65" />
        ))}
      </svg>
    );
  }

  if (id === "concert") {
    return (
      <svg viewBox="0 0 280 128" className="wp-card-art" aria-hidden="true">
        <defs>
          <linearGradient id="conBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f5eef8" />
            <stop offset="100%" stopColor="#e5d4eb" />
          </linearGradient>
        </defs>
        <rect width="280" height="128" rx="10" fill="url(#conBg)" />
        {/* Concert Stage */}
        <path d="M72 10 H208 L194 34 H86 Z" fill="#5d2461" />
        <text x="140" y="25" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="700" letterSpacing="1.6">STAGE</text>
        {/* Front VIP Platinum/Gold/High */}
        <rect x="44" y="42" width="192" height="22" rx="5" fill="#b45309" opacity="0.18" stroke="#b45309" strokeWidth="1" />
        {Array.from({ length: 10 }).map((_, i) => (
          <rect key={`h${i}`} x={54 + i * 18} y="49" width="11" height="8" rx="2.5" fill="#b45309" opacity={i >= 3 && i <= 6 ? 0.95 : 0.65} />
        ))}
        {/* Middle Section */}
        <rect x="30" y="69" width="220" height="22" rx="5" fill="#2563eb" opacity="0.15" stroke="#2563eb" strokeWidth="1" />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={`m${i}`} x={40 + i * 17} y="76" width="10" height="8" rx="2.5" fill="#2563eb" opacity="0.7" />
        ))}
        {/* Rear Section */}
        <rect x="18" y="96" width="244" height="22" rx="5" fill="#475569" opacity="0.16" stroke="#64748b" strokeWidth="1" />
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={`l${i}`} x={28 + i * 16.5} y="103" width="9.5" height="8" rx="2.5" fill="#475569" opacity="0.58" />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 128" className="wp-card-art" aria-hidden="true">
      <defs>
        <linearGradient id="banBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#edf6f1" />
          <stop offset="100%" stopColor="#d4e8dc" />
        </linearGradient>
      </defs>
      <rect width="280" height="128" rx="10" fill="url(#banBg)" />
      {/* Host table top */}
      <rect x="92" y="12" width="96" height="20" rx="10" fill="#1e6b52" />
      <text x="140" y="25" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="700" letterSpacing="1.1">HOST TABLE</text>
      {/* Banquet dining rounds */}
      {[
        [52, 62], [110, 62], [170, 62], [228, 62],
        [78, 98], [140, 98], [202, 98],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="16" fill="#fffdf8" stroke="#1e6b52" strokeWidth="1.5" />
          <circle cx={cx} cy={cy} r="6.5" fill="#d49428" opacity="0.28" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => {
            const rad = (ang * Math.PI) / 180;
            return (
              <circle
                key={ang}
                cx={cx + Math.cos(rad) * 19.5}
                cy={cy + Math.sin(rad) * 19.5}
                r="2"
                fill="#1e6b52"
                opacity="0.45"
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
}

export default function WelcomePage({ onSelectTheme, onOpenBuilder }) {
  const { lang, setLang } = useI18n();
  const wt = WP_I18N[lang] || WP_I18N.en;
  const localizedCards = THEME_CARDS.map((card) => {
    const k = card.id === "corporate" ? "office" : card.id === "festive" ? "banquet" : card.id;
    return {
      ...card,
      title: wt[`${k}Title`] || card.title,
      description: wt[`${k}Desc`] || card.description,
      cta: wt[`${k}Cta`] || card.cta,
      tag: wt[`${k}Tag`] || card.tag,
      highlights: wt[`${k}Highlights`] || card.highlights,
    };
  });
  const builderPills = wt.builderPills || [
    "Round, Rect & Square Tables",
    "Stage & Mandap",
    "Doors, Walls & Partitions",
    "Import PNG / JPG / SVG / PDF",
    "Rotate, Resize & Align",
    "Export PNG & PDF",
  ];
  const featCards = wt.feats || [
    ["Shared Optimisation Engine", "Greedy warm-start + OR-Tools CP-SAT ensures zero duplicate assignments, hard constraint guarantees, and sub-second results for large halls."],
    ["Late RSVP Reallocation", "Preview minimal-move seat changes before committing. Late VIPs, Chairmen, and paid ticket holders never get downgraded to the rear."],
    ["Dynamic Registration", "Multi-step registration popup with theme-specific categories, family/group builders, custom fields, and CSV bulk import synced straight to the solver."],
    ["2D & 3D Visual Inspection", "Inspect sightlines, wheelchair routes, payment sections, and table directories in crisp 2D SVG or interactive sunlit 3D Three.js views."],
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="wp-shell">
      <header className="wp-header">
        <div className="wp-header-inner">
          <button type="button" className="wp-brand" onClick={() => scrollTo("wp-home")}>
            <BrandLogo />
            <span className="wp-brand-txt">
              <strong>{wt.brandTitle}</strong>
              <small>{wt.brandSub}</small>
            </span>
          </button>

          <nav className="wp-nav" aria-label="Primary">
            <button type="button" onClick={() => scrollTo("wp-home")}>{wt.navHome}</button>
            <button type="button" onClick={() => scrollTo("wp-features")}>{wt.navFeatures}</button>
            <button type="button" onClick={() => scrollTo("wp-about")}>{wt.navAbout}</button>
            <button type="button" onClick={() => scrollTo("wp-help")}>{wt.navHelp}</button>
          </nav>

          <div className="wp-header-cta">
            <label className="lang-picker" title="Language">
              <svg viewBox="0 0 18 18" className="lang-icon" aria-hidden="true">
                <circle cx="9" cy="9" r="6.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <ellipse cx="9" cy="9" rx="3" ry="6.8" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <line x1="2.4" y1="9" x2="15.6" y2="9" stroke="currentColor" strokeWidth="1.2" />
              </svg>
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                aria-label="Select language"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>{l.native}</option>
                ))}
              </select>
            </label>
            <button type="button" className="btn ghost" onClick={() => onOpenBuilder(null)}>
              {wt.btnBuilder}
            </button>
            <button type="button" className="btn primary" onClick={() => scrollTo("wp-themes")}>
              {wt.btnOpenStudio}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="wp-home" className="wp-hero">
          <div className="wp-hero-copy">
            <span className="wp-eyebrow">{wt.eyebrow}</span>
            <h1>{wt.heroTitle}</h1>
            <p>{wt.heroSub}</p>
            <div className="wp-hero-actions">
              <button type="button" className="btn primary wp-cta-lg" onClick={() => scrollTo("wp-themes")}>
                {wt.ctaExplore}
              </button>
              <button type="button" className="btn ghost wp-cta-lg" onClick={() => onOpenBuilder(null)}>
                {wt.ctaBuild}
              </button>
            </div>
            <div className="wp-metrics-row">
              <div>
                <strong>4</strong>
                <span>{wt.metric1 || "Independent event engines"}</span>
              </div>
              <div>
                <strong>OR-Tools</strong>
                <span>{wt.metric2 || "CP-SAT & greedy warm-start"}</span>
              </div>
              <div>
                <strong>2D &amp; 3D</strong>
                <span>{wt.metric3 || "Live floor plans + sightlines"}</span>
              </div>
              <div>
                <strong>{wt.metric4Title || "7 Languages"}</strong>
                <span>{wt.metric4 || "English & Indian scripts"}</span>
              </div>
            </div>
          </div>

          <div className="wp-hero-preview" aria-hidden="true">
            <div className="wp-preview-card">
              <div className="wp-preview-top">
                <i /><i /><i />
                <span>{wt.previewLabel || "Studio Workspace · Live Preview"}</span>
              </div>
              <ThemeIllustration id="wedding" />
              <div className="wp-preview-split">
                <ThemeIllustration id="corporate" />
                <ThemeIllustration id="concert" />
              </div>
            </div>
          </div>
        </section>

        <section id="wp-themes" className="wp-section">
          <div className="wp-section-head">
            <span className="wp-section-kicker">{wt.themesKicker}</span>
            <h2>{wt.themesTitle}</h2>
            <p>{wt.themesSub}</p>
          </div>

          <div className="wp-theme-grid">
            {localizedCards.map((card) => (
              <article
                key={card.id}
                className="wp-theme-card"
                style={{ "--card-accent": card.accent, "--card-soft": card.soft }}
              >
                <button
                  type="button"
                  className="wp-card-hit"
                  onClick={() => onSelectTheme(card.id)}
                >
                  <div className="wp-card-art-wrap">
                    <ThemeIllustration id={card.id} />
                    <span className="wp-card-tag">{card.tag}</span>
                  </div>
                  <div className="wp-card-body">
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                    <ul className="wp-card-list">
                      {card.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <span className="wp-card-btn">
                      {card.cta}
                      <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="wp-section wp-builder-band">
          <div className="wp-builder-copy">
            <span className="wp-section-kicker">{wt.builderKicker}</span>
            <h2>{wt.builderTitle}</h2>
            <p>{wt.builderSub}</p>
            <div className="wp-builder-pills">
              {builderPills.map((pill) => <span key={pill}>{pill}</span>)}
            </div>
            <div className="wp-hero-actions">
              <button type="button" className="btn primary wp-cta-lg" onClick={() => onOpenBuilder(null)}>
                {wt.builderOpen}
              </button>
              <button type="button" className="btn ghost wp-cta-lg" onClick={() => onOpenBuilder("fixed-mandap")}>
                {wt.builderMandap}
              </button>
              <button type="button" className="btn ghost wp-cta-lg" onClick={() => onOpenBuilder("fixed-courtyard")}>
                {wt.builderCourtyard}
              </button>
            </div>
          </div>
          <div className="wp-builder-visual">
            <div className="wp-blueprint">
              <svg viewBox="0 0 320 190" width="100%" aria-hidden="true">
                <defs>
                  <pattern id="wpGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#c8b79e" strokeWidth="0.6" opacity="0.6" />
                  </pattern>
                </defs>
                <rect width="320" height="190" rx="10" fill="#fffdf8" stroke="#d9c8b0" strokeWidth="1.5" />
                <rect width="320" height="190" rx="10" fill="url(#wpGrid)" />
                <rect x="96" y="18" width="128" height="32" rx="4" fill="#1e4d78" opacity="0.16" stroke="#1e4d78" strokeWidth="1.5" />
                <text x="160" y="38" textAnchor="middle" fill="#1e4d78" fontSize="9.5" fontWeight="700" letterSpacing="1.2">STAGE · 8 m × 3 m</text>
                <circle cx="80" cy="100" r="22" fill="#fceae4" stroke="#c4412a" strokeWidth="1.6" />
                <text x="80" y="103" textAnchor="middle" fill="#c4412a" fontSize="9" fontWeight="700">T1 · 10</text>
                <rect x="132" y="84" width="56" height="32" rx="5" fill="#e4f2ec" stroke="#1e6b52" strokeWidth="1.6" />
                <text x="160" y="103" textAnchor="middle" fill="#1e6b52" fontSize="8.5" fontWeight="700">VIP · 8</text>
                <circle cx="240" cy="100" r="22" fill="#e6eef6" stroke="#1e4d78" strokeWidth="1.6" strokeDasharray="4 3" />
                <text x="240" y="103" textAnchor="middle" fill="#1e4d78" fontSize="9" fontWeight="700">T3 · 10</text>
                <line x1="58" y1="148" x2="262" y2="148" stroke="#8a7562" strokeWidth="1.2" strokeDasharray="3 3" />
                <text x="160" y="162" textAnchor="middle" fill="#8a7562" fontSize="8" fontWeight="600">← 36.0 m hall width →</text>
                <rect x="138" y="176" width="44" height="10" rx="2" fill="#d4891a" opacity="0.85" />
              </svg>
            </div>
          </div>
        </section>

        <section id="wp-features" className="wp-section">
          <div className="wp-section-head">
            <span className="wp-section-kicker">{wt.featKicker || "Platform Capabilities"}</span>
            <h2>{wt.featTitle || "Built for real organisers & complex constraints"}</h2>
          </div>
          <div className="wp-feat-grid">
            {featCards.map(([title, body]) => (
              <div className="wp-feat-card" key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="wp-about" className="wp-section wp-two-col">
          <div>
            <span className="wp-section-kicker">{wt.aboutKicker || "About"}</span>
            <h2>{wt.aboutTitle || "Four independent strategies, zero cross-contamination"}</h2>
            <p>{wt.aboutBody || "Wedding planners care about families staying together, elderly warmth, wheelchair routes, and mandap visibility. Corporate teams prioritise Chairman-to-Staff hierarchy and client prestige. Concerts enforce verified ticket payments across Front, Middle, and Rear sections with zero heating or age rules. Banquets pack dining groups cleanly into tables."}</p>
          </div>
          <div id="wp-help" className="wp-help-card">
            <span className="wp-section-kicker">{wt.helpKicker || "Quick Help"}</span>
            <h3>{wt.helpTitle || "How to get started"}</h3>
            <ol>
              <li>{wt.help1 || "Pick one of the four Event Themes above or click Build Your Own Layout."}</li>
              <li>{wt.help2 || "Use the collapsible left sidebar to switch between Dashboard, Floor Plan, Registration, Guest List, Seating Allocation, Late RSVP, Layout Builder, and Event Settings."}</li>
              <li>{wt.help3 || "Run Seating Allocation to optimise, then preview any late RSVP change before approving it."}</li>
            </ol>
          </div>
        </section>
      </main>

      <footer className="wp-footer">
        <span>{wt.footerLeft || "Event Seating Studio"}</span>
        <span>{wt.footerRight || "Wedding · Office · Concert · Banquet"}</span>
      </footer>
    </div>
  );
}
