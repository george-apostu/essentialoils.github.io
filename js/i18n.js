/**
 * Internationalization (i18n) Module
 * Handles language detection, switching, and translation for the Essential Oils website
 * 
 * Note: Translations are embedded directly to avoid CORS issues when opening HTML files directly
 */

(function(global) {
    'use strict';

    // Configuration
    const CONFIG = {
        defaultLanguage: 'en',
        supportedLanguages: ['en', 'de', 'fr', 'it', 'es', 'ro'],
        storageKey: 'essentialoils_language'
    };

    // Language name mappings for display
    const LANGUAGE_NAMES = {
        en: '🇬🇧 English',
        de: '🇩🇪 Deutsch',
        fr: '🇫🇷 Français',
        it: '🇮🇹 Italiano',
        es: '🇪🇸 Español',
        ro: '🇷🇴 Română'
    };

    // Browser language to supported language mapping
    const LANGUAGE_MAP = {
        'en': 'en', 'en-US': 'en', 'en-GB': 'en', 'en-AU': 'en', 'en-CA': 'en',
        'de': 'de', 'de-DE': 'de', 'de-AT': 'de', 'de-CH': 'de',
        'fr': 'fr', 'fr-FR': 'fr', 'fr-CA': 'fr', 'fr-CH': 'fr', 'fr-BE': 'fr',
        'it': 'it', 'it-IT': 'it', 'it-CH': 'it',
        'es': 'es', 'es-ES': 'es', 'es-MX': 'es', 'es-AR': 'es', 'es-CO': 'es', 'es-CL': 'es',
        'ro': 'ro', 'ro-RO': 'ro', 'ro-MD': 'ro'
    };

    // Embedded translations
    const TRANSLATIONS = {
        en: {
            "meta": {
                "title": "Essential Oils Guide & Recipes – Aromatherapy Reference & Recipes",
                "description": "Explore 150+ essential oils, 590+ diffuser recipes, and safety notes for pregnancy and children. An educational aromatherapy reference with blends and a shopping list.",
                "ogTitle": "Essential Oils Guide & Recipes – Aromatherapy Reference & Recipes",
                "ogDescription": "150+ oils • 590+ diffuser recipes • safety notes for pregnancy and children. An educational aromatherapy reference. Rated 4.9.",
                "twitterTitle": "Essential Oils Guide & Recipes",
                "twitterDescription": "150+ oils, 590+ diffuser recipes, and safety notes. An educational aromatherapy reference. Rated 4.9."
            },
            "nav": {
                "home": "Home",
                "benefits": "Benefits",
                "health": "Ideas",
                "howToUse": "How to Use",
                "faq": "FAQ",
                "download": "Download",
                "getTheApp": "Get The App"
            },
            "hero": {
                "headline": "Your Aromatherapy Reference & Recipe Library",
                "subheadline": "Explore 150+ essential oils, 590+ diffuser recipes, and safety notes for pregnancy and children — a practical guide for blending, learning, and everyday aromatic routines.",
                "downloadAppStore": "Download Free on App Store",
                "downloadAppStoreMobile": "Download Free<br>on App Store",
                "subscribeTips": "Subscribe for Aromatherapy Notes",
                "subscribeTipsMobile": "Subscribe for<br>Aromatherapy Notes"
            },
            "benefits": {
                "section1": {
                    "title": "A Library of Traditional Uses",
                    "description": "Browse traditional aromatherapy notes for everyday routines, rest, and the atmosphere of a room, plus safety notes for pregnancy and children. Each entry is an educational reference: how people have used an oil in a diffuser or, diluted, on the skin, and what to avoid. It is not a treatment plan.",
                    "highlight": "Learn traditional uses. Read the safety notes first."
                },
                "kidsPregnancy": {
                    "title": "Safety Notes for Children & Pregnancy",
                    "description": "Educational notes for infants, children, and pregnancy, including dilution ideas by age and trimester and oils many people choose to avoid. Talk to a healthcare professional before using essential oils with children or during pregnancy. This is a reference, not a care plan.",
                    "highlight": "Safety notes for your family — not medical advice."
                },
                "section2": {
                    "title": "Oil Profiles in Your Pocket",
                    "description": "Read profiles for 150+ essential oils. See how each oil is traditionally used, plus safety notes for the diffuser and for diluted skin contact. Useful if you are new to aromatherapy or already blending.",
                    "highlight": "Your pocket aromatherapy reference."
                },
                "section3": {
                    "title": "Never Run Out of Your Favorites",
                    "description": "Track your personal oil collection and instantly see which diffuser recipes you can make with the oils you already own. Keep a shopping list with purchase history and get smart restock suggestions, so you always know what to buy next.",
                    "highlight": "Your collection, ready when you blend."
                },
                "section4": {
                    "title": "Set the Scent of a Room",
                    "description": "Open 590+ diffuser recipes people use for a brighter room, a sense of calm, or a restful evening. Save favorites and create your own blends from the oils you already own.",
                    "highlight": "A blend for the moment."
                },
                "section5": {
                    "title": "A Daily Oil to Explore",
                    "description": "Get a daily oil spotlight and practical notes on traditional aromatic use. Learn how people bring essential oils into ordinary routines — as education, not a promise of results.",
                    "highlight": "Learn a little more each day."
                }
            },
            "healthBenefits": {
                "title": "Everyday Aromatic Ideas",
                "subtitle": "Traditional uses many people explore. Educational information, not medical advice.",
                "cards": {
                    "sleep": {
                        "title": "Restful Evenings",
                        "description": "Many people diffuse lavender or cedarwood in the evening. Traditionally used to support a sense of calm at bedtime."
                    },
                    "stress": {
                        "title": "A Sense of Calm",
                        "description": "Many people use bergamot or ylang ylang when they want a quieter moment. These scents are traditionally used to support a sense of calm."
                    },
                    "focus": {
                        "title": "A Brighter Room",
                        "description": "Many people diffuse peppermint or lemon when they want a brighter atmosphere for reading or work."
                    },
                    "immune": {
                        "title": "Crisp, Clean Scents",
                        "description": "Many people diffuse tea tree or eucalyptus for a clean, crisp scent in a room. Traditionally used in aromatic routines."
                    },
                    "pain": {
                        "title": "Quiet Rituals",
                        "description": "Many people use diluted frankincense or chamomile on the skin as part of a calming ritual. Follow the safety notes and patch-test first."
                    },
                    "mood": {
                        "title": "A Lighter Atmosphere",
                        "description": "Many people use citrus oils such as orange or grapefruit when they want a lighter mood in the room. Traditionally used for a pleasant scent."
                    }
                }
            },
            "howToUse": {
                "title": "Simple Ways to Enjoy Essential Oils",
                "subtitle": "Aromatic ideas and diluted skin contact — not for swallowing",
                "methods": {
                    "diffusion": {
                        "title": "Diffusion",
                        "description": "Add 3–5 drops to a diffuser to scent a room. A simple way to enjoy aromatherapy in a space."
                    },
                    "topical": {
                        "title": "Topical",
                        "description": "Dilute with a carrier oil and apply to pulse points or temples. Always patch-test first."
                    },
                    "inhalation": {
                        "title": "Inhalation",
                        "description": "Smell the oil from the bottle or use a diffuser. For steam, add a few drops to a bowl of hot water and inhale the vapor with care. Do not swallow the water or the oil."
                    },
                    "bath": {
                        "title": "Bath",
                        "description": "Mix 5–10 drops with a carrier oil or Epsom salts, then add that mixture to a warm bath."
                    }
                }
            },
            "faq": {
                "title": "Frequently Asked Questions",
                "subtitle": "Everything you need to know about essential oils and our app",
                "q1": {
                    "question": "What are essential oils and how do they work?",
                    "answer": "Essential oils are concentrated plant extracts that carry a plant's scent. People use them as aromatherapy, by enjoying the scent or by diluting them before they touch the skin. This app explains traditional uses and safety notes. It does not describe oils as medicine."
                },
                "q2": {
                    "question": "Does this app recommend swallowing essential oils?",
                    "answer": "No. This app does not recommend swallowing essential oils or using them in food or drink. Some oils are toxic if swallowed. Questions about internal use belong with a qualified healthcare professional. The safety notes in the app are educational only."
                },
                "q3": {
                    "question": "How do I choose the right essential oil for my needs?",
                    "answer": "Browse traditional-use notes or the library of 150+ oils. Each profile covers traditional aromatic use, diluted skin contact, and safety notes. Many people start with lavender for a calm scent or peppermint for a fresh scent."
                },
                "q4": {
                    "question": "What is the difference between pure and synthetic oils?",
                    "answer": "Pure essential oils are plant extracts without added synthetic fragrance. Synthetic fragrances may smell similar but are not the same plant extract. This app is a reference for traditional aromatic use. It does not promise a health result."
                },
                "q5": {
                    "question": "Can I use essential oils during pregnancy?",
                    "answer": "Some essential oils are best avoided during pregnancy, especially in the first trimester. The pregnancy section is a safety reference with dilution notes and oils many people avoid. It is not medical advice. Talk to a healthcare professional before using any essential oil during pregnancy."
                },
                "q6": {
                    "question": "How should I store my essential oils?",
                    "answer": "Store essential oils in dark glass bottles (amber or cobalt blue) away from direct sunlight and heat. Keep them in a cool, dry place with tightly closed caps. Most oils last 2-5 years when stored properly, though citrus oils have a shorter shelf life of 1-2 years. Our app includes a tracking feature to monitor your oil inventory."
                },
                "q7": {
                    "question": "What is a carrier oil and why do I need one?",
                    "answer": "Carrier oils are neutral plant oils (like coconut, jojoba, or almond oil) used to dilute essential oils before topical application. They \"carry\" the essential oil onto your skin safely, preventing irritation or sensitivity reactions. A typical dilution is 2-3 drops of essential oil per teaspoon of carrier oil for adults."
                },
                "q8": {
                    "question": "Can children use essential oils safely?",
                    "answer": "Children's skin is more sensitive, and some oils, including eucalyptus and peppermint, are often avoided for young children. The kids section is an educational safety reference with age notes. Talk to a healthcare professional before using essential oils with children. This app does not give a dose for a child."
                },
                "q9": {
                    "question": "How many drops of essential oil should I use?",
                    "answer": "For a diffuser, a common educational note is 3–5 drops in the water reservoir. For adult skin, a common note is a 1–3% dilution in a carrier oil. For a bath, mix 5–10 drops into a carrier oil or salts before they meet the water. These are educational notes for scent and skin, not a dose for a medical condition."
                },
                "q10": {
                    "question": "What are the best essential oils for beginners?",
                    "answer": "Popular starting points are lavender for a calm scent and evening routines, peppermint for a fresh scent, lemon for a bright scent and household cleaning, tea tree for skin-care routines after a patch test, and frankincense as a classic aromatic oil. Dilute before skin contact. This is not a treatment guide."
                },
                "q11": {
                    "question": "How long do essential oils last?",
                    "answer": "Shelf life varies by oil type. Most essential oils last 2-5 years when stored properly. Citrus oils (lemon, orange, grapefruit) have shorter shelf lives of 1-2 years. Woody oils (sandalwood, cedarwood) and some florals can last 6-8 years or more. Our inventory tracking feature helps you monitor freshness dates."
                },
                "q12": {
                    "question": "Can I mix different essential oils together?",
                    "answer": "Yes. Blending creates a custom scent. The app includes 590+ diffuser recipes and lets you save your own. Start with two or three oils."
                },
                "q13": {
                    "question": "What's the difference between diffusing and topical application?",
                    "answer": "Diffusing sends scent into the air. Many people use it for the atmosphere of a room. Topical use means a diluted oil on the skin and needs a carrier oil and a patch test. The app explains both as educational notes. It does not recommend swallowing oils."
                },
                "q14": {
                    "question": "Where do the notes in the app come from?",
                    "answer": "Entries draw on published aromatherapy literature and traditional use. They are educational information only. This app does not diagnose, treat, cure, or prevent any disease. Talk to a healthcare professional about medical concerns."
                },
                "q15": {
                    "question": "How can the Essential Oils app help me?",
                    "answer": "The app is an educational aromatherapy reference. Browse traditional-use notes, 150+ oil profiles, and 590+ diffuser recipes. Read safety notes for pregnancy and children, track the oils you own, and save recipes. Free on iOS and Android."
                }
            },
            "testimonials": {
                "title": "Loved by Thousands",
                "subtitle": "People who blend and learn aromatherapy",
                "quotes": [{"text": "The oil library and safety notes are clear, and tracking my inventory saves me time. I recommend it to anyone learning aromatherapy."}, {"text": "As a beginner, the recipes made blending diffuser mixes easy and fun. Search helps me find an oil or a recipe quickly."}, {"text": "The comprehensive oil database and safety notes give me confidence in using essential oils. Saving favorites and notes keeps my blends organized perfectly."}, {"text": "The traditional-use library is easy to browse, and the safety notes remind me to check before I diffuse or dilute. It has become my everyday aromatherapy reference."}]
            },
            "download": {
                "title": "Start Exploring Today",
                "subtitle": "Download the educational reference: 150+ oils, 590+ diffuser recipes, and safety notes for pregnancy and children. Rated 4.9.",
                "button": "Download Free on App Store",
                "buttonMobile": "Download Free<br>on App Store",
                "appStoreAlt": "Download on App Store",
                "googlePlayAlt": "Get it on Google Play"
            },
            "socialShare": {
                "label": "Share with friends:"
            },
            "subscribe": {
                "title": "Aromatherapy Notes by Email",
                "subtitle": "Occasional recipes, app news, and educational notes. No medical advice.",
                "privacy": "🔒 We respect your privacy. Unsubscribe at any time."
            },
            "footer": {
                "about": {
                    "title": "About Essential Oils Guide & Recipes.",
                    "description": "Essential oils, diffuser recipes, and safety notes in one app — an educational aromatherapy reference for blending and learning."
                },
                "siteLinks": {
                    "title": "Site links.",
                    "home": "Home",
                    "benefits": "Benefits",
                    "health": "Ideas",
                    "howToUse": "How to Use",
                    "faq": "FAQ",
                    "download": "Download",
                    "terms": "Terms of Service",
                    "privacy": "Privacy Policy"
                },
                "contact": {
                    "title": "Contact Us.",
                    "description": "Independently developed by Appostu SRL.",
                    "help": "Need help or have a question? Contact us at:"
                },
                "copyright": "© Copyright Essential Oils Guide & Recipes",
                "designBy": "Design by styleshout",
                "banner": "Educational information only, not medical advice. This app does not diagnose, treat, cure or prevent any disease. Talk to a healthcare professional before using essential oils, especially during pregnancy, with children, pets, or if you have a medical condition.",
                "disclaimer1": "Educational information only, not medical advice. This app does not diagnose, treat, cure or prevent any disease. Talk to a healthcare professional before using essential oils, especially during pregnancy, with children, pets, or if you have a medical condition. Statements have not been evaluated by the U.S. Food and Drug Administration.",
                "disclaimer2": "Independently developed by Appostu SRL. This app contains original content and is not affiliated with, endorsed by, or sponsored by any essential oil company or brand.",
                "backToTop": "Back to Top"
            },
            "language": {
                "current": "English"
            }
        },
        de: {
            "meta": {
                "title": "Ätherische Öle Guide & Rezepte – Aromatherapie-Nachschlagewerk und Rezepte",
                "description": "Entdecken Sie 150+ ätherische Öle, 590+ Diffuser-Rezepte und Sicherheitshinweise für Schwangerschaft und Kinder. Ein edukatives Aromatherapie-Nachschlagewerk mit Mischungen und Einkaufsliste.",
                "ogTitle": "Ätherische Öle Guide & Rezepte – Aromatherapie-Nachschlagewerk und Rezepte",
                "ogDescription": "150+ Öle · 590+ Diffuser-Rezepte · Sicherheitshinweise für Schwangerschaft und Kinder. Ein edukatives Aromatherapie-Nachschlagewerk. Bewertung 4,9.",
                "twitterTitle": "Ätherische Öle Guide & Rezepte",
                "twitterDescription": "150+ Öle, 590+ Diffuser-Rezepte und Sicherheitshinweise. Ein edukatives Aromatherapie-Nachschlagewerk. Bewertung 4,9."
            },
            "nav": {
                "home": "Start",
                "benefits": "Vorteile",
                "health": "Ideen",
                "howToUse": "Anwendung",
                "faq": "FAQ",
                "download": "Herunterladen",
                "getTheApp": "App holen"
            },
            "hero": {
                "headline": "Ihr Aromatherapie-Nachschlagewerk und Rezeptbuch",
                "subheadline": "Entdecken Sie 150+ ätherische Öle, 590+ Diffuser-Rezepte und Sicherheitshinweise für Schwangerschaft und Kinder — ein praktischer Leitfaden zum Mischen, Lernen und für duftende Alltagsroutinen.",
                "downloadAppStore": "Kostenlos im App Store herunterladen",
                "downloadAppStoreMobile": "Kostenlos im<br>App Store herunterladen",
                "subscribeTips": "Aromatherapie-Notizen abonnieren",
                "subscribeTipsMobile": "Aromatherapie-<br>Notizen abonnieren"
            },
            "benefits": {
                "section1": {
                    "title": "Eine Bibliothek traditioneller Anwendungen",
                    "description": "Stöbern Sie in traditionellen Aromatherapie-Notizen zu Alltag, Ruhe und Raumatmosphäre sowie in Sicherheitshinweisen für Schwangerschaft und Kinder. Jeder Eintrag ist eine Bildungsreferenz: wie Menschen ein Öl im Diffuser oder, verdünnt, auf der Haut verwendet haben und was sie meiden. Kein Behandlungsplan.",
                    "highlight": "Traditionelle Anwendungen kennenlernen. Zuerst die Sicherheitshinweise lesen."
                },
                "kidsPregnancy": {
                    "title": "Sicherheitshinweise für Kinder und Schwangerschaft",
                    "description": "Bildungsnotizen für Babys, Kinder und die Schwangerschaft, einschließlich Verdünnungsideen nach Alter und Trimester und Ölen, die viele Menschen meiden. Sprechen Sie mit einer medizinischen Fachperson, bevor Sie ätherische Öle bei Kindern oder in der Schwangerschaft verwenden. Dies ist eine Referenz, kein Versorgungsplan.",
                    "highlight": "Sicherheitshinweise für Ihre Familie — keine medizinische Beratung."
                },
                "section2": {
                    "title": "Ölprofile für die Hosentasche",
                    "description": "Lesen Sie Profile zu 150+ ätherischen Ölen. Sehen Sie, wie jedes Öl traditionell verwendet wird, plus Sicherheitshinweise für den Diffuser und für verdünnten Hautkontakt. Nützlich für Einsteiger und für alle, die schon mischen.",
                    "highlight": "Ihr Aromatherapie-Nachschlagewerk für die Tasche."
                },
                "section3": {
                    "title": "Nie wieder ohne Ihre Favoriten",
                    "description": "Verfolgen Sie Ihre persönliche Ölsammlung und sehen Sie sofort, welche Diffuser-Rezepte Sie mit Ihren vorhandenen Ölen zubereiten können. Führen Sie eine Einkaufsliste mit Kaufhistorie und erhalten Sie intelligente Nachbestellvorschläge – so wissen Sie immer, was Sie als Nächstes kaufen sollten.",
                    "highlight": "Ihre Sammlung, bereit wenn Sie mischen."
                },
                "section4": {
                    "title": "Den Duft eines Raumes setzen",
                    "description": "Öffnen Sie 590+ Diffuser-Rezepte, die viele Menschen für einen frischeren Raum, ein Gefühl der Ruhe oder einen geruhsamen Abend nutzen. Speichern Sie Favoriten und mischen Sie eigene Düfte aus den Ölen, die Sie schon haben.",
                    "highlight": "Eine Mischung für den Moment."
                },
                "section5": {
                    "title": "Täglich ein Öl zum Entdecken",
                    "description": "Erhalten Sie täglich ein Öl im Blickpunkt und praktische Notizen zur traditionellen aromatischen Verwendung. Sehen Sie, wie Menschen ätherische Öle in gewöhnliche Routinen einbauen — als Bildung, nicht als Ergebnisversprechen.",
                    "highlight": "Jeden Tag ein wenig dazulernen."
                }
            },
            "healthBenefits": {
                "title": "Aromatische Ideen für den Alltag",
                "subtitle": "Traditionelle Anwendungen, die viele Menschen erkunden. Bildungsinformationen, keine medizinische Beratung.",
                "cards": {
                    "sleep": {
                        "title": "Ruhige Abende",
                        "description": "Viele Menschen verduften abends Lavendel oder Zedernholz. Traditionell verwendet, um ein Gefühl der Ruhe zur Schlafenszeit zu unterstützen."
                    },
                    "stress": {
                        "title": "Ein Gefühl der Ruhe",
                        "description": "Viele Menschen nutzen Bergamotte oder Ylang-Ylang, wenn sie einen ruhigeren Moment möchten. Diese Düfte werden traditionell verwendet, um ein Gefühl der Ruhe zu unterstützen."
                    },
                    "focus": {
                        "title": "Ein frischerer Raum",
                        "description": "Viele Menschen verduften Pfefferminze oder Zitrone, wenn sie eine frischere Atmosphäre zum Lesen oder Arbeiten möchten."
                    },
                    "immune": {
                        "title": "Klare, frische Düfte",
                        "description": "Viele Menschen verduften Teebaum oder Eukalyptus für einen klaren, frischen Duft im Raum. Traditionell in aromatischen Routinen verwendet."
                    },
                    "pain": {
                        "title": "Ruhige Rituale",
                        "description": "Viele Menschen verwenden verdünnten Weihrauch oder Kamille auf der Haut als Teil eines ruhigen Rituals. Lesen Sie die Sicherheitshinweise und machen Sie zuerst einen Patch-Test."
                    },
                    "mood": {
                        "title": "Eine leichtere Atmosphäre",
                        "description": "Viele Menschen nutzen Zitrusöle wie Orange oder Grapefruit, wenn sie eine leichtere Stimmung im Raum möchten. Traditionell für einen angenehmen Duft verwendet."
                    }
                }
            },
            "howToUse": {
                "title": "Einfache Wege, ätherische Öle zu genießen",
                "subtitle": "Aromatische Ideen und verdünnter Hautkontakt — nicht zum Schlucken",
                "methods": {
                    "diffusion": {
                        "title": "Verdunstung",
                        "description": "Geben Sie 3–5 Tropfen in einen Diffuser, um einen Raum zu beduften. Eine einfache Art, Aromatherapie in einem Raum zu genießen."
                    },
                    "topical": {
                        "title": "Topisch",
                        "description": "Mit einem Trägeröl verdünnen und auf Pulspunkte oder Schläfen auftragen. Immer zuerst einen Patch-Test machen."
                    },
                    "inhalation": {
                        "title": "Inhalation",
                        "description": "Riechen Sie am Öl aus der Flasche oder nutzen Sie einen Diffuser. Für Dampf geben Sie einige Tropfen in eine Schüssel heißes Wasser und atmen den Dampf vorsichtig ein. Schlucken Sie weder das Wasser noch das Öl."
                    },
                    "bath": {
                        "title": "Bad",
                        "description": "Mischen Sie 5–10 Tropfen mit einem Trägeröl oder Bittersalz und geben Sie die Mischung dann in ein warmes Bad."
                    }
                }
            },
            "faq": {
                "title": "Häufig gestellte Fragen",
                "subtitle": "Alles, was Sie über ätherische Öle und unsere App wissen müssen",
                "q1": {
                    "question": "Was sind ätherische Öle und wie funktionieren sie?",
                    "answer": "Ätherische Öle sind konzentrierte Pflanzenauszüge, die den Duft einer Pflanze tragen. Menschen nutzen sie als Aromatherapie, indem sie den Duft genießen oder sie verdünnen, bevor sie die Haut berühren. Diese App erklärt traditionelle Anwendungen und Sicherheitshinweise. Sie beschreibt Öle nicht als Medizin."
                },
                "q2": {
                    "question": "Empfiehlt diese App, ätherische Öle zu schlucken?",
                    "answer": "Nein. Diese App empfiehlt nicht, ätherische Öle zu schlucken oder sie Speisen oder Getränken zuzusetzen. Manche Öle sind giftig, wenn man sie schluckt. Fragen zur inneren Anwendung gehören zu einer qualifizierten medizinischen Fachperson. Die Sicherheitshinweise in der App dienen nur der Bildung."
                },
                "q3": {
                    "question": "Wie wähle ich das richtige ätherische Öl für meine Bedürfnisse?",
                    "answer": "Stöbern Sie in Notizen zur traditionellen Verwendung oder in der Bibliothek von 150+ Ölen. Jedes Profil beschreibt traditionelle aromatische Verwendung, verdünnten Hautkontakt und Sicherheitshinweise. Viele beginnen mit Lavendel für einen ruhigen Duft oder Pfefferminze für einen frischen Duft."
                },
                "q4": {
                    "question": "Was ist der Unterschied zwischen reinen und synthetischen Ölen?",
                    "answer": "Reine ätherische Öle sind Pflanzenauszüge ohne zugesetzten synthetischen Duft. Synthetische Düfte können ähnlich riechen, sind aber nicht derselbe Pflanzenauszug. Diese App ist eine Referenz für traditionelle aromatische Verwendung. Sie verspricht kein gesundheitliches Ergebnis."
                },
                "q5": {
                    "question": "Kann ich ätherische Öle während der Schwangerschaft verwenden?",
                    "answer": "Manche ätherischen Öle meidet man in der Schwangerschaft besser, besonders im ersten Trimester. Der Schwangerschaftsbereich ist eine Sicherheitsreferenz mit Verdünnungshinweisen und Ölen, die viele Menschen meiden. Das ist keine medizinische Beratung. Sprechen Sie mit einer medizinischen Fachperson, bevor Sie in der Schwangerschaft ein ätherisches Öl verwenden."
                },
                "q6": {
                    "question": "Wie sollte ich meine ätherischen Öle lagern?",
                    "answer": "Lagern Sie ätherische Öle in dunklen Glasflaschen (bernsteinfarben oder kobaltblau) fern von direktem Sonnenlicht und Hitze. Bewahren Sie sie an einem kühlen, trockenen Ort mit fest verschlossenen Kappen auf. Die meisten Öle halten 2-5 Jahre bei richtiger Lagerung, obwohl Zitrusöle eine kürzere Haltbarkeit von 1-2 Jahren haben. Unsere App enthält eine Nachverfolgungsfunktion zur Überwachung Ihres Ölinventars."
                },
                "q7": {
                    "question": "Was ist ein Trägeröl und warum brauche ich eines?",
                    "answer": "Trägeröle sind neutrale Pflanzenöle (wie Kokos, Jojoba oder Mandelöl), die verwendet werden, um ätherische Öle vor der topischen Anwendung zu verdünnen. Sie 'tragen' das ätherische Öl sicher auf Ihre Haut und verhindern Reizungen oder Empfindlichkeitsreaktionen. Eine typische Verdünnung ist 2-3 Tropfen ätherisches Öl pro Teelöffel Trägeröl für Erwachsene."
                },
                "q8": {
                    "question": "Können Kinder ätherische Öle sicher verwenden?",
                    "answer": "Die Haut von Kindern ist empfindlicher, und manche Öle, darunter Eukalyptus und Pfefferminze, werden bei kleinen Kindern oft gemieden. Der Kinderbereich ist eine Bildungsreferenz zur Sicherheit mit Hinweisen zum Alter. Sprechen Sie mit einer medizinischen Fachperson, bevor Sie ätherische Öle bei Kindern verwenden. Diese App gibt keine Dosis für ein Kind an."
                },
                "q9": {
                    "question": "Wie viele Tropfen ätherisches Öl sollte ich verwenden?",
                    "answer": "Für einen Diffuser lautet eine übliche Bildungsnotiz 3–5 Tropfen im Wasserbehälter. Für die Haut Erwachsener lautet eine übliche Notiz eine Verdünnung von 1–3 % in einem Trägeröl. Für ein Bad mischen Sie 5–10 Tropfen in ein Trägeröl oder in Salz, bevor sie das Wasser berühren. Das sind Bildungsnotizen zu Duft und Haut, keine Dosis für eine Erkrankung."
                },
                "q10": {
                    "question": "Was sind die besten ätherischen Öle für Anfänger?",
                    "answer": "Beliebte Ausgangspunkte sind Lavendel für einen ruhigen Duft und Abendroutinen, Pfefferminze für einen frischen Duft, Zitrone für einen hellen Duft und die Haushaltsreinigung, Teebaum für Hautpflege-Routinen nach einem Patch-Test und Weihrauch als klassisches aromatisches Öl. Vor Hautkontakt verdünnen. Das ist kein Behandlungsleitfaden."
                },
                "q11": {
                    "question": "Wie lange halten ätherische Öle?",
                    "answer": "Die Haltbarkeit variiert je nach Öltyp. Die meisten ätherischen Öle halten 2-5 Jahre bei richtiger Lagerung. Zitrusöle (Zitrone, Orange, Grapefruit) haben kürzere Haltbarkeiten von 1-2 Jahren. Hölzige Öle (Sandelholz, Zeder) und einige Blütenöle können 6-8 Jahre oder länger halten. Unsere Inventar-Nachverfolgungsfunktion hilft Ihnen, Frischheitsdaten zu überwachen."
                },
                "q12": {
                    "question": "Kann ich verschiedene ätherische Öle mischen?",
                    "answer": "Ja. Mischen erzeugt einen eigenen Duft. Die App enthält 590+ Diffuser-Rezepte und lässt Sie eigene speichern. Beginnen Sie mit zwei oder drei Ölen."
                },
                "q13": {
                    "question": "Was ist der Unterschied zwischen Verdunsten und topischer Anwendung?",
                    "answer": "Ein Diffuser gibt Duft an die Luft ab. Viele Menschen nutzen ihn für die Atmosphäre eines Raumes. Auftragen auf die Haut bedeutet ein verdünntes Öl und braucht ein Trägeröl sowie einen Patch-Test. Die App erklärt beides als Bildungsnotizen. Sie empfiehlt nicht, Öle zu schlucken."
                },
                "q14": {
                    "question": "Woher stammen die Notizen in der App?",
                    "answer": "Die Einträge stützen sich auf veröffentlichte Aromatherapie-Literatur und traditionelle Verwendung. Sie sind nur Bildungsinformationen. Diese App diagnostiziert keine Krankheit, behandelt sie nicht, heilt sie nicht und beugt ihr nicht vor. Sprechen Sie mit einer medizinischen Fachperson über gesundheitliche Fragen."
                },
                "q15": {
                    "question": "Wie kann die Ätherische Öle App mir helfen?",
                    "answer": "Die App ist ein edukatives Aromatherapie-Nachschlagewerk. Stöbern Sie in Notizen zur traditionellen Verwendung, 150+ Ölprofilen und 590+ Diffuser-Rezepten. Lesen Sie Sicherheitshinweise für Schwangerschaft und Kinder, verfolgen Sie Ihre Öle und speichern Sie Rezepte. Kostenlos für iOS und Android."
                }
            },
            "testimonials": {
                "title": "Geliebt von Tausenden",
                "subtitle": "Menschen, die mischen und Aromatherapie lernen",
                "quotes": [{"text": "Die Ölbibliothek und die Sicherheitshinweise sind klar, und das Verfolgen meines Inventars spart Zeit. Ich empfehle sie allen, die Aromatherapie lernen."}, {"text": "Als Einsteiger haben die Rezepte das Mischen für den Diffuser einfach und unterhaltsam gemacht. Die Suche hilft mir, schnell ein Öl oder ein Rezept zu finden."}, {"text": "Die umfassende Öldatenbank und Sicherheitshinweise geben mir Vertrauen bei der Verwendung ätherischer Öle. Favoriten und Notizen zu speichern hält meine Mischungen perfekt organisiert."}, {"text": "Die Bibliothek traditioneller Anwendungen lässt sich leicht durchstöbern, und die Sicherheitshinweise erinnern mich, vor dem Verduften oder Verdünnen nachzusehen. Sie ist mein alltägliches Aromatherapie-Nachschlagewerk geworden."}]
            },
            "download": {
                "title": "Heute mit dem Entdecken beginnen",
                "subtitle": "Laden Sie das edukative Nachschlagewerk herunter: 150+ Öle, 590+ Diffuser-Rezepte und Sicherheitshinweise für Schwangerschaft und Kinder. Bewertung 4,9.",
                "button": "Kostenlos im App Store herunterladen",
                "buttonMobile": "Kostenlos<br>im App Store herunterladen",
                "appStoreAlt": "Im App Store herunterladen",
                "googlePlayAlt": "Bei Google Play holen"
            },
            "socialShare": {
                "label": "Mit Freunden teilen:"
            },
            "subscribe": {
                "title": "Aromatherapie-Notizen per E-Mail",
                "subtitle": "Gelegentlich Rezepte, Neuigkeiten zur App und Bildungsnotizen. Keine medizinische Beratung.",
                "privacy": "Wir respektieren Ihre Privatsphäre. Jederzeit abbestellen."
            },
            "footer": {
                "about": {
                    "title": "Über Ätherische Öle Guide & Rezepte.",
                    "description": "Ätherische Öle, Diffuser-Rezepte und Sicherheitshinweise in einer App — ein edukatives Aromatherapie-Nachschlagewerk zum Mischen und Lernen."
                },
                "siteLinks": {
                    "title": "Seitenlinks.",
                    "home": "Start",
                    "benefits": "Vorteile",
                    "health": "Ideen",
                    "howToUse": "Anwendung",
                    "faq": "FAQ",
                    "download": "Herunterladen",
                    "terms": "Nutzungsbedingungen",
                    "privacy": "Datenschutzrichtlinie"
                },
                "contact": {
                    "title": "Kontakt.",
                    "description": "Unabhängig entwickelt von Appostu SRL.",
                    "help": "Brauchen Sie Hilfe oder haben Sie eine Frage? Kontaktieren Sie uns unter:"
                },
                "copyright": "© Copyright Ätherische Öle Guide & Rezepte",
                "designBy": "Design von styleshout",
                "banner": "Nur Bildungsinformationen, keine medizinische Beratung. Diese App diagnostiziert keine Krankheit, behandelt sie nicht, heilt sie nicht und beugt ihr nicht vor. Sprechen Sie mit einer medizinischen Fachperson, bevor Sie ätherische Öle verwenden, besonders in der Schwangerschaft, bei Kindern, Haustieren oder wenn Sie eine Erkrankung haben.",
                "disclaimer1": "Nur Bildungsinformationen, keine medizinische Beratung. Diese App diagnostiziert keine Krankheit, behandelt sie nicht, heilt sie nicht und beugt ihr nicht vor. Sprechen Sie mit einer medizinischen Fachperson, bevor Sie ätherische Öle verwenden, besonders in der Schwangerschaft, bei Kindern, Haustieren oder wenn Sie eine Erkrankung haben.",
                "disclaimer2": "Unabhängig entwickelt von Appostu SRL. Diese App enthält originelle Inhalte und ist nicht mit einem Hersteller oder einer Marke für ätherische Öle verbunden, von diesem unterstützt oder gesponsert.",
                "backToTop": "Nach oben"
            },
            "language": {
                "current": "Deutsch"
            }
        },
        fr: {
            "meta": {
                "title": "Guide des Huiles Essentielles & Recettes – Référence d'aromathérapie et recettes",
                "description": "Explorez 150+ huiles essentielles, 590+ recettes pour diffuseur et des notes de sécurité pour la grossesse et les enfants. Une référence éducative d'aromathérapie, avec des mélanges et une liste de courses.",
                "ogTitle": "Guide des Huiles Essentielles & Recettes – Référence d'aromathérapie et recettes",
                "ogDescription": "150+ huiles · 590+ recettes pour diffuseur · notes de sécurité grossesse et enfants. Une référence éducative d'aromathérapie. Note 4,9.",
                "twitterTitle": "Guide des Huiles Essentielles & Recettes",
                "twitterDescription": "150+ huiles, 590+ recettes pour diffuseur et des notes de sécurité. Une référence éducative d'aromathérapie. Note 4,9."
            },
            "nav": {
                "home": "Accueil",
                "benefits": "Avantages",
                "health": "Idées",
                "howToUse": "Utilisation",
                "faq": "FAQ",
                "download": "Télécharger",
                "getTheApp": "Obtenir l'App"
            },
            "hero": {
                "headline": "Votre référence d'aromathérapie et vos recettes",
                "subheadline": "Explorez 150+ huiles essentielles, 590+ recettes pour diffuseur et des notes de sécurité pour la grossesse et les enfants — un guide pratique pour mélanger, apprendre et parfumer le quotidien.",
                "downloadAppStore": "Télécharger Gratuitement sur l'App Store",
                "downloadAppStoreMobile": "Télécharger Gratuitement<br>sur l'App Store",
                "subscribeTips": "Recevoir des notes d'aromathérapie",
                "subscribeTipsMobile": "Recevoir des notes<br>d'aromathérapie"
            },
            "benefits": {
                "section1": {
                    "title": "Une bibliothèque d'usages traditionnels",
                    "description": "Parcourez des notes d'aromathérapie traditionnelle sur les routines du quotidien, le repos et l'ambiance d'une pièce, ainsi que des notes de sécurité pour la grossesse et les enfants. Chaque fiche est une référence éducative : comment les gens ont utilisé une huile en diffusion ou, diluée, sur la peau, et ce qu'il vaut mieux éviter. Ce n'est pas un plan de soin.",
                    "highlight": "Découvrez les usages traditionnels. Lisez d'abord les notes de sécurité."
                },
                "kidsPregnancy": {
                    "title": "Notes de sécurité pour les enfants et la grossesse",
                    "description": "Des notes éducatives pour les nourrissons, les enfants et la grossesse, avec des idées de dilution selon l'âge et le trimestre et des huiles que beaucoup de personnes évitent. Parlez à un professionnel de santé avant d'utiliser des huiles essentielles avec des enfants ou pendant la grossesse. C'est une référence, pas un plan de soin.",
                    "highlight": "Des notes de sécurité pour votre famille — pas un avis médical."
                },
                "section2": {
                    "title": "Des fiches d'huiles dans votre poche",
                    "description": "Lisez les fiches de 150+ huiles essentielles. Voyez l'usage traditionnel de chaque huile, ainsi que les notes de sécurité pour le diffuseur et pour un contact dilué avec la peau. Utile si vous débutez ou si vous mélangez déjà.",
                    "highlight": "Votre référence d'aromathérapie de poche."
                },
                "section3": {
                    "title": "Ne Manquez Plus Jamais Vos Favoris",
                    "description": "Suivez votre collection personnelle d'huiles et voyez instantanément quelles recettes pour diffuseur vous pouvez réaliser avec les huiles que vous possédez déjà. Tenez une liste de courses avec historique d'achats et recevez des suggestions intelligentes de réapprovisionnement, pour toujours savoir quoi acheter ensuite.",
                    "highlight": "Votre collection, prête quand vous mélangez."
                },
                "section4": {
                    "title": "Choisissez le parfum d'une pièce",
                    "description": "Ouvrez 590+ recettes pour diffuseur que beaucoup de personnes utilisent pour une pièce plus vive, une sensation de calme ou une soirée paisible. Enregistrez vos favorites et créez vos mélanges avec les huiles que vous avez déjà.",
                    "highlight": "Un mélange pour l'instant."
                },
                "section5": {
                    "title": "Une huile à découvrir chaque jour",
                    "description": "Recevez chaque jour une huile à la une et des notes pratiques sur l'usage aromatique traditionnel. Voyez comment les gens intègrent les huiles essentielles à des routines ordinaires — pour apprendre, pas comme une promesse de résultat.",
                    "highlight": "Apprenez un peu plus chaque jour."
                }
            },
            "healthBenefits": {
                "title": "Idées aromatiques du quotidien",
                "subtitle": "Des usages traditionnels que beaucoup de personnes explorent. Information éducative, pas un avis médical.",
                "cards": {
                    "sleep": {
                        "title": "Soirées paisibles",
                        "description": "Beaucoup de personnes diffusent de la lavande ou du cèdre le soir. Traditionnellement utilisé pour favoriser une sensation de calme au moment du coucher."
                    },
                    "stress": {
                        "title": "Une sensation de calme",
                        "description": "Beaucoup de personnes utilisent la bergamote ou l'ylang-ylang lorsqu'elles veulent un moment plus calme. Ces parfums sont traditionnellement utilisés pour favoriser une sensation de calme."
                    },
                    "focus": {
                        "title": "Une pièce plus vive",
                        "description": "Beaucoup de personnes diffusent de la menthe poivrée ou du citron lorsqu'elles veulent une atmosphère plus vive pour lire ou travailler."
                    },
                    "immune": {
                        "title": "Des parfums nets et frais",
                        "description": "Beaucoup de personnes diffusent de l'arbre à thé ou de l'eucalyptus pour un parfum net et frais dans une pièce. Traditionnellement utilisé dans les routines aromatiques."
                    },
                    "pain": {
                        "title": "Rituels tranquilles",
                        "description": "Beaucoup de personnes utilisent de l'encens ou de la camomille dilués sur la peau dans un rituel calme. Lisez les notes de sécurité et faites d'abord un test cutané."
                    },
                    "mood": {
                        "title": "Une atmosphère plus légère",
                        "description": "Beaucoup de personnes utilisent des huiles d'agrumes, comme l'orange ou le pamplemousse, lorsqu'elles veulent une ambiance plus légère. Traditionnellement utilisées pour un parfum agréable."
                    }
                }
            },
            "howToUse": {
                "title": "Des façons simples de profiter des huiles essentielles",
                "subtitle": "Idées aromatiques et contact dilué avec la peau — pas pour avaler",
                "methods": {
                    "diffusion": {
                        "title": "Diffusion",
                        "description": "Ajoutez 3 à 5 gouttes dans un diffuseur pour parfumer une pièce. Une façon simple de profiter de l'aromathérapie dans un espace."
                    },
                    "topical": {
                        "title": "Application Topique",
                        "description": "Diluez dans une huile végétale et appliquez sur les points de pulsation ou les tempes. Faites toujours un test cutané d'abord."
                    },
                    "inhalation": {
                        "title": "Inhalation",
                        "description": "Sentez l'huile depuis le flacon ou utilisez un diffuseur. Pour la vapeur, ajoutez quelques gouttes dans un bol d'eau chaude et inhalez la vapeur avec précaution. N'avalez ni l'eau ni l'huile."
                    },
                    "bath": {
                        "title": "Bain",
                        "description": "Mélangez 5 à 10 gouttes avec une huile végétale ou des sels d'Epsom, puis ajoutez ce mélange à un bain chaud."
                    }
                }
            },
            "faq": {
                "title": "Questions Fréquemment Posées",
                "subtitle": "Tout ce que vous devez savoir sur les huiles essentielles et notre application",
                "q1": {
                    "question": "Que sont les huiles essentielles et comment fonctionnent-elles ?",
                    "answer": "Les huiles essentielles sont des extraits concentrés de plantes qui portent le parfum d'une plante. On les utilise en aromathérapie, en profitant du parfum ou en les diluant avant qu'elles touchent la peau. Cette application explique les usages traditionnels et les notes de sécurité. Elle ne présente pas les huiles comme un médicament."
                },
                "q2": {
                    "question": "Cette application recommande-t-elle d'avaler des huiles essentielles ?",
                    "answer": "Non. Cette application ne recommande pas d'avaler des huiles essentielles ni de les ajouter à la nourriture ou aux boissons. Certaines huiles sont toxiques si on les avale. Les questions d'usage interne relèvent d'un professionnel de santé qualifié. Les notes de sécurité de l'application sont uniquement éducatives."
                },
                "q3": {
                    "question": "Comment choisir la bonne huile essentielle pour mes besoins ?",
                    "answer": "Parcourez les notes d'usage traditionnel ou la bibliothèque de 150+ huiles. Chaque fiche couvre l'usage aromatique traditionnel, le contact dilué avec la peau et les notes de sécurité. Beaucoup commencent par la lavande pour un parfum calme ou la menthe poivrée pour un parfum frais."
                },
                "q4": {
                    "question": "Quelle est la différence entre les huiles pures et synthétiques ?",
                    "answer": "Les huiles essentielles pures sont des extraits de plantes sans parfum synthétique ajouté. Les parfums synthétiques peuvent sentir de façon proche, mais ce n'est pas le même extrait de plante. Cette application est une référence pour l'usage aromatique traditionnel. Elle ne promet pas un résultat de santé."
                },
                "q5": {
                    "question": "Puis-je utiliser des huiles essentielles pendant la grossesse ?",
                    "answer": "Certaines huiles essentielles sont à éviter pendant la grossesse, surtout au premier trimestre. La section grossesse est une référence de sécurité, avec des notes de dilution et des huiles que beaucoup de personnes évitent. Ce n'est pas un avis médical. Parlez à un professionnel de santé avant d'utiliser une huile essentielle pendant la grossesse."
                },
                "q6": {
                    "question": "Comment dois-je conserver mes huiles essentielles ?",
                    "answer": "Conservez les huiles essentielles dans des flacons en verre foncé (ambre ou bleu cobalt) à l'abri de la lumière directe du soleil et de la chaleur. Gardez-les dans un endroit frais et sec avec des bouchons bien fermés. La plupart des huiles se conservent 2-5 ans lorsqu'elles sont stockées correctement, bien que les huiles d'agrumes aient une durée de vie plus courte de 1-2 ans. Notre application inclut une fonction de suivi pour surveiller votre inventaire d'huiles."
                },
                "q7": {
                    "question": "Qu'est-ce qu'une huile de support et pourquoi en ai-je besoin ?",
                    "answer": "Les huiles de support sont des huiles végétales neutres (comme le coco, le jojoba ou l'huile d'amande) utilisées pour diluer les huiles essentielles avant l'application topique. Elles 'transportent' l'huile essentielle sur votre peau en toute sécurité, prévenant les irritations ou réactions de sensibilité. Une dilution typique est de 2-3 gouttes d'huile essentielle par cuillère à café d'huile de support pour les adultes."
                },
                "q8": {
                    "question": "Les enfants peuvent-ils utiliser les huiles essentielles en toute sécurité ?",
                    "answer": "La peau des enfants est plus sensible, et certaines huiles, dont l'eucalyptus et la menthe poivrée, sont souvent évitées chez les jeunes enfants. La section enfants est une référence éducative de sécurité, avec des notes selon l'âge. Parlez à un professionnel de santé avant d'utiliser des huiles essentielles avec des enfants. Cette application n'indique pas de dose pour un enfant."
                },
                "q9": {
                    "question": "Combien de gouttes d'huile essentielle dois-je utiliser ?",
                    "answer": "Pour un diffuseur, une note éducative courante est de 3 à 5 gouttes dans le réservoir d'eau. Pour la peau d'un adulte, une note courante est une dilution de 1 à 3 % dans une huile végétale. Pour un bain, mélangez 5 à 10 gouttes à une huile végétale ou à des sels avant qu'elles touchent l'eau. Ce sont des notes éducatives pour le parfum et la peau, pas une dose pour un problème de santé."
                },
                "q10": {
                    "question": "Quelles sont les meilleures huiles essentielles pour les débutants ?",
                    "answer": "Des points de départ courants sont la lavande pour un parfum calme et les routines du soir, la menthe poivrée pour un parfum frais, le citron pour un parfum vif et le nettoyage de la maison, l'arbre à thé pour des routines de soin de la peau après un test cutané, et l'encens comme huile aromatique classique. Diluez avant tout contact avec la peau. Ce n'est pas un guide de soin."
                },
                "q11": {
                    "question": "Combien de temps durent les huiles essentielles ?",
                    "answer": "La durée de conservation varie selon le type d'huile. La plupart des huiles essentielles se conservent 2-5 ans lorsqu'elles sont stockées correctement. Les huiles d'agrumes (citron, orange, pamplemousse) ont des durées de conservation plus courtes de 1-2 ans. Les huiles boisées (santal, cèdre) et certaines florales peuvent durer 6-8 ans ou plus. Notre fonction de suivi d'inventaire vous aide à surveiller les dates de fraîcheur."
                },
                "q12": {
                    "question": "Puis-je mélanger différentes huiles essentielles ensemble ?",
                    "answer": "Oui. Mélanger crée un parfum personnel. L'application comprend 590+ recettes pour diffuseur et vous permet d'enregistrer les vôtres. Commencez par deux ou trois huiles."
                },
                "q13": {
                    "question": "Quelle est la différence entre la diffusion et l'application topique ?",
                    "answer": "La diffusion envoie un parfum dans l'air. Beaucoup de personnes l'utilisent pour l'ambiance d'une pièce. L'application sur la peau signifie une huile diluée : il faut une huile végétale et un test cutané. L'application explique les deux comme des notes éducatives. Elle ne recommande pas d'avaler les huiles."
                },
                "q14": {
                    "question": "D'où viennent les notes de l'application ?",
                    "answer": "Les fiches s'appuient sur des publications d'aromathérapie et sur l'usage traditionnel. Ce sont uniquement des informations éducatives. Cette application ne diagnostique, ne traite, ne guérit ni ne prévient aucune maladie. Parlez à un professionnel de santé pour toute question médicale."
                },
                "q15": {
                    "question": "Comment l'application Huiles Essentielles peut-elle m'aider ?",
                    "answer": "L'application est une référence éducative d'aromathérapie. Parcourez les notes d'usage traditionnel, 150+ fiches d'huiles et 590+ recettes pour diffuseur. Lisez les notes de sécurité pour la grossesse et les enfants, suivez les huiles que vous possédez et enregistrez des recettes. Gratuite sur iOS et Android."
                }
            },
            "testimonials": {
                "title": "Aimée par des Milliers",
                "subtitle": "Des personnes qui mélangent et apprennent l'aromathérapie",
                "quotes": [{"text": "La bibliothèque d'huiles et les notes de sécurité sont claires, et le suivi de mon inventaire me fait gagner du temps. Je la recommande à toute personne qui apprend l'aromathérapie."}, {"text": "En tant que débutant, les recettes ont rendu les mélanges pour diffuseur simples et agréables. La recherche m'aide à trouver vite une huile ou une recette."}, {"text": "La base de données complète d'huiles et les notes de sécurité me donnent confiance dans l'utilisation des huiles essentielles. Sauvegarder les favoris et les notes garde mes mélanges parfaitement organisés."}, {"text": "La bibliothèque d'usages traditionnels est simple à parcourir, et les notes de sécurité me rappellent de vérifier avant de diffuser ou de diluer. C'est devenu ma référence d'aromathérapie au quotidien."}]
            },
            "download": {
                "title": "Commencez à explorer aujourd'hui",
                "subtitle": "Téléchargez la référence éducative : 150+ huiles, 590+ recettes pour diffuseur et des notes de sécurité pour la grossesse et les enfants. Note 4,9.",
                "button": "Télécharger Gratuitement sur l'App Store",
                "buttonMobile": "Télécharger Gratuitement<br>sur l'App Store",
                "appStoreAlt": "Télécharger sur l'App Store",
                "googlePlayAlt": "Disponible sur Google Play"
            },
            "socialShare": {
                "label": "Partager avec des amis :"
            },
            "subscribe": {
                "title": "Des notes d'aromathérapie par e-mail",
                "subtitle": "De temps en temps, des recettes, des nouvelles de l'application et des notes éducatives. Pas d'avis médical.",
                "privacy": "Nous respectons votre vie privée. Désabonnez-vous à tout moment."
            },
            "footer": {
                "about": {
                    "title": "À propos du Guide des Huiles Essentielles & Recettes.",
                    "description": "Huiles essentielles, recettes pour diffuseur et notes de sécurité dans une seule application — une référence éducative d'aromathérapie pour mélanger et apprendre."
                },
                "siteLinks": {
                    "title": "Liens du site.",
                    "home": "Accueil",
                    "benefits": "Avantages",
                    "health": "Idées",
                    "howToUse": "Utilisation",
                    "faq": "FAQ",
                    "download": "Télécharger",
                    "terms": "Conditions d'Utilisation",
                    "privacy": "Politique de Confidentialité"
                },
                "contact": {
                    "title": "Contactez-nous.",
                    "description": "Développé indépendamment par Appostu SRL.",
                    "help": "Besoin d'aide ou avez une question ? Contactez-nous à :"
                },
                "copyright": "© Copyright Guide des Huiles Essentielles & Recettes",
                "designBy": "Design par styleshout",
                "banner": "Informations éducatives uniquement, pas un avis médical. Cette application ne diagnostique, ne traite, ne guérit ni ne prévient aucune maladie. Parlez à un professionnel de santé avant d'utiliser des huiles essentielles, en particulier pendant la grossesse, avec des enfants, des animaux ou si vous avez un problème de santé.",
                "disclaimer1": "Informations éducatives uniquement, pas un avis médical. Cette application ne diagnostique, ne traite, ne guérit ni ne prévient aucune maladie. Parlez à un professionnel de santé avant d'utiliser des huiles essentielles, en particulier pendant la grossesse, avec des enfants, des animaux ou si vous avez un problème de santé.",
                "disclaimer2": "Développé indépendamment par Appostu SRL. Cette application contient du contenu original et n'est pas affiliée, approuvée ou sponsorisée par une entreprise ou une marque d'huiles essentielles.",
                "backToTop": "Retour en haut"
            },
            "language": {
                "current": "Français"
            }
        },
        it: {
            "meta": {
                "title": "Guida agli Oli Essenziali e Ricette – Riferimento di aromaterapia e ricette",
                "description": "Esplora 150+ oli essenziali, 590+ ricette per diffusore e note di sicurezza per gravidanza e bambini. Un riferimento educativo di aromaterapia, con miscele e una lista della spesa.",
                "ogTitle": "Guida agli Oli Essenziali e Ricette – Riferimento di aromaterapia e ricette",
                "ogDescription": "150+ oli · 590+ ricette per diffusore · note di sicurezza per gravidanza e bambini. Un riferimento educativo di aromaterapia. Valutazione 4,9.",
                "twitterTitle": "Guida agli Oli Essenziali e Ricette",
                "twitterDescription": "150+ oli, 590+ ricette per diffusore e note di sicurezza. Un riferimento educativo di aromaterapia. Valutazione 4,9."
            },
            "nav": {
                "home": "Home",
                "benefits": "Vantaggi",
                "health": "Idee",
                "howToUse": "Come Usare",
                "faq": "FAQ",
                "download": "Scarica",
                "getTheApp": "Ottieni l'App"
            },
            "hero": {
                "headline": "Il tuo riferimento di aromaterapia e le tue ricette",
                "subheadline": "Esplora 150+ oli essenziali, 590+ ricette per diffusore e note di sicurezza per gravidanza e bambini — una guida pratica per miscelare, imparare e profumare la giornata.",
                "downloadAppStore": "Scarica Gratis sull'App Store",
                "downloadAppStoreMobile": "Scarica Gratis<br>sull'App Store",
                "subscribeTips": "Ricevi note di aromaterapia",
                "subscribeTipsMobile": "Ricevi note di<br>aromaterapia"
            },
            "benefits": {
                "section1": {
                    "title": "Una biblioteca di usi tradizionali",
                    "description": "Sfoglia note di aromaterapia tradizionale su routine quotidiane, riposo e l'atmosfera di una stanza, oltre a note di sicurezza per gravidanza e bambini. Ogni scheda è un riferimento educativo: come le persone hanno usato un olio nel diffusore o, diluito, sulla pelle, e cosa evitare. Non è un piano di trattamento.",
                    "highlight": "Scopri gli usi tradizionali. Leggi prima le note di sicurezza."
                },
                "kidsPregnancy": {
                    "title": "Note di sicurezza per bambini e gravidanza",
                    "description": "Note educative per neonati, bambini e la gravidanza, con idee di diluizione per età e trimestre e oli che molte persone preferiscono evitare. Parlate con un professionista sanitario prima di usare oli essenziali con i bambini o in gravidanza. È un riferimento, non un piano di assistenza.",
                    "highlight": "Note di sicurezza per la famiglia — non un consiglio medico."
                },
                "section2": {
                    "title": "Schede degli oli in tasca",
                    "description": "Leggi le schede di 150+ oli essenziali. Vedi l'uso tradizionale di ogni olio, con note di sicurezza per il diffusore e per il contatto diluito con la pelle. Utile se inizi ora o se misceli già.",
                    "highlight": "Il tuo riferimento tascabile di aromaterapia."
                },
                "section3": {
                    "title": "Non Rimanere Mai Senza i Tuoi Preferiti",
                    "description": "Tieni traccia della tua collezione personale di oli e scopri subito quali ricette per diffusore puoi preparare con gli oli che hai già. Gestisci una lista della spesa con lo storico degli acquisti e ricevi suggerimenti intelligenti per il rifornimento, così saprai sempre cosa comprare dopo.",
                    "highlight": "La tua collezione, pronta quando misceli."
                },
                "section4": {
                    "title": "Scegli il profumo di una stanza",
                    "description": "Apri 590+ ricette per diffusore che molte persone usano per una stanza più luminosa, una sensazione di calma o una sera tranquilla. Salva le preferite e crea le tue miscele con gli oli che hai già.",
                    "highlight": "Una miscela per il momento."
                },
                "section5": {
                    "title": "Un olio da esplorare ogni giorno",
                    "description": "Ricevi ogni giorno un olio in evidenza e note pratiche sull'uso aromatico tradizionale. Scopri come molte persone portano gli oli essenziali nelle routine di tutti i giorni — per imparare, non come una promessa di risultati.",
                    "highlight": "Impara qualcosa in più ogni giorno."
                }
            },
            "healthBenefits": {
                "title": "Idee aromatiche per il quotidiano",
                "subtitle": "Usi tradizionali che molte persone esplorano. Informazione educativa, non un consiglio medico.",
                "cards": {
                    "sleep": {
                        "title": "Sere tranquille",
                        "description": "Molte persone diffondono lavanda o cedro la sera. Tradizionalmente usato per accompagnare una sensazione di calma prima di riposare."
                    },
                    "stress": {
                        "title": "Una sensazione di calma",
                        "description": "Molte persone usano bergamotto o ylang ylang quando desiderano un momento più quieto. Questi profumi sono tradizionalmente usati per accompagnare una sensazione di calma."
                    },
                    "focus": {
                        "title": "Una stanza più luminosa",
                        "description": "Molte persone diffondono menta piperita o limone quando vogliono un'atmosfera più fresca per leggere o lavorare."
                    },
                    "immune": {
                        "title": "Profumi nitidi e freschi",
                        "description": "Molte persone diffondono tea tree o eucalipto per un profumo pulito e fresco in una stanza. Tradizionalmente usato nelle routine aromatiche."
                    },
                    "pain": {
                        "title": "Rituali tranquilli",
                        "description": "Molte persone usano incenso o camomilla diluiti sulla pelle come parte di un rituale tranquillo. Segui le note di sicurezza e fai prima un patch test."
                    },
                    "mood": {
                        "title": "Un'atmosfera più leggera",
                        "description": "Molte persone usano oli di agrumi come arancia o pompelmo quando vogliono un'atmosfera più leggera. Tradizionalmente usati per un profumo gradevole."
                    }
                }
            },
            "howToUse": {
                "title": "Modi semplici per godersi gli oli essenziali",
                "subtitle": "Idee aromatiche e contatto diluito con la pelle — non da ingerire",
                "methods": {
                    "diffusion": {
                        "title": "Diffusione",
                        "description": "Aggiungi 3–5 gocce a un diffusore per profumare una stanza. Un modo semplice per godersi l'aromaterapia in uno spazio."
                    },
                    "topical": {
                        "title": "Applicazione Topica",
                        "description": "Diluisci con un olio vettore e applica sui punti di pulsazione o sulle tempie. Fai sempre prima un patch test."
                    },
                    "inhalation": {
                        "title": "Inalazione",
                        "description": "Annusa l'olio dalla boccetta o usa un diffusore. Per il vapore, aggiungi qualche goccia a una ciotola di acqua calda e inala il vapore con attenzione. Non ingerire l'acqua né l'olio."
                    },
                    "bath": {
                        "title": "Bagno",
                        "description": "Mescola 5–10 gocce con un olio vettore o sali di Epsom, poi aggiungi il miscuglio a un bagno caldo."
                    }
                }
            },
            "faq": {
                "title": "Domande Frequenti",
                "subtitle": "Tutto quello che devi sapere sugli oli essenziali e la nostra app",
                "q1": {
                    "question": "Cosa sono gli oli essenziali e come funzionano?",
                    "answer": "Gli oli essenziali sono estratti concentrati di piante che portano il profumo di una pianta. Si usano in aromaterapia, godendo il profumo o diluendoli prima che tocchino la pelle. Questa app spiega usi tradizionali e note di sicurezza. Non descrive gli oli come un medicinale."
                },
                "q2": {
                    "question": "Questa app consiglia di ingerire gli oli essenziali?",
                    "answer": "No. Questa app non consiglia di ingerire oli essenziali né di aggiungerli a cibi o bevande. Alcuni oli sono tossici se ingeriti. Le domande sull'uso interno spettano a un professionista sanitario qualificato. Le note di sicurezza nell'app sono solo educative."
                },
                "q3": {
                    "question": "Come scelgo l'olio essenziale giusto per le mie esigenze?",
                    "answer": "Sfoglia le note sull'uso tradizionale o la biblioteca di 150+ oli. Ogni scheda copre l'uso aromatico tradizionale, il contatto diluito con la pelle e le note di sicurezza. Molte persone iniziano con la lavanda per un profumo calmo o la menta piperita per un profumo fresco."
                },
                "q4": {
                    "question": "Qual è la differenza tra oli puri e sintetici?",
                    "answer": "Gli oli essenziali puri sono estratti di piante senza fragranza sintetica aggiunta. Le fragranze sintetiche possono avere un odore simile, ma non sono lo stesso estratto vegetale. Questa app è un riferimento per l'uso aromatico tradizionale. Non promette un risultato di salute."
                },
                "q5": {
                    "question": "Posso usare gli oli essenziali durante la gravidanza?",
                    "answer": "Alcuni oli essenziali è meglio evitarli in gravidanza, soprattutto nel primo trimestre. La sezione gravidanza è un riferimento di sicurezza, con note di diluizione e oli che molte persone evitano. Non è un consiglio medico. Parlate con un professionista sanitario prima di usare qualsiasi olio essenziale in gravidanza."
                },
                "q6": {
                    "question": "Come dovrei conservare i miei oli essenziali?",
                    "answer": "Conserva gli oli essenziali in bottiglie di vetro scuro (ambra o blu cobalto) lontano dalla luce solare diretta e dal calore. Tienili in un luogo fresco e asciutto con tappi ben chiusi. La maggior parte degli oli dura 2-5 anni quando conservati correttamente, anche se gli oli agrumati hanno una durata più breve di 1-2 anni. La nostra app include una funzione di tracciamento per monitorare il tuo inventario di oli."
                },
                "q7": {
                    "question": "Cos'è un olio vettore e perché ne ho bisogno?",
                    "answer": "Gli oli vettore sono oli vegetali neutri (come cocco, jojoba o olio di mandorla) usati per diluire gli oli essenziali prima dell'applicazione topica. 'Trasportano' l'olio essenziale sulla tua pelle in sicurezza, prevenendo irritazioni o reazioni di sensibilità. Una diluizione tipica è 2-3 gocce di olio essenziale per cucchiaino di olio vettore per adulti."
                },
                "q8": {
                    "question": "I bambini possono usare gli oli essenziali in sicurezza?",
                    "answer": "La pelle dei bambini è più sensibile e alcuni oli, tra cui eucalipto e menta piperita, spesso si evitano nei bambini piccoli. La sezione bambini è un riferimento educativo di sicurezza, con note per età. Parlate con un professionista sanitario prima di usare oli essenziali con i bambini. Questa app non indica una dose per un bambino."
                },
                "q9": {
                    "question": "Quante gocce di olio essenziale dovrei usare?",
                    "answer": "Per un diffusore, una nota educativa comune è 3–5 gocce nel serbatoio d'acqua. Per la pelle di un adulto, una nota comune è una diluizione dell'1–3% in un olio vettore. Per un bagno, mescola 5–10 gocce con un olio vettore o dei sali prima che tocchino l'acqua. Sono note educative su profumo e pelle, non una dose per una condizione medica."
                },
                "q10": {
                    "question": "Quali sono i migliori oli essenziali per i principianti?",
                    "answer": "Punti di partenza comuni: lavanda per un profumo calmo e le routine della sera, menta piperita per un profumo fresco, limone per un profumo brillante e le pulizie di casa, tea tree per routine sulla pelle dopo un patch test, e incenso come olio aromatico classico. Diluisci prima del contatto con la pelle. Non è una guida di trattamento."
                },
                "q11": {
                    "question": "Quanto durano gli oli essenziali?",
                    "answer": "La durata varia per tipo di olio. La maggior parte degli oli essenziali dura 2-5 anni quando conservati correttamente. Gli oli agrumati (limone, arancia, pompelmo) hanno durate più brevi di 1-2 anni. Gli oli legnosi (sandallo, cedro) e alcuni floreali possono durare 6-8 anni o più. La nostra funzione di tracciamento inventario ti aiuta a monitorare le date di freschezza."
                },
                "q12": {
                    "question": "Posso mescolare diversi oli essenziali insieme?",
                    "answer": "Sì. Miscelare crea un profumo personale. L'app include 590+ ricette per diffusore e ti permette di salvare le tue. Inizia con due o tre oli."
                },
                "q13": {
                    "question": "Qual è la differenza tra diffusione e applicazione topica?",
                    "answer": "La diffusione manda il profumo nell'aria. Molte persone la usano per l'atmosfera di una stanza. L'uso sulla pelle significa un olio diluito: servono un olio vettore e un patch test. L'app spiega entrambi come note educative. Non consiglia di ingerire gli oli."
                },
                "q14": {
                    "question": "Da dove arrivano le note nell'app?",
                    "answer": "Le schede si basano su letteratura di aromaterapia e sull'uso tradizionale. Sono solo informazioni educative. Questa app non diagnostica, non tratta, non cura e non previene alcuna malattia. Parlate con un professionista sanitario per le questioni mediche."
                },
                "q15": {
                    "question": "Come può aiutarmi l'app Oli Essenziali?",
                    "answer": "L'app è un riferimento educativo di aromaterapia. Sfoglia note sull'uso tradizionale, 150+ schede di oli e 590+ ricette per diffusore. Leggi le note di sicurezza per gravidanza e bambini, tieni traccia degli oli che possiedi e salva le ricette. Gratis su iOS e Android."
                }
            },
            "testimonials": {
                "title": "Amata da Migliaia",
                "subtitle": "Persone che miscelano e imparano l'aromaterapia",
                "quotes": [{"text": "La biblioteca di oli e le note di sicurezza sono chiare, e tenere traccia dell'inventario mi fa risparmiare tempo. La consiglio a chi sta imparando l'aromaterapia."}, {"text": "Da principiante, le ricette hanno reso semplice e piacevole preparare miscele per il diffusore. La ricerca mi aiuta a trovare in fretta un olio o una ricetta."}, {"text": "Il database completo di oli e le note di sicurezza mi danno fiducia nell'uso degli oli essenziali. Salvare preferiti e note mantiene le mie miscele perfettamente organizzate."}, {"text": "La biblioteca degli usi tradizionali è facile da consultare e le note di sicurezza mi ricordano di controllare prima di diffondere o diluire. È diventata il mio riferimento quotidiano di aromaterapia."}]
            },
            "download": {
                "title": "Inizia a esplorare oggi",
                "subtitle": "Scarica il riferimento educativo: 150+ oli, 590+ ricette per diffusore e note di sicurezza per gravidanza e bambini. Valutazione 4,9.",
                "button": "Scarica Gratis sull'App Store",
                "buttonMobile": "Scarica Gratis<br>sull'App Store",
                "appStoreAlt": "Scarica sull'App Store",
                "googlePlayAlt": "Disponibile su Google Play"
            },
            "socialShare": {
                "label": "Condividi con gli amici:"
            },
            "subscribe": {
                "title": "Note di aromaterapia via e-mail",
                "subtitle": "Ogni tanto, ricette, novità sull'app e note educative. Nessun consiglio medico.",
                "privacy": "Rispettiamo la tua privacy. Cancella l'iscrizione in qualsiasi momento."
            },
            "footer": {
                "about": {
                    "title": "Informazioni su Guida Oli Essenziali e Ricette.",
                    "description": "Oli essenziali, ricette per diffusore e note di sicurezza in un'unica app — un riferimento educativo di aromaterapia per miscelare e imparare."
                },
                "siteLinks": {
                    "title": "Link del sito.",
                    "home": "Home",
                    "benefits": "Vantaggi",
                    "health": "Idee",
                    "howToUse": "Come Usare",
                    "faq": "FAQ",
                    "download": "Scarica",
                    "terms": "Termini di Servizio",
                    "privacy": "Politica sulla Privacy"
                },
                "contact": {
                    "title": "Contattaci.",
                    "description": "Sviluppato indipendentemente da Appostu SRL.",
                    "help": "Hai bisogno di aiuto o hai una domanda? Contattaci a:"
                },
                "copyright": "© Copyright Guida Oli Essenziali e Ricette",
                "designBy": "Design di styleshout",
                "banner": "Solo informazioni educative, non un consiglio medico. Questa app non diagnostica, non tratta, non cura e non previene alcuna malattia. Parlate con un professionista sanitario prima di usare gli oli essenziali, soprattutto in gravidanza, con bambini, animali domestici o se avete una condizione medica.",
                "disclaimer1": "Solo informazioni educative, non un consiglio medico. Questa app non diagnostica, non tratta, non cura e non previene alcuna malattia. Parlate con un professionista sanitario prima di usare gli oli essenziali, soprattutto in gravidanza, con bambini, animali domestici o se avete una condizione medica.",
                "disclaimer2": "Sviluppato indipendentemente da Appostu SRL. Questa app contiene contenuti originali e non è affiliata, approvata o sponsorizzata da alcuna azienda o marchio di oli essenziali.",
                "backToTop": "Torna su"
            },
            "language": {
                "current": "Italiano"
            }
        },
        es: {
            "meta": {
                "title": "Guía de Aceites Esenciales y Recetas – Referencia de aromaterapia y recetas",
                "description": "Explora 150+ aceites esenciales, 590+ recetas para difusor y notas de seguridad para el embarazo y los niños. Una referencia educativa de aromaterapia, con mezclas y una lista de compras.",
                "ogTitle": "Guía de Aceites Esenciales y Recetas – Referencia de aromaterapia y recetas",
                "ogDescription": "150+ aceites · 590+ recetas para difusor · notas de seguridad para embarazo y niños. Una referencia educativa de aromaterapia. Valoración 4,9.",
                "twitterTitle": "Guía de Aceites Esenciales y Recetas",
                "twitterDescription": "150+ aceites, 590+ recetas para difusor y notas de seguridad. Una referencia educativa de aromaterapia. Valoración 4,9."
            },
            "nav": {
                "home": "Inicio",
                "benefits": "Beneficios",
                "health": "Ideas",
                "howToUse": "Cómo Usar",
                "faq": "FAQ",
                "download": "Descargar",
                "getTheApp": "Obtener la App"
            },
            "hero": {
                "headline": "Tu referencia de aromaterapia y recetas",
                "subheadline": "Explora 150+ aceites esenciales, 590+ recetas para difusor y notas de seguridad para el embarazo y los niños — una guía práctica para mezclar, aprender y aromatizar el día a día.",
                "downloadAppStore": "Descargar Gratis en App Store",
                "downloadAppStoreMobile": "Descargar Gratis<br>en App Store",
                "subscribeTips": "Recibir notas de aromaterapia",
                "subscribeTipsMobile": "Recibir notas de<br>aromaterapia"
            },
            "benefits": {
                "section1": {
                    "title": "Una biblioteca de usos tradicionales",
                    "description": "Consulta notas de aromaterapia tradicional sobre rutinas cotidianas, descanso y el ambiente de una habitación, además de notas de seguridad para el embarazo y los niños. Cada ficha es una referencia educativa: cómo se ha usado un aceite en el difusor o, diluido, en la piel, y qué conviene evitar. No es un plan de tratamiento.",
                    "highlight": "Conoce los usos tradicionales. Lee primero las notas de seguridad."
                },
                "kidsPregnancy": {
                    "title": "Notas de seguridad para niños y embarazo",
                    "description": "Notas educativas para bebés, niños y el embarazo, con ideas de dilución según la edad y el trimestre y aceites que muchas personas prefieren evitar. Consulte a un profesional sanitario antes de usar aceites esenciales con niños o durante el embarazo. Es una referencia, no un plan de cuidados.",
                    "highlight": "Notas de seguridad para tu familia — no es consejo médico."
                },
                "section2": {
                    "title": "Fichas de aceites en el bolsillo",
                    "description": "Lee fichas de 150+ aceites esenciales. Mira cómo se ha usado tradicionalmente cada aceite, con notas de seguridad para el difusor y para el contacto diluido con la piel. Útil si empiezas o si ya preparas mezclas.",
                    "highlight": "Tu referencia de aromaterapia de bolsillo."
                },
                "section3": {
                    "title": "Nunca te Quedes sin tus Favoritos",
                    "description": "Lleva el control de tu colección personal de aceites y descubre al instante qué recetas para difusor puedes preparar con los aceites que ya tienes. Lleva una lista de compras con el historial de lo que ya compraste y recibe sugerencias inteligentes de reabastecimiento, para saber siempre qué comprar a continuación.",
                    "highlight": "Tu colección, lista cuando mezclas."
                },
                "section4": {
                    "title": "Elige el aroma de una habitación",
                    "description": "Abre 590+ recetas para difusor que muchas personas usan para una habitación más luminosa, una sensación de calma o una tarde tranquila. Guarda favoritas y crea tus mezclas con los aceites que ya tienes.",
                    "highlight": "Una mezcla para el momento."
                },
                "section5": {
                    "title": "Un aceite para explorar cada día",
                    "description": "Recibe cada día un aceite destacado y notas prácticas sobre el uso aromático tradicional. Mira cómo muchas personas incorporan los aceites esenciales a rutinas cotidianas — para aprender, no como una promesa de resultados.",
                    "highlight": "Aprende un poco más cada día."
                }
            },
            "healthBenefits": {
                "title": "Ideas aromáticas para el día a día",
                "subtitle": "Usos tradicionales que muchas personas exploran. Información educativa, no consejo médico.",
                "cards": {
                    "sleep": {
                        "title": "Tardes tranquilas",
                        "description": "Muchas personas difunden lavanda o cedro por la tarde. De uso tradicional para acompañar una sensación de calma a la hora de descansar."
                    },
                    "stress": {
                        "title": "Una sensación de calma",
                        "description": "Muchas personas usan bergamota o ylang ylang cuando quieren un momento más tranquilo. Estos aromas se usan tradicionalmente para acompañar una sensación de calma."
                    },
                    "focus": {
                        "title": "Una habitación más luminosa",
                        "description": "Muchas personas difunden menta o limón cuando quieren un ambiente más fresco para leer o trabajar."
                    },
                    "immune": {
                        "title": "Aromas nítidos y frescos",
                        "description": "Muchas personas difunden árbol de té o eucalipto para un aroma limpio y fresco en una habitación. De uso tradicional en rutinas aromáticas."
                    },
                    "pain": {
                        "title": "Rituales tranquilos",
                        "description": "Muchas personas usan incienso o manzanilla diluidos en la piel como parte de un ritual tranquilo. Sigue las notas de seguridad y haz primero una prueba de parche."
                    },
                    "mood": {
                        "title": "Un ambiente más ligero",
                        "description": "Muchas personas usan aceites cítricos como naranja o pomelo cuando quieren un ambiente más ligero. De uso tradicional por su aroma agradable."
                    }
                }
            },
            "howToUse": {
                "title": "Formas sencillas de disfrutar los aceites esenciales",
                "subtitle": "Ideas aromáticas y contacto diluido con la piel — no para tragar",
                "methods": {
                    "diffusion": {
                        "title": "Difusión",
                        "description": "Añade 3–5 gotas a un difusor para aromatizar una habitación. Una forma sencilla de disfrutar la aromaterapia en un espacio."
                    },
                    "topical": {
                        "title": "Aplicación Tópica",
                        "description": "Diluye con un aceite portador y aplica en los puntos de pulso o las sienes. Haz siempre primero una prueba de parche."
                    },
                    "inhalation": {
                        "title": "Inhalación",
                        "description": "Huele el aceite desde el frasco o usa un difusor. Para el vapor, añade unas gotas a un cuenco de agua caliente e inhala el vapor con cuidado. No tragues el agua ni el aceite."
                    },
                    "bath": {
                        "title": "Baño",
                        "description": "Mezcla 5–10 gotas con un aceite portador o sales de Epsom y añade esa mezcla a un baño caliente."
                    }
                }
            },
            "faq": {
                "title": "Preguntas Frecuentes",
                "subtitle": "Todo lo que necesitas saber sobre aceites esenciales y nuestra aplicación",
                "q1": {
                    "question": "¿Qué son los aceites esenciales y cómo funcionan?",
                    "answer": "Los aceites esenciales son extractos concentrados de plantas que llevan el aroma de una planta. Se usan en aromaterapia, disfrutando el aroma o diluyéndolos antes de que toquen la piel. Esta aplicación explica usos tradicionales y notas de seguridad. No presenta los aceites como un medicamento."
                },
                "q2": {
                    "question": "¿Esta aplicación recomienda tragar aceites esenciales?",
                    "answer": "No. Esta aplicación no recomienda tragar aceites esenciales ni añadirlos a la comida o la bebida. Algunos aceites son tóxicos si se tragan. Las preguntas sobre el uso interno corresponden a un profesional sanitario cualificado. Las notas de seguridad de la aplicación son solo educativas."
                },
                "q3": {
                    "question": "¿Cómo elijo el aceite esencial correcto para mis necesidades?",
                    "answer": "Consulta las notas de uso tradicional o la biblioteca de 150+ aceites. Cada ficha cubre el uso aromático tradicional, el contacto diluido con la piel y las notas de seguridad. Muchas personas empiezan con lavanda para un aroma calmo o menta para un aroma fresco."
                },
                "q4": {
                    "question": "¿Cuál es la diferencia entre aceites puros y sintéticos?",
                    "answer": "Los aceites esenciales puros son extractos de plantas sin fragancia sintética añadida. Las fragancias sintéticas pueden oler parecido, pero no son el mismo extracto vegetal. Esta aplicación es una referencia de uso aromático tradicional. No promete un resultado de salud."
                },
                "q5": {
                    "question": "¿Puedo usar aceites esenciales durante el embarazo?",
                    "answer": "Algunos aceites esenciales es mejor evitarlos durante el embarazo, sobre todo en el primer trimestre. La sección de embarazo es una referencia de seguridad, con notas de dilución y aceites que muchas personas evitan. No es consejo médico. Consulte a un profesional sanitario antes de usar cualquier aceite esencial durante el embarazo."
                },
                "q6": {
                    "question": "¿Cómo debo almacenar mis aceites esenciales?",
                    "answer": "Almacena los aceites esenciales en botellas de vidrio oscuro (ámbar o azul cobalto) lejos de la luz solar directa y calor. Mantenlos en un lugar fresco y seco con tapas bien cerradas. La mayoría de los aceites duran 2-5 años cuando se almacenan correctamente, aunque los aceites cítricos tienen una vida útil más corta de 1-2 años. Nuestra aplicación incluye una función de seguimiento para monitorear tu inventario de aceites."
                },
                "q7": {
                    "question": "¿Qué es un aceite portador y por qué necesito uno?",
                    "answer": "Los aceites portadores son aceites vegetales neutros (como coco, jojoba o aceite de almendra) usados para diluir aceites esenciales antes de la aplicación tópica. 'Transportan' el aceite esencial sobre tu piel de forma segura, previniendo irritación o reacciones de sensibilidad. Una dilución típica es 2-3 gotas de aceite esencial por cucharadita de aceite portador para adultos."
                },
                "q8": {
                    "question": "¿Pueden los niños usar aceites esenciales de forma segura?",
                    "answer": "La piel de los niños es más sensible, y algunos aceites, entre ellos el eucalipto y la menta, suelen evitarse en los niños pequeños. La sección de niños es una referencia educativa de seguridad, con notas por edad. Consulte a un profesional sanitario antes de usar aceites esenciales con niños. Esta aplicación no indica una dosis para un niño."
                },
                "q9": {
                    "question": "¿Cuántas gotas de aceite esencial debo usar?",
                    "answer": "Para un difusor, una nota educativa habitual es 3–5 gotas en el depósito de agua. Para la piel de un adulto, una nota habitual es una dilución del 1–3 % en un aceite portador. Para un baño, mezcla 5–10 gotas con un aceite portador o sales antes de que toquen el agua. Son notas educativas sobre aroma y piel, no una dosis para una afección."
                },
                "q10": {
                    "question": "¿Cuáles son los mejores aceites esenciales para principiantes?",
                    "answer": "Puntos de partida habituales: lavanda para un aroma calmo y rutinas de tarde, menta para un aroma fresco, limón para un aroma brillante y la limpieza del hogar, árbol de té para rutinas de cuidado de la piel después de una prueba de parche, e incienso como aceite aromático clásico. Diluye antes del contacto con la piel. No es una guía de tratamiento."
                },
                "q11": {
                    "question": "¿Cuánto duran los aceites esenciales?",
                    "answer": "La vida útil varía por tipo de aceite. La mayoría de los aceites esenciales duran 2-5 años cuando se almacenan correctamente. Los aceites cítricos (limón, naranja, toronja) tienen vidas útiles más cortas de 1-2 años. Los aceites maderosos (sándalo, cedro) y algunos florales pueden durar 6-8 años o más. Nuestra función de seguimiento de inventario te ayuda a monitorear las fechas de frescura."
                },
                "q12": {
                    "question": "¿Puedo mezclar diferentes aceites esenciales juntos?",
                    "answer": "Sí. Mezclar crea un aroma propio. La aplicación incluye 590+ recetas para difusor y te permite guardar las tuyas. Empieza con dos o tres aceites."
                },
                "q13": {
                    "question": "¿Cuál es la diferencia entre difusión y aplicación tópica?",
                    "answer": "La difusión lleva el aroma al aire. Muchas personas la usan para el ambiente de una habitación. El uso en la piel significa un aceite diluido: hace falta un aceite portador y una prueba de parche. La aplicación explica ambos como notas educativas. No recomienda tragar los aceites."
                },
                "q14": {
                    "question": "¿De dónde salen las notas de la aplicación?",
                    "answer": "Las fichas se basan en bibliografía de aromaterapia y en el uso tradicional. Son solo información educativa. Esta aplicación no diagnostica, trata, cura ni previene ninguna enfermedad. Hable con un profesional sanitario sobre las cuestiones médicas."
                },
                "q15": {
                    "question": "¿Cómo puede ayudarme la aplicación de Aceites Esenciales?",
                    "answer": "La aplicación es una referencia educativa de aromaterapia. Consulta notas de uso tradicional, 150+ fichas de aceites y 590+ recetas para difusor. Lee notas de seguridad para el embarazo y los niños, lleva el registro de los aceites que tienes y guarda recetas. Gratis en iOS y Android."
                }
            },
            "testimonials": {
                "title": "Amada por Miles",
                "subtitle": "Personas que mezclan y aprenden aromaterapia",
                "quotes": [{"text": "La biblioteca de aceites y las notas de seguridad son claras, y llevar mi inventario me ahorra tiempo. La recomiendo a quien esté aprendiendo aromaterapia."}, {"text": "Como principiante, las recetas hicieron que mezclar para el difusor fuera fácil y entretenido. La búsqueda me ayuda a encontrar rápido un aceite o una receta."}, {"text": "La base de datos completa de aceites y las notas de seguridad me dan confianza al usar aceites esenciales. Guardar favoritos y notas mantiene mis mezclas perfectamente organizadas."}, {"text": "La biblioteca de usos tradicionales es fácil de consultar, y las notas de seguridad me recuerdan que revise antes de difundir o diluir. Se ha convertido en mi referencia diaria de aromaterapia."}]
            },
            "download": {
                "title": "Empieza a explorar hoy",
                "subtitle": "Descarga la referencia educativa: 150+ aceites, 590+ recetas para difusor y notas de seguridad para el embarazo y los niños. Valoración 4,9.",
                "button": "Descargar Gratis en App Store",
                "buttonMobile": "Descargar Gratis<br>en App Store",
                "appStoreAlt": "Descargar en App Store",
                "googlePlayAlt": "Disponible en Google Play"
            },
            "socialShare": {
                "label": "Compartir con amigos:"
            },
            "subscribe": {
                "title": "Notas de aromaterapia por correo",
                "subtitle": "De vez en cuando, recetas, noticias de la aplicación y notas educativas. Sin consejo médico.",
                "privacy": "Respetamos tu privacidad. Cancela la suscripción en cualquier momento."
            },
            "footer": {
                "about": {
                    "title": "Sobre Guía de Aceites Esenciales y Recetas.",
                    "description": "Aceites esenciales, recetas para difusor y notas de seguridad en una sola aplicación — una referencia educativa de aromaterapia para mezclar y aprender."
                },
                "siteLinks": {
                    "title": "Enlaces del sitio.",
                    "home": "Inicio",
                    "benefits": "Beneficios",
                    "health": "Ideas",
                    "howToUse": "Cómo Usar",
                    "faq": "FAQ",
                    "download": "Descargar",
                    "terms": "Términos de Servicio",
                    "privacy": "Política de Privacidad"
                },
                "contact": {
                    "title": "Contáctanos.",
                    "description": "Desarrollado independientemente por Appostu SRL.",
                    "help": "¿Necesitas ayuda o tienes una pregunta? Contáctanos en:"
                },
                "copyright": "© Copyright Guía de Aceites Esenciales y Recetas",
                "designBy": "Diseño por styleshout",
                "banner": "Información educativa únicamente, no es consejo médico. Esta aplicación no diagnostica, trata, cura ni previene ninguna enfermedad. Consulte a un profesional sanitario antes de usar aceites esenciales, especialmente durante el embarazo, con niños, mascotas o si tiene una afección médica.",
                "disclaimer1": "Información educativa únicamente, no es consejo médico. Esta aplicación no diagnostica, trata, cura ni previene ninguna enfermedad. Consulte a un profesional sanitario antes de usar aceites esenciales, especialmente durante el embarazo, con niños, mascotas o si tiene una afección médica.",
                "disclaimer2": "Desarrollado independientemente por Appostu SRL. Esta aplicación contiene contenido original y no está afiliada, respaldada ni patrocinada por ninguna empresa o marca de aceites esenciales.",
                "backToTop": "Volver arriba"
            },
            "language": {
                "current": "Español"
            }
        },
        ro: {
            "meta": {
                "title": "Ghid Uleiuri Esențiale & Rețete – Referință de aromaterapie și rețete",
                "description": "Explorează 150+ uleiuri esențiale, 590+ rețete pentru difuzor și note de siguranță pentru sarcină și copii. O referință educativă de aromaterapie, cu amestecuri și o listă de cumpărături.",
                "ogTitle": "Ghid Uleiuri Esențiale & Rețete – Referință de aromaterapie și rețete",
                "ogDescription": "150+ uleiuri · 590+ rețete pentru difuzor · note de siguranță pentru sarcină și copii. O referință educativă de aromaterapie. Evaluare 4,9.",
                "twitterTitle": "Ghid Uleiuri Esențiale & Rețete",
                "twitterDescription": "150+ uleiuri, 590+ rețete pentru difuzor și note de siguranță. O referință educativă de aromaterapie. Evaluare 4,9."
            },
            "nav": {
                "home": "Acasă",
                "benefits": "Beneficii",
                "health": "Idei",
                "howToUse": "Cum să Folosești",
                "faq": "Întrebări Frecvente",
                "download": "Descarcă",
                "getTheApp": "Obține Aplicația"
            },
            "hero": {
                "headline": "Referința ta de aromaterapie și rețete",
                "subheadline": "Explorează 150+ uleiuri esențiale, 590+ rețete pentru difuzor și note de siguranță pentru sarcină și copii — un ghid practic pentru amestecuri, învățare și rutine aromate de zi cu zi.",
                "downloadAppStore": "Descarcă Gratuit pe App Store",
                "downloadAppStoreMobile": "Descarcă Gratuit<br>pe App Store",
                "subscribeTips": "Primește note de aromaterapie",
                "subscribeTipsMobile": "Primește note de<br>aromaterapie"
            },
            "benefits": {
                "section1": {
                    "title": "O bibliotecă de utilizări tradiționale",
                    "description": "Răsfoiește note de aromaterapie tradițională despre rutine de zi cu zi, odihnă și atmosfera unei camere, plus note de siguranță pentru sarcină și copii. Fiecare fișă este o referință educativă: cum au folosit oamenii un ulei în difuzor sau, diluat, pe piele, și ce este bine de evitat. Nu este un plan de tratament.",
                    "highlight": "Află utilizările tradiționale. Citește mai întâi notele de siguranță."
                },
                "kidsPregnancy": {
                    "title": "Note de siguranță pentru copii și sarcină",
                    "description": "Note educative pentru bebeluși, copii și sarcină, cu idei de diluare după vârstă și trimestru și uleiuri pe care mulți aleg să le evite. Discutați cu un profesionist din domeniul sănătății înainte de a folosi uleiuri esențiale la copii sau în sarcină. Este o referință, nu un plan de îngrijire.",
                    "highlight": "Note de siguranță pentru familie — nu sfat medical."
                },
                "section2": {
                    "title": "Fișe de uleiuri în buzunar",
                    "description": "Citește fișe pentru 150+ uleiuri esențiale. Vezi cum este folosit tradițional fiecare ulei, plus note de siguranță pentru difuzor și pentru contactul diluat cu pielea. Util dacă ești la început sau dacă amesteci deja.",
                    "highlight": "Referința ta de aromaterapie de buzunar."
                },
                "section3": {
                    "title": "Nu Rămâne Niciodată Fără Favorite",
                    "description": "Urmărește colecția ta personală de uleiuri și vezi instantaneu ce rețete pentru difuzor poți prepara cu uleiurile pe care le ai deja. Ține o listă de cumpărături cu istoricul achizițiilor și primește sugestii inteligente de reaprovizionare, ca să știi mereu ce să cumperi în continuare.",
                    "highlight": "Colecția ta, gata când amesteci."
                },
                "section4": {
                    "title": "Alege parfumul unei camere",
                    "description": "Deschide 590+ rețete pentru difuzor pe care mulți le folosesc pentru o cameră mai luminoasă, o senzație de calm sau o seară liniștită. Salvează favorite și creează amestecuri din uleiurile pe care le ai deja.",
                    "highlight": "Un amestec pentru moment."
                },
                "section5": {
                    "title": "Un ulei de explorat în fiecare zi",
                    "description": "Primește zilnic un ulei în prim-plan și note practice despre utilizarea aromatică tradițională. Vezi cum aduc oamenii uleiurile esențiale în rutine obișnuite — ca educație, nu ca o promisiune de rezultate.",
                    "highlight": "Învață câte puțin în fiecare zi."
                }
            },
            "healthBenefits": {
                "title": "Idei aromate pentru fiecare zi",
                "subtitle": "Utilizări tradiționale pe care mulți le explorează. Informație educativă, nu sfat medical.",
                "cards": {
                    "sleep": {
                        "title": "Seri liniștite",
                        "description": "Mulți difuzează lavandă sau cedru seara. Folosit tradițional pentru a susține o senzație de calm la culcare."
                    },
                    "stress": {
                        "title": "O senzație de calm",
                        "description": "Mulți folosesc bergamotă sau ylang ylang când vor un moment mai liniștit. Aceste arome sunt folosite tradițional pentru a susține o senzație de calm."
                    },
                    "focus": {
                        "title": "O cameră mai luminoasă",
                        "description": "Mulți difuzează mentă sau lămâie când vor o atmosferă mai proaspătă pentru citit sau lucru."
                    },
                    "immune": {
                        "title": "Arome limpezi și proaspete",
                        "description": "Mulți difuzează arbore de ceai sau eucalipt pentru un miros curat și proaspăt în cameră. Folosit tradițional în rutine aromate."
                    },
                    "pain": {
                        "title": "Ritualuri liniștite",
                        "description": "Mulți folosesc tămâie sau mușețel diluate pe piele, ca parte a unui ritual liniștit. Urmează notele de siguranță și fă mai întâi un test pe piele."
                    },
                    "mood": {
                        "title": "O atmosferă mai ușoară",
                        "description": "Mulți folosesc uleiuri citrice precum portocala sau grepfrutul când vor o atmosferă mai ușoară. Folosite tradițional pentru un miros plăcut."
                    }
                }
            },
            "howToUse": {
                "title": "Moduri simple de a te bucura de uleiurile esențiale",
                "subtitle": "Idei aromate și contact diluat cu pielea — nu pentru înghițire",
                "methods": {
                    "diffusion": {
                        "title": "Difuzare",
                        "description": "Pune 3–5 picături într-un difuzor ca să parfumezi o cameră. Un mod simplu de a te bucura de aromaterapie într-un spațiu."
                    },
                    "topical": {
                        "title": "Aplicare Topic",
                        "description": "Diluează cu un ulei purtător și aplică pe punctele de puls sau pe tâmple. Fă întotdeauna mai întâi un test pe piele."
                    },
                    "inhalation": {
                        "title": "Inhalare",
                        "description": "Miroase uleiul din sticluță sau folosește un difuzor. Pentru abur, pune câteva picături într-un bol cu apă fierbinte și inspiră vaporii cu grijă. Nu înghiți apa și nici uleiul."
                    },
                    "bath": {
                        "title": "Baie",
                        "description": "Amestecă 5–10 picături cu un ulei purtător sau săruri Epsom, apoi adaugă amestecul într-o baie caldă."
                    }
                }
            },
            "faq": {
                "title": "Întrebări Frecvente",
                "subtitle": "Tot ce trebuie să știi despre uleiurile esențiale și aplicația noastră",
                "q1": {
                    "question": "Ce sunt uleiurile esențiale și cum funcționează?",
                    "answer": "Uleiurile esențiale sunt extracte concentrate de plante care poartă mirosul unei plante. Oamenii le folosesc în aromaterapie, bucurându-se de miros sau diluându-le înainte să atingă pielea. Această aplicație explică utilizări tradiționale și note de siguranță. Nu prezintă uleiurile ca medicament."
                },
                "q2": {
                    "question": "Această aplicație recomandă să înghiți uleiuri esențiale?",
                    "answer": "Nu. Această aplicație nu recomandă să înghiți uleiuri esențiale și nici să le adaugi în mâncare sau băutură. Unele uleiuri sunt toxice dacă sunt înghițite. Întrebările despre uzul intern țin de un profesionist calificat din domeniul sănătății. Notele de siguranță din aplicație sunt doar educative."
                },
                "q3": {
                    "question": "Cum aleg uleiul esențial potrivit pentru nevoile mele?",
                    "answer": "Răsfoiește notele de utilizare tradițională sau biblioteca de 150+ uleiuri. Fiecare fișă acoperă utilizarea aromatică tradițională, contactul diluat cu pielea și notele de siguranță. Mulți încep cu lavanda pentru un miros calm sau cu menta pentru un miros proaspăt."
                },
                "q4": {
                    "question": "Care este diferența dintre uleiurile pure și sintetice?",
                    "answer": "Uleiurile esențiale pure sunt extracte de plante fără parfum sintetic adăugat. Parfumurile sintetice pot mirosi asemănător, dar nu sunt același extract de plantă. Această aplicație este o referință pentru utilizarea aromatică tradițională. Nu promite un rezultat de sănătate."
                },
                "q5": {
                    "question": "Pot folosi uleiuri esențiale în timpul sarcinii?",
                    "answer": "Unele uleiuri esențiale este mai bine să fie evitate în sarcină, mai ales în primul trimestru. Secțiunea despre sarcină este o referință de siguranță, cu note de diluare și uleiuri pe care mulți le evită. Nu este sfat medical. Discutați cu un profesionist din domeniul sănătății înainte de a folosi orice ulei esențial în sarcină."
                },
                "q6": {
                    "question": "Cum să-mi păstrez uleiurile esențiale?",
                    "answer": "Păstrează uleiurile esențiale în sticle de sticlă închisă (chihlimbar sau albastru cobalt) departe de lumina directă a soarelui și căldură. Ține-le într-un loc răcoros și uscat cu capace bine închise. Majoritatea uleiurilor țin 2-5 ani când sunt păstrate corect, deși uleiurile citrice au o durată de viață mai scurtă de 1-2 ani. Aplicația noastră include o funcție de urmărire pentru a monitoriza inventarul tău de uleiuri."
                },
                "q7": {
                    "question": "Ce este un ulei purtător și de ce am nevoie de unul?",
                    "answer": "Uleiurile purtătoare sunt uleiuri vegetale neutre (ca nucă de cocos, jojoba sau ulei de migdale) folosite pentru a dilua uleiurile esențiale înainte de aplicare topic. Ele 'transportă' uleiul esențial pe pielea ta în siguranță, prevenind iritații sau reacții de sensibilitate. O diluare tipică este 2-3 picături de ulei esențial per linguriță de ulei purtător pentru adulți."
                },
                "q8": {
                    "question": "Pot copiii folosi uleiurile esențiale în siguranță?",
                    "answer": "Pielea copiilor este mai sensibilă, iar unele uleiuri, între care eucaliptul și menta, sunt adesea evitate la copiii mici. Secțiunea pentru copii este o referință educativă de siguranță, cu note pe vârste. Discutați cu un profesionist din domeniul sănătății înainte de a folosi uleiuri esențiale la copii. Această aplicație nu indică o doză pentru un copil."
                },
                "q9": {
                    "question": "Câte picături de ulei esențial să folosesc?",
                    "answer": "Pentru un difuzor, o notă educativă obișnuită este 3–5 picături în rezervorul de apă. Pentru pielea unui adult, o notă obișnuită este o diluție de 1–3% într-un ulei purtător. Pentru baie, amestecă 5–10 picături cu un ulei purtător sau săruri înainte să atingă apa. Sunt note educative despre miros și piele, nu o doză pentru o afecțiune."
                },
                "q10": {
                    "question": "Care sunt cele mai bune uleiuri esențiale pentru începători?",
                    "answer": "Puncte de plecare obișnuite: lavanda pentru un miros calm și rutine de seară, menta pentru un miros proaspăt, lămâia pentru un miros luminos și curățenia casei, arborele de ceai pentru rutine de îngrijire a pielii după un test, și tămâia ca ulei aromatic clasic. Diluează înainte de contactul cu pielea. Nu este un ghid de tratament."
                },
                "q11": {
                    "question": "Cât timp țin uleiurile esențiale?",
                    "answer": "Durata de viață variază după tipul de ulei. Majoritatea uleiurilor esențiale țin 2-5 ani când sunt păstrate corect. Uleiurile citrice (lămâie, portocală, grepfrut) au durate de viață mai scurte de 1-2 ani. Uleiurile lemnoase (santal, cedru) și unele florale pot ține 6-8 ani sau mai mult. Funcția noastră de urmărire a inventarului te ajută să monitorizezi datele de prospețime."
                },
                "q12": {
                    "question": "Pot amesteca diferite uleiuri esențiale împreună?",
                    "answer": "Da. Amestecarea creează un miros propriu. Aplicația include 590+ rețete pentru difuzor și îți permite să le salvezi pe ale tale. Începe cu două sau trei uleiuri."
                },
                "q13": {
                    "question": "Care este diferența dintre difuzare și aplicare topic?",
                    "answer": "Difuzarea trimite mirosul în aer. Mulți o folosesc pentru atmosfera unei camere. Aplicarea pe piele înseamnă un ulei diluat: este nevoie de un ulei purtător și de un test pe piele. Aplicația le explică pe ambele ca note educative. Nu recomandă înghițirea uleiurilor."
                },
                "q14": {
                    "question": "De unde provin notele din aplicație?",
                    "answer": "Fișele se bazează pe literatură de aromaterapie și pe utilizarea tradițională. Sunt doar informații educative. Această aplicație nu diagnostichează, nu tratează, nu vindecă și nu previne nicio boală. Discutați cu un profesionist din domeniul sănătății despre întrebările medicale."
                },
                "q15": {
                    "question": "Cum mă poate ajuta aplicația Uleiuri Esențiale?",
                    "answer": "Aplicația este o referință educativă de aromaterapie. Răsfoiește note de utilizare tradițională, 150+ fișe de uleiuri și 590+ rețete pentru difuzor. Citește note de siguranță pentru sarcină și copii, urmărește uleiurile pe care le ai și salvează rețete. Gratuit pe iOS și Android."
                }
            },
            "testimonials": {
                "title": "Iubit de Mii",
                "subtitle": "Oameni care amestecă și învață aromaterapie",
                "quotes": [{"text": "Biblioteca de uleiuri și notele de siguranță sunt clare, iar urmărirea inventarului îmi economisește timp. O recomand oricui învață aromaterapie."}, {"text": "Ca începător, rețetele au făcut amestecurile pentru difuzor simple și plăcute. Căutarea mă ajută să găsesc repede un ulei sau o rețetă."}, {"text": "Baza de date completă de uleiuri și notele de siguranță îmi dau încredere în utilizarea uleiurilor esențiale. Salvarea favoritelor și notelor îmi ține amestecurile perfect organizate."}, {"text": "Biblioteca de utilizări tradiționale este ușor de răsfoit, iar notele de siguranță îmi amintesc să verific înainte să difuzez sau să diluez. A devenit referința mea de aromaterapie de zi cu zi."}]
            },
            "download": {
                "title": "Începe să explorezi azi",
                "subtitle": "Descarcă referința educativă: 150+ uleiuri, 590+ rețete pentru difuzor și note de siguranță pentru sarcină și copii. Evaluare 4,9.",
                "button": "Descarcă Gratuit pe App Store",
                "buttonMobile": "Descarcă Gratuit<br>pe App Store",
                "appStoreAlt": "Descarcă pe App Store",
                "googlePlayAlt": "Disponibil pe Google Play"
            },
            "socialShare": {
                "label": "Distribuie cu prietenii:"
            },
            "subscribe": {
                "title": "Note de aromaterapie pe e-mail",
                "subtitle": "Din când în când, rețete, noutăți despre aplicație și note educative. Fără sfat medical.",
                "privacy": "Respectăm intimitatea ta. Dezabonează-te oricând."
            },
            "footer": {
                "about": {
                    "title": "Despre Ghid Uleiuri Esențiale & Rețete.",
                    "description": "Uleiuri esențiale, rețete pentru difuzor și note de siguranță într-o singură aplicație — o referință educativă de aromaterapie pentru amestecuri și învățare."
                },
                "siteLinks": {
                    "title": "Link-uri site.",
                    "home": "Acasă",
                    "benefits": "Beneficii",
                    "health": "Idei",
                    "howToUse": "Cum să Folosești",
                    "faq": "Întrebări Frecvente",
                    "download": "Descarcă",
                    "terms": "Termeni de Serviciu",
                    "privacy": "Politica de Confidențialitate"
                },
                "contact": {
                    "title": "Contactează-ne.",
                    "description": "Dezvoltat independent de Appostu SRL.",
                    "help": "Ai nevoie de ajutor sau ai o întrebare? Contactează-ne la:"
                },
                "copyright": "© Copyright Ghid Uleiuri Esențiale & Rețete",
                "designBy": "Design de styleshout",
                "banner": "Doar informații educative, nu sfat medical. Această aplicație nu diagnostichează, nu tratează, nu vindecă și nu previne nicio boală. Discutați cu un profesionist din domeniul sănătății înainte de a folosi uleiuri esențiale, mai ales în sarcină, cu copii, animale de companie sau dacă aveți o afecțiune medicală.",
                "disclaimer1": "Doar informații educative, nu sfat medical. Această aplicație nu diagnostichează, nu tratează, nu vindecă și nu previne nicio boală. Discutați cu un profesionist din domeniul sănătății înainte de a folosi uleiuri esențiale, mai ales în sarcină, cu copii, animale de companie sau dacă aveți o afecțiune medicală.",
                "disclaimer2": "Dezvoltat independent de Appostu SRL. Această aplicație conține conținut original și nu este afiliată, susținută sau sponsorizată de nicio companie sau marcă de uleiuri esențiale.",
                "backToTop": "Înapoi sus"
            },
            "language": {
                "current": "Română"
            }
        }
    };

    // State
    let currentLanguage = CONFIG.defaultLanguage;
    let translations = {};
    let isInitialized = false;

    /**
     * Detect user's preferred language
     * Priority: localStorage > browser language > default
     */
    function detectLanguage() {
        // Check localStorage first
        const savedLanguage = localStorage.getItem(CONFIG.storageKey);
        if (savedLanguage && CONFIG.supportedLanguages.includes(savedLanguage)) {
            return savedLanguage;
        }

        // Check browser language
        const browserLang = navigator.language || navigator.userLanguage;
        if (browserLang) {
            const mappedLang = LANGUAGE_MAP[browserLang];
            if (mappedLang && CONFIG.supportedLanguages.includes(mappedLang)) {
                return mappedLang;
            }
            
            // Try matching just the primary language code
            const primaryLang = browserLang.split('-')[0];
            if (CONFIG.supportedLanguages.includes(primaryLang)) {
                return primaryLang;
            }
        }

        // Default to English
        return CONFIG.defaultLanguage;
    }

    /**
     * Get translations for a specific language (from embedded translations)
     */
    function loadTranslations(lang) {
        // Return embedded translations
        if (TRANSLATIONS[lang]) {
            return TRANSLATIONS[lang];
        }
        
        // Fallback to English
        if (lang !== 'en' && TRANSLATIONS['en']) {
            console.log('Falling back to English translations');
            return TRANSLATIONS['en'];
        }
        
        return {};
    }

    /**
     * Get a translation by key path (e.g., 'nav.home')
     */
    function t(keyPath, fallback = '') {
        const keys = keyPath.split('.');
        let value = translations;

        for (const key of keys) {
            if (value && typeof value === 'object' && key in value) {
                value = value[key];
            } else {
                console.warn(`Translation key not found: ${keyPath}`);
                return fallback || keyPath;
            }
        }

        return value || fallback || keyPath;
    }

    /**
     * Apply translations to all elements with data-i18n attributes
     */
    function applyTranslations() {
        // Translate text content
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = t(key);
            if (translation && translation !== key) {
                element.innerHTML = translation;
            }
        });

        // Translate attributes (title, alt, placeholder, aria-label)
        const attributeTypes = ['title', 'alt', 'placeholder', 'aria-label', 'href', 'content'];
        attributeTypes.forEach(attr => {
            document.querySelectorAll(`[data-i18n-${attr}]`).forEach(element => {
                const key = element.getAttribute(`data-i18n-${attr}`);
                const translation = t(key);
                if (translation && translation !== key) {
                    if (attr === 'content') {
                        element.setAttribute('content', translation);
                    } else {
                        element.setAttribute(attr, translation);
                    }
                }
            });
        });

        // Update page title
        const titleTranslation = t('meta.title');
        if (titleTranslation && titleTranslation !== 'meta.title') {
            document.title = titleTranslation;
        }

        // Update meta description
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            const descTranslation = t('meta.description');
            if (descTranslation && descTranslation !== 'meta.description') {
                metaDesc.setAttribute('content', descTranslation);
            }
        }

        // Update Open Graph tags
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) {
            const ogTitleTranslation = t('meta.ogTitle');
            if (ogTitleTranslation && ogTitleTranslation !== 'meta.ogTitle') {
                ogTitle.setAttribute('content', ogTitleTranslation);
            }
        }

        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) {
            const ogDescTranslation = t('meta.ogDescription');
            if (ogDescTranslation && ogDescTranslation !== 'meta.ogDescription') {
                ogDesc.setAttribute('content', ogDescTranslation);
            }
        }

        // Update Twitter Card tags
        const twitterTitle = document.querySelector('meta[name="twitter:title"]');
        if (twitterTitle) {
            const twitterTitleTranslation = t('meta.twitterTitle');
            if (twitterTitleTranslation && twitterTitleTranslation !== 'meta.twitterTitle') {
                twitterTitle.setAttribute('content', twitterTitleTranslation);
            }
        }

        const twitterDesc = document.querySelector('meta[name="twitter:description"]');
        if (twitterDesc) {
            const twitterDescTranslation = t('meta.twitterDescription');
            if (twitterDescTranslation && twitterDescTranslation !== 'meta.twitterDescription') {
                twitterDesc.setAttribute('content', twitterDescTranslation);
            }
        }

        // Update HTML lang attribute
        document.documentElement.lang = currentLanguage;

        // Update language switcher current language display
        updateLanguageSwitcher();
    }

    /**
     * Update the language switcher UI to reflect current language
     */
    function updateLanguageSwitcher() {
        // Update current language display
        const currentLangDisplay = document.querySelector('.language-switcher__current');
        if (currentLangDisplay) {
            currentLangDisplay.textContent = LANGUAGE_NAMES[currentLanguage];
        }

        // Update active state in dropdown
        document.querySelectorAll('.language-switcher__dropdown button').forEach(button => {
            const lang = button.getAttribute('data-lang');
            if (lang === currentLanguage) {
                button.classList.add('is-active');
            } else {
                button.classList.remove('is-active');
            }
        });
    }

    /**
     * Set the current language
     */
    function setLanguage(lang) {
        console.log('setLanguage called with:', lang);
        if (!CONFIG.supportedLanguages.includes(lang)) {
            console.warn(`Unsupported language: ${lang}`);
            return Promise.resolve();
        }

        if (lang === currentLanguage && isInitialized) {
            console.log('Language already set, skipping');
            return Promise.resolve(); // Already set
        }

        currentLanguage = lang;
        
        // Save to localStorage
        localStorage.setItem(CONFIG.storageKey, lang);
        console.log('Saved to localStorage:', lang);

        // Load translations (from embedded object instead of fetch)
        translations = loadTranslations(lang);
        console.log('Translations loaded:', Object.keys(translations));

        // Apply translations
        applyTranslations();
        console.log('Translations applied');

        // Dispatch event for other components
        window.dispatchEvent(new CustomEvent('languageChanged', { 
            detail: { language: lang } 
        }));

        return Promise.resolve();
    }

    /**
     * Get current language
     */
    function getLanguage() {
        return currentLanguage;
    }

    /**
     * Get all translations for current language
     */
    function getTranslations() {
        return translations;
    }

    /**
     * Get supported languages
     */
    function getSupportedLanguages() {
        return CONFIG.supportedLanguages.map(lang => ({
            code: lang,
            name: LANGUAGE_NAMES[lang]
        }));
    }

    /**
     * Initialize the language switcher UI
     */
    function initLanguageSwitcher() {
        const switcher = document.querySelector('.language-switcher');
        if (!switcher) return;

        const toggle = switcher.querySelector('.language-switcher__toggle');
        const dropdown = switcher.querySelector('.language-switcher__dropdown');

        if (!toggle || !dropdown) return;

        // Toggle dropdown on click
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            switcher.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', switcher.classList.contains('is-open'));
        });

        // Handle language selection
        dropdown.querySelectorAll('button').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = button.getAttribute('data-lang');
                console.log('Language button clicked:', lang);
                if (lang) {
                    setLanguage(lang);
                    console.log('Language set to:', lang);
                    switcher.classList.remove('is-open');
                    toggle.setAttribute('aria-expanded', 'false');
                }
            });
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!switcher.contains(e.target)) {
                switcher.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });

        // Keyboard navigation
        switcher.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                switcher.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.focus();
            }
        });
    }

    /**
     * Initialize the i18n module
     */
    function init() {
        console.log('i18n.init() called');
        // Detect and set language
        const detectedLang = detectLanguage();
        console.log('Detected language:', detectedLang);
        
        // Synchronous initialization (no async needed since we use embedded translations)
        setLanguage(detectedLang);

        // Initialize language switcher
        initLanguageSwitcher();

        isInitialized = true;

        console.log(`i18n initialized with language: ${currentLanguage}`);
    }

    // Public API
    global.i18n = {
        init,
        t,
        setLanguage,
        getLanguage,
        getTranslations,
        getSupportedLanguages,
        applyTranslations
    };

})(window);
