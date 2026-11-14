const IGNORED_WORDS = [
  "the", "and", "with", "near", "from", "this", "that", "was", "for", "has",
  "have", "lost", "found", "item", "colour", "color", "some", "very",
];

// "Black Leather Wallets!" -> ["black", "leather", "wallet"]
function getKeywords(text) {
  const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(" ");
  const keywords = [];

  for (const word of words) {
    if (word.length < 3 || IGNORED_WORDS.includes(word)) continue;

    const singular = word.length > 3 && word.endsWith("s") ? word.slice(0, -1) : word;
    if (!keywords.includes(singular)) keywords.push(singular);
  }

  return keywords;
}

function getCommonWords(firstList, secondList) {
  return firstList.filter((word) => secondList.includes(word));
}

// Compares one report with open reports of the opposite type (lost <-> found).
// Every report gets a score; only reports with a score of 3 or more are suggested.
export function findMatches(report, allReports) {
  const oppositeType = report.type === "lost" ? "found" : "lost";
  const nameWords = getKeywords(report.name);
  const allWords = getKeywords(`${report.name} ${report.description} ${report.location}`);

  const candidates = allReports.filter(
    (other) => other.type === oppositeType && other.status === "open",
  );

  const scored = candidates.map((other) => {
    const otherNameWords = getKeywords(other.name);
    const otherAllWords = getKeywords(`${other.name} ${other.description} ${other.location}`);

    const commonNameWords = getCommonWords(nameWords, otherNameWords);
    const commonKeywords = getCommonWords(allWords, otherAllWords).filter(
      (word) => !commonNameWords.includes(word),
    );

    let score = 0;
    const reasons = [];

    if (commonNameWords.length > 0) {
      score += 3;
      reasons.push(`Similar name: ${commonNameWords.join(", ")}`);
    }
    if (other.category === report.category) {
      score += 2;
      reasons.push("Same category");
    }
    if (commonKeywords.length > 0) {
      score += commonKeywords.length;
      reasons.push(`Shared keywords: ${commonKeywords.join(", ")}`);
    }

    return { report: other, score, reasons };
  });

  return scored
    .filter((match) => match.score >= 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}
