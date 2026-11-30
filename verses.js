// Each entry supplies its wording, reference, translation, and theme.
// Excerpts are identified beside their reference.

const verses = [
    {
      reference: "James 2:18",
      translation: "ESV",
      theme: "Faith",
      text: 'But someone will say, “You have faith and I have works.” Show me your faith apart from your works, and I will show you my faith by my works.'
    },
    {
      reference: "Psalm 138:8",
      translation: "ESV",
      theme: "Purpose",
      text: "The LORD will fulfill his purpose for me; your steadfast love, O LORD, endures forever. Do not forsake the work of your hands."
    },
    {
      reference: "Romans 12:12",
      translation: "ESV",
      theme: "Perseverance",
      text: "Rejoice in hope, be patient in tribulation, be constant in prayer."
    },
    {
      reference: "Proverbs 16:3",
      translation: "NIV",
      theme: "Work & plans",
      text: "Commit to the LORD whatever you do, and he will establish your plans."
    },
    {
      reference: "James 1:5",
      translation: "ESV",
      theme: "Wisdom",
      text: "If any of you lacks wisdom, let him ask God, who gives generously to all without reproach, and it will be given him."
    },
    {
      reference: "Proverbs 1:7",
      translation: "ESV",
      theme: "Wisdom",
      text: "The fear of the LORD is the beginning of knowledge; fools despise wisdom and instruction."
    },
    {
      reference: "Proverbs 2:6",
      translation: "ESV",
      theme: "Wisdom",
      text: "For the LORD gives wisdom; from his mouth come knowledge and understanding;"
    },
    {
      reference: "Proverbs 8:11",
      translation: "ESV",
      theme: "Wisdom",
      text: "for wisdom is better than jewels, and all that you may desire cannot compare with her."
    },
    {
      reference: "Proverbs 3:5",
      translation: "ESV",
      theme: "Wisdom",
      text: "Trust in the LORD with all your heart, and do not lean on your own understanding."
    },
    {
      reference: "2 Peter 3:18",
      translation: "ESV",
      theme: "Growth",
      excerpt: true,
      text: "But grow in the grace and knowledge of our Lord…"
    },
    {
      reference: "Colossians 1:10",
      translation: "ESV",
      theme: "Growth",
      excerpt: true,
      text: "…bearing fruit in every good work and increasing in the knowledge of God;"
    },
    {
      reference: "Psalm 128:2",
      translation: "ESV",
      theme: "Prosperity",
      text: "You shall eat the fruit of the labor of your hands; you shall be blessed, and it shall be well with you."
    },
    {
      reference: "Ecclesiastes 7:14",
      translation: "ESV",
      theme: "Prosperity",
      text: "In the day of prosperity be joyful, and in the day of adversity consider: God has made the one as well as the other, so that man may not find out anything that will be after him."
    },
    {
      reference: "Exodus 35:31–33",
      translation: "ESV",
      theme: "Ingenuity",
      excerpt: true,
      text: "…with skill, with intelligence, with knowledge, and with all craftsmanship…"
    },
    {
      reference: "Proverbs 2:3–5",
      translation: "ESV",
      theme: "Inquisitivity",
      excerpt: true,
      text: "…if you seek it like silver and search for it as for hidden treasures…"
    },
    {
      reference: "Proverbs 18:15",
      translation: "ESV",
      theme: "Inquisitivity",
      excerpt: true,
      text: "…the ear of the wise seeks knowledge."
    },
    {
      reference: "Acts 17:11",
      translation: "ESV",
      theme: "Inquisitivity",
      excerpt: true,
      text: "…examining the Scriptures daily to see if these things were so."
    },
    {
      reference: "Proverbs 25:2",
      translation: "ESV",
      theme: "Inquisitivity",
      excerpt: true,
      text: "…the glory of kings is to search things out."
    }
  ];
  
  (() => {
    const textElement = document.getElementById("verse-text");
    const referenceElement = document.getElementById("verse-reference");
  
    if (!textElement || !referenceElement) return;
  
    const storageKey = "portfolio-last-verse";
    let lastReference = null;
  
    function displayVerse() {
      // Remember the previous verse across pages in the same tab.
      // If storage is blocked, the rotation still works.
      try {
        lastReference = sessionStorage.getItem(storageKey) || lastReference;
      } catch {
        // Keep the in-memory value instead.
      }
  
      const available = verses.filter(
        verse => verse.reference !== lastReference
      );
  
      const verse = available[
        Math.floor(Math.random() * available.length)
      ];
  
      textElement.textContent = `“${verse.text}”`;
  
      referenceElement.textContent =
        `${verse.reference} (${verse.translation}` +
        `${verse.excerpt ? ", excerpt" : ""})`;
  
      const passage = verse.reference.replaceAll("–", "-");
  
      referenceElement.href =
        "https://www.biblegateway.com/passage/?search=" +
        encodeURIComponent(passage) +
        "&version=" +
        encodeURIComponent(verse.translation);
  
      lastReference = verse.reference;
  
      try {
        sessionStorage.setItem(storageKey, lastReference);
      } catch {
        // Storage is optional; do not interrupt the page.
      }
    }
  
    displayVerse();
  
    // Also rotate when Back/Forward restores a cached page.
    window.addEventListener("pageshow", event => {
      if (event.persisted) displayVerse();
    });
  })();