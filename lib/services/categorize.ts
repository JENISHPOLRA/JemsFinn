// Guess a category from the merchant name. Edit these words to suit your spending
// and match the left side to the category names you use.
const RULES: Record<string, string[]> = {
  food: ["swiggy", "zomato", "restaurant", "cafe", "dominos", "mcdonald", "kfc", "bakery"],
  grocer: ["blinkit", "zepto", "bigbasket", "instamart", "dmart", "kirana", "supermarket"],
  travel: ["irctc", "redbus", "indigo", "makemytrip", "goibibo"],
  transport: ["uber", "ola", "rapido", "metro", "petrol", "fuel"],
  shopping: ["amazon", "flipkart", "myntra", "ajio", "meesho", "nykaa"],
  bill: ["airtel", "jio", "bescom", "electricity", "broadband", "recharge"],
  entertainment: ["netflix", "spotify", "hotstar", "bookmyshow", "pvr", "inox"],
  health: ["pharmacy", "pharmeasy", "apollo", "medical", "hospital", "clinic"],
  education: ["school", "college", "university", "udemy", "coursera", "tuition"],
};

export function categoryFromKeywords(
  merchant: string,
  categories: { id: string; name: string }[]
): string | null {
  const text = merchant.toLowerCase();
  for (const [key, words] of Object.entries(RULES)) {
    // whole words only at the start, so "ola" does not match "Cola"
    if (!words.some((word) => new RegExp(`\\b${word}`).test(text))) continue;
    const match = categories.find((c) => c.name.toLowerCase().includes(key));
    if (match) return match.id;
  }
  return null;
}
