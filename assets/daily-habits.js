const lightGuidance = {
  label: "Expert recommendations on light and sleep, PLOS Biology 2022",
  url: "https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.3001571",
};

const sleepGuidance = {
  label: "Healthy sleep habits, National Heart, Lung, and Blood Institute",
  url: "https://www.nhlbi.nih.gov/health/sleep-deprivation/healthy-sleep-habits",
};

export const dailyHabits = [
  {
    id: "daylight",
    area: "Sleep",
    name: "Get outdoor daylight",
    evidence: "Emerging",
    // Offer in new plans at the usual suggestion threshold. Existing plans opt in.
    gain: 25,
    onByDefault: false,
    goals: ["sleep"],
    why: "Take a morning drink outside or go for a short daylight walk. A shady spot counts, even on cloudy days.",
    shows: "Daylight helps set your body clock. In a study of over 88,000 adults, people who got more light during the day had a lower risk of death. The study can’t tell us whether extra daylight extends life or how many minutes to aim for.",
    caution: "Never look directly at the sun. Protect your skin and eyes, especially when the UV index is 3 or higher. If you work nights, avoid bright light just before your daytime sleep.",
    sources: [
      lightGuidance,
      sleepGuidance,
      {
        label: "Day and night light exposure and mortality, PNAS 2024",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11513964/",
      },
      {
        label: "Sun safety, CDC",
        url: "https://www.cdc.gov/skin-cancer/sun-safety/index.html",
      },
    ],
  },
  {
    id: "dimlights",
    area: "Sleep",
    name: "Dim lights before bed",
    evidence: "Emerging",
    gain: 0,
    onByDefault: false,
    goals: ["sleep"],
    why: "In the hour before sleep, switch bright overhead lights to a low lamp. Dim your screens and block stray light in the bedroom.",
    shows: "Bright light before bed can delay sleep. A large study linked brighter nights with higher rates of heart disease. It didn’t test whether dimming lights prevents heart disease.",
    caution: "Keep enough light to move safely, especially on stairs and on the way to the bathroom.",
    sources: [
      sleepGuidance,
      lightGuidance,
      {
        label: "Night light exposure and cardiovascular disease, JAMA Network Open 2025",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550636/",
      },
    ],
  },
  {
    id: "interdental",
    area: "Health",
    name: "Clean between teeth",
    evidence: "Emerging",
    gain: 0,
    onByDefault: false,
    why: "Once a day, use floss or a small interdental brush alongside your usual brushing. Try keeping it next to your toothbrush.",
    shows: "Cleaning between teeth reaches plaque that brushing misses. Short trials suggest it may reduce gum inflammation, but the evidence is limited. A longer life hasn’t been proven.",
    caution: "Be gentle. If a brush won’t fit, ask your dental team which size or tool to use.",
    sources: [
      {
        label: "Oral hygiene, National Institute of Dental and Craniofacial Research 2024",
        url: "https://www.nidcr.nih.gov/health-info/oral-hygiene",
      },
      {
        label: "Cleaning between teeth, Cochrane review 2019",
        url: "https://www.cochrane.org/evidence/CD012018_home-use-devices-cleaning-between-teeth-addition-toothbrushing-prevent-and-control-gum-diseases-and",
      },
    ],
  },
];
