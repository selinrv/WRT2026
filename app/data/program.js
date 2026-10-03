// Conference program, transcribed from public/Program_WRT2026.pdf.
// All times are Eastern European Time (EET).
//
// Item kinds:
//   talk  — { time, speaker, country, mode: "in person" | "online", title, keynote? }
//   break — { time, label }            (coffee, lunch, poster session…)
//   event — { time, label, details? }  (registration, opening, reception, dinner)
// Talks are grouped into sessions, each with its chairman. `zoom` is the
// day's meeting link for online participants.

export const programPdf = "/Program_WRT2026.pdf";

export const program = [
    {
        id: "oct-5",
        weekday: "Monday",
        date: "5 October",
        isoDate: "2026-10-05",
        sessions: [
            {
                items: [
                    { kind: "event", time: "17.00 - 19.00", label: "Registration & Meeting" },
                    { kind: "event", time: "19.00 - 21.00", label: "Welcome reception" },
                ],
            },
        ],
    },
    {
        id: "oct-6",
        weekday: "Tuesday",
        date: "6 October",
        isoDate: "2026-10-06",
        zoom: "https://us02web.zoom.us/j/83643198001?pwd=On5HXCZ9TPbVsaxl7cbOxhxNUYXNAG.1",
        sessions: [
            {
                items: [
                    { kind: "event", time: "09.30 - 10.00", label: "Registration & Meeting" },
                    {
                        kind: "event",
                        time: "10.00 - 10.20",
                        label: "Opening & Greetings",
                        details: [
                            "Igor KRIVTSUN — WRT 2026 Chairman, PWI Director, Ukraine",
                            "Stephan EGERLAND — IIW President, Austria",
                            "Fernando MANAS — EWF, Spain",
                            "Oleksandra ANTONIOUK — SCNC of Ukraine, Ukraine",
                        ],
                    },
                ],
            },
            {
                chairman: "Serhiy MAKSYMOV",
                items: [
                    { kind: "talk", time: "10.20 - 10.50", keynote: true, speaker: "Igor KRIVTSUN", country: "Ukraine", mode: "in person", title: "Research and development activities of the E.O. Paton Electric Welding Institute in the field of welding and related technologies" },
                    { kind: "talk", time: "10.50 - 11.10", speaker: "Dmytro KOVALCHUK", country: "Ukraine", mode: "in person", title: "3D printing of Refractory Metals Using xBeam 3D Metal Printing Technology" },
                    { kind: "talk", time: "11.10 - 11.30", speaker: "Rafael NUNES", country: "Belgium", mode: "online", title: "Wire Arc Additive Manufacturing of High-Strength Aluminium 7075: Enabling On-Demand Production for Defence" },
                    { kind: "break", time: "11.30 - 12.00", label: "Coffee-break" },
                    { kind: "talk", time: "12.00 - 12.20", speaker: "Oleksii SEMENOV", country: "Ukraine", mode: "in person", title: "Modelling of Weld Pool Dynamics and Penetration in Laser-Activated TIG Spot Welding of Copper" },
                    { kind: "talk", time: "12.20 - 12.40", speaker: "Juliana Guadalupe ROSADO CARRASCO", country: "Mexico", mode: "online", title: "Dynamic Strengthening of DP980 Steel Welded by the Cold Metal Transfer Process" },
                    { kind: "talk", time: "12.40 - 13.00", speaker: "Wojciech ŁACISZ", country: "Poland", mode: "in person", title: "Manufacturing of Metal Powders with Customized Chemical Composition for Welding and Coating Applications via Ultrasonic Atomization" },
                    { kind: "break", time: "13.00 - 14.00", label: "Lunch" },
                ],
            },
            {
                chairman: "Viktor KVASNYTSKYI",
                items: [
                    { kind: "talk", time: "14.00 - 14.30", keynote: true, speaker: "Patricio MENDEZ", country: "Canada", mode: "online", title: "Handheld Laser Beam Welding and its Fast Adoption in Industry" },
                    { kind: "talk", time: "14.30 - 14.50", speaker: "Andrii MOMOT", country: "Ukraine", mode: "in person", title: "Numerical Modelling of Anode Processes in an Electric Arc with Convectively Evaporating Anode" },
                    { kind: "talk", time: "14.50 - 15.10", speaker: "Adelaide ALMEIDA", country: "Portugal", mode: "online", title: "Advancing Additive Manufacturing Qualifications for the Aerospace and Defence Sectors: The Role of the AILEEN Centres of Vocational Excellence" },
                    { kind: "talk", time: "15.10 - 15.30", speaker: "Viktor SAVITSKY", country: "Ukraine", mode: "in person", title: "Application of Digital Image Correlation for Deformation Assessment in Laser Directed Energy Deposition (DED-L)" },
                    { kind: "break", time: "15.30 - 16.00", label: "Coffee-break" },
                    { kind: "talk", time: "16.00 - 16.20", speaker: "Roman YUZEFOVYCH", country: "Ukraine", mode: "in person", title: "Analysis of the Non-Stationary Properties of Bearing Case Vibration Internal with Axial Misalignment" },
                    { kind: "talk", time: "16.20 - 16.40", speaker: "Rostyslav PODOLSKYI", country: "Ukraine", mode: "online", title: "Influence of Selective Laser Melting Parameters on the Geometry of the Melt Pool of Inconel 718 Alloy" },
                    { kind: "talk", time: "16.40 - 17.00", speaker: "Andrii CHORNENKYI", country: "Ukraine", mode: "in person", title: "Problems of Healing Anisotropic Bodies with Cracks by Injection" },
                ],
            },
        ],
    },
    {
        id: "oct-7",
        weekday: "Wednesday",
        date: "7 October",
        isoDate: "2026-10-07",
        zoom: "https://us02web.zoom.us/j/88149628501?pwd=4CKCTEQ481MbZDOEGA1nC1xKFmQRT4.1",
        sessions: [
            {
                chairman: "Ganna KONONENKO",
                items: [
                    { kind: "talk", time: "10.00 - 10.30", keynote: true, speaker: "Madeleine DU TOIT", country: "Australia", mode: "online", title: "From Outback to Ocean - Confronting pipeline welding challenges in Australia" },
                    { kind: "talk", time: "10.30 - 10.50", speaker: "Viktor KVASNYTSKYI", country: "Ukraine", mode: "in person", title: "AI-driven Solutions for WAAM Production of Spatial Products" },
                    { kind: "talk", time: "10.50 - 11.10", speaker: "Oleh MAKHNENKO", country: "Ukraine", mode: "online", title: "Increasing the Service Life of Welded Joints of Absorbing Rods of the Control and Protection System of WWER-1000 Reactors" },
                    { kind: "talk", time: "11.10 - 11.30", speaker: "Oleksii KAGLYAK", country: "Ukraine", mode: "in person", title: "Laser Forming and Strengthening Treatment of Metal Sheet Materials" },
                    { kind: "break", time: "11.30 - 12.00", label: "Coffee-break" },
                    { kind: "talk", time: "12.00 - 12.20", speaker: "Serhiy MAKSYMOV", country: "Ukraine", mode: "in person", title: "Corrosion Resistance of Welded Joints of 2205 Duplex Steel During Wet Underwater Welding" },
                    { kind: "talk", time: "12.20 - 12.40", speaker: "Serhii SALII", country: "Ukraine", mode: "online", title: "Hybrid Laser-Casting Technology for Manufacturing Bimetallic Materials with a Corrosion-Resistant Ni-Cr-W Functional Layer" },
                    { kind: "talk", time: "12.40 - 13.00", speaker: "Oleksandr ROMANENKO", country: "Ukraine", mode: "in person", title: "Development of High-Frequency Generators and Instruments for Electroporation" },
                    { kind: "break", time: "13.00 - 14.00", label: "Lunch" },
                ],
            },
            {
                chairman: "Valeriy NAUMYK",
                items: [
                    { kind: "talk", time: "14.00 - 14.30", keynote: true, speaker: "Ebrahim KARIMI-SIBAKI", country: "Austria", mode: "online", title: "Multiphysics Modeling of Electroslag Remelting (ESR): From Fundamental Phenomena to Process Understanding" },
                    { kind: "talk", time: "14.30 - 14.50", speaker: "Mykhailo VORON", country: "Ukraine", mode: "in person", title: "Structure-Phase State and Properties of Al-4Ni-11La Creep-Resistant Casting Alloy after Mg, Si, Cu and Mn Addition" },
                    { kind: "talk", time: "14.50 - 15.10", speaker: "Stanislav TSYHICHKO", country: "Ukraine", mode: "online", title: "The Effect of the Induction Crucible-Free Zone Melting Process on the Structure and Properties of the Intermetallic Alloy of the Ti-Al-Nb-Zr-Co-LaB6 Alloying System" },
                    { kind: "talk", time: "15.10 - 15.30", speaker: "Yurii KOSTETSKYI", country: "Ukraine", mode: "in person", title: "Metallurgical Aspects of Fe-Al Alloy Production using Electroslag Technology" },
                    { kind: "break", time: "15.30 - 16.00", label: "Coffee-break" },
                    { kind: "talk", time: "16.00 - 16.20", speaker: "Kateryna KVASNYTSKA", country: "Ukraine", mode: "in person", title: "The Influence of Alloying Elements on the Wear Resistance of Iron-Based Alloys for Improving Special Properties of Cast Parts for Power Engineering" },
                    { kind: "talk", time: "16.20 - 16.40", speaker: "Pavlo YAKOVCHUK", country: "Ukraine", mode: "online", title: "A Leave-One-Material-Out Study of Neural Networks and Gaussian Processes for Multiaxial Fatigue Life" },
                    { kind: "talk", time: "16.40 - 17.00", speaker: "Serhii LAVRYS", country: "Ukraine", mode: "in person", title: "Improving the Corrosion and Wear Resistance of 3D-Printed Titanium Alloy Ti-6Al-4V by Gas Nitriding" },
                ],
            },
        ],
    },
    {
        id: "oct-8",
        weekday: "Thursday",
        date: "8 October",
        isoDate: "2026-10-08",
        zoom: "https://us02web.zoom.us/j/86310175254?pwd=op4wDG8NlGa4eGiJThbCaf33ZuvhXi.1",
        sessions: [
            {
                chairman: "Serhiy SCHWAB",
                items: [
                    { kind: "talk", time: "10.00 - 10.30", keynote: true, speaker: "Mykola LAVRSKYI", country: "France", mode: "online", title: "Deep Learning for EBSD-Based Phase Segmentation in Low-Carbon Steels" },
                    { kind: "talk", time: "10.30 - 10.50", speaker: "Ganna KONONENKO", country: "Ukraine", mode: "in person", title: "Influence of Technological Parameters of the LPBF Process on the Formation of a Single Track in the Nickel Superalloy ABD900" },
                    { kind: "talk", time: "10.50 - 11.10", speaker: "Oleksii GORNOSTAI", country: "Ukraine", mode: "online", title: "Magnesium Alloys and Their Functional Coatings on Titanium Substrates for Biomedical Applications" },
                    { kind: "talk", time: "11.10 - 11.30", speaker: "Valeriy NAUMYK", country: "Ukraine", mode: "in person", title: "Improving the Technology of Manufacturing Cast Parts for Aviation and Power Engineering" },
                    { kind: "break", time: "11.30 - 12.00", label: "Coffee-break" },
                    { kind: "talk", time: "12.00 - 12.20", speaker: "Orest BILYY", country: "Mexico", mode: "online", title: "Application of Artificial Neural Networks for Processing Fatigue Crack Growth Monitoring Data" },
                    { kind: "talk", time: "12.20 - 12.40", speaker: "Yevhen TITKOV", country: "Ukraine", mode: "in person", title: "Fine Structure Features of the Low-Cost Ti-1.5Fe-0.4O Titanium Alloy" },
                    { kind: "talk", time: "12.40 - 13.00", speaker: "Maksym RUSYNYK", country: "Ukraine", mode: "online", title: "Influence of Electron Beam Parameters on the Formation of Temperature Gradient and Microstructure of Powder Hard Alloy Compacts" },
                    { kind: "break", time: "13.00 - 14.00", label: "Lunch" },
                ],
            },
            {
                chairman: "Pavlo KALIUZHNYI",
                items: [
                    { kind: "talk", time: "14.00 - 14.20", speaker: "Dmytro KOVALENKO", country: "Ukraine", mode: "in person", title: "Advances and Prospects of Experimental Research into High-Frequency Pulsed TIG Welding" },
                    { kind: "talk", time: "14.20 - 14.40", speaker: "Pravin BHAKTE", country: "India", mode: "online", title: "Influence of Weld Geometry Characteristics on the Mechanical Performance of Fiber Laser Welded Dissimilar SS316 Stainless Steel–Inconel 718 Joints" },
                    { kind: "talk", time: "14.40 - 15.00", speaker: "Vladyslav MATVIICHUK", country: "Ukraine", mode: "online", title: "Electron Beam Powder Bed Fusion of VT6 Titanium Alloy for Aircraft Applications" },
                    { kind: "talk", time: "15.00 - 15.10", speaker: "Ivan TRNKA", country: "Czech Republic", mode: "in person", title: "SaZ s.r.o. and the E.O. Paton Institute Cooperation" },
                    { kind: "talk", time: "15.10 - 15.20", speaker: "Yanchao HU", country: "Ukraine", mode: "online", title: "Numerical Investigation of Thermal Behavior under Different Pulse-Frequency Matching Conditions in Double-Pulse Laser–MAG Hybrid Welding" },
                    { kind: "talk", time: "15.20 - 15.30", speaker: "Ziqiao ZHONG", country: "Ukraine", mode: "online", title: "The Effect of Current Polarity on the Arc Stability and Microstructure of Underwater Submerged-Arc Welds" },
                    { kind: "break", time: "15.30 - 16.00", label: "Coffee-break" },
                    { kind: "talk", time: "16.00 - 16.20", speaker: "Heriberto GRANADOS BECERRA", country: "Mexico", mode: "online", title: "Creep Behavior and Microstructural Evolution at 725 °C of the Inconel-625/AL-6XN Welded Joint Welded Using Synergic GMAW-P" },
                    { kind: "talk", time: "16.20 - 16.40", speaker: "Mykola CHERVIAKOV", country: "Ukraine", mode: "in person", title: "Thermodeformation Profile of As-Deposited Nickel-Based Alloys as a New Integral Technological Characteristic for Arc Additive Manufacturing" },
                    { kind: "talk", time: "16.40 - 17.00", speaker: "Vladyslav ONISHCHENKO", country: "Ukraine", mode: "online", title: "Comparative Buckling Analysis of Metallic and Polymeric Thin-Walled Deployable Shell Structures" },
                ],
            },
            {
                items: [
                    { kind: "event", time: "19.00 - 23.00", label: "Conference Dinner" },
                ],
            },
        ],
    },
    {
        id: "oct-9",
        weekday: "Friday",
        date: "9 October",
        isoDate: "2026-10-09",
        zoom: "https://us02web.zoom.us/j/85867452477?pwd=eJEIegSU2cCpwXG04CCW41I5FSO7in.1",
        sessions: [
            {
                chairman: "Maksym IURZHENKO",
                items: [
                    { kind: "talk", time: "10.00 - 10.30", keynote: true, speaker: "Sergio de Traglia AMANCIO FILHO", country: "Austria", mode: "online", title: "Friction-based Spot Welding and Joining of Thermoplastics and Hybrid Structures" },
                    { kind: "talk", time: "10.30 - 10.40", speaker: "Donghu ZENG", country: "Ukraine", mode: "online", title: "A Fully Coupled Path-Based Reduced-Order Model for Transient Heat Transfer during PE100 Pipe Butt-Fusion Welding" },
                    { kind: "talk", time: "10.40 - 10.50", speaker: "Maksym KOVALCHUK", country: "Ukraine", mode: "online", title: "Influence of Hydrogen Mixtures on Polymer Gasket Materials" },
                    { kind: "talk", time: "10.50 - 11.00", speaker: "Dmytro KUNYTSKYI", country: "Ukraine", mode: "online", title: "Structure and Properties of Biopolymer Cryogel Materials Obtained by 3D Bioprinting" },
                    { kind: "talk", time: "11.00 - 11.10", speaker: "Viktoriia TALANIUK", country: "Poland", mode: "online", title: "MWCNT/PDMS Nanocomposites for Multifunctional Thermal and Mechanical Energy Harvesting" },
                    { kind: "talk", time: "11.10 - 11.20", speaker: "Ivan KOROLKOV", country: "Ukraine", mode: "online", title: "FDM 3D Printing of Bioactive PLA+ Structures with a Hydroxyapatite Coating: Mechanical and Thermomechanical Characterization" },
                    { kind: "talk", time: "11.20 - 11.30", speaker: "Oleksandr LYSENKO", country: "Ukraine", mode: "online", title: "Infrared Thermography and Computer Vision for In-Situ Monitoring of Interlayer Adhesion in FDM 3D Printing" },
                    { kind: "break", time: "11.30 - 12.00", label: "Coffee-break" },
                    { kind: "event", time: "12.00 - 12.40", label: "Poster session" },
                    { kind: "event", time: "12.40 - 13.00", label: "Closing & Wrap-up" },
                ],
            },
        ],
    },
];

// Talks that can receive an uploaded presentation, grouped by day. Shared by
// the upload form (to build the day/time/title pickers) and the upload action
// (to look the chosen talk up again rather than trusting submitted text).
export const presentationDays = program
    .map((day) => ({
        id: day.id,
        label: `${day.weekday}, ${day.date}`,
        dayNumber: String(Number(day.isoDate.slice(8))),
        talks: day.sessions
            .flatMap((s) => s.items)
            .filter((item) => item.kind === "talk")
            .map((talk) => ({
                start: talk.time.split(" - ")[0],
                time: talk.time,
                title: talk.title,
                speaker: talk.speaker,
            })),
    }))
    .filter((day) => day.talks.length > 0);

export function findPresentationSlot(dayNumber, start) {
    const day = presentationDays.find((d) => d.dayNumber === String(dayNumber));
    const talk = day?.talks.find((t) => t.start === start);
    return day && talk ? { day, talk } : null;
}
