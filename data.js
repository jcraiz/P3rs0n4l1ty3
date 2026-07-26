/* ============================================================
   PERSONALITY FIELD GUIDE — VOLUME III (Advanced)
   Full 52-word list, sourced from the uploaded worksheet
   "You're Not My Type" (bogglesworldesl.com).

   Each specimen now carries:
   - polarity: "positive" | "negative" | "neutral" (used in the
     new "Positive or Negative?" sorting activity — many traits
     genuinely depend on context, which is the teaching point)
   - phrase: an interview-register sentence (max 8 words) the
     learner says aloud — the kind of thing you'd say describing
     yourself or a family member in a job interview
   - example: the same idea as a fill-in-the-blank sentence
   ============================================================ */

const SPECIMENS = [
  { id: "shy", word: "Shy", ipa: "/ʃaɪ/", definition: "Nervous or embarrassed about meeting and speaking to people.", polarity: "neutral", phrase: "I'm quite shy around new people.", example: "I'm quite {blank} around new people.", tip: "One syllable — rhymes with 'my' and 'sky'." },
  { id: "outgoing", word: "Outgoing", ipa: "/ˈaʊt.ɡoʊ.ɪŋ/", definition: "Friendly, sociable, and comfortable meeting new people.", polarity: "positive", phrase: "My sister is very outgoing.", example: "My sister is very {blank}.", tip: "Stress the first syllable: OUT-go-ing." },
  { id: "easygoing", word: "Easygoing", ipa: "/ˌiː.ziˈɡoʊ.ɪŋ/", definition: "Relaxed and not easily worried, annoyed, or upset.", polarity: "positive", phrase: "I'm pretty easygoing about most things.", example: "I'm pretty {blank} about most things.", tip: "Say it as one smooth word: EA-sy-GO-ing." },
  { id: "obnoxious", word: "Obnoxious", ipa: "/əbˈnɒk.ʃəs/", definition: "Very unpleasant or annoying to be around.", polarity: "negative", phrase: "My coworker can be quite obnoxious.", example: "My coworker can be quite {blank}.", tip: "Stress the second syllable: ob-NOX-ious." },
  { id: "trustworthy", word: "Trustworthy", ipa: "/ˈtrʌst.wɜːr.ði/", definition: "Able to be trusted; reliable and honest.", polarity: "positive", phrase: "I consider myself very trustworthy.", example: "I consider myself very {blank}.", tip: "Stress the first syllable: TRUST-wor-thy." },
  { id: "punctual", word: "Punctual", ipa: "/ˈpʌŋk.tʃu.əl/", definition: "Always on time; never late.", polarity: "positive", phrase: "I'm always punctual for work.", example: "I'm always {blank} for work.", tip: "Stress the first syllable: PUNC-tu-al." },
  { id: "funny", word: "Funny", ipa: "/ˈfʌn.i/", definition: "Able to make people laugh; amusing.", polarity: "positive", phrase: "My father is incredibly funny.", example: "My father is incredibly {blank}.", tip: "Short vowel sound: FUN-nee." },
  { id: "messy", word: "Messy", ipa: "/ˈmes.i/", definition: "Untidy; not organized or clean.", polarity: "negative", phrase: "My brother's room is always messy.", example: "My brother's room is always {blank}.", tip: "Short 'e' sound: MESS-ee." },
  { id: "picky", word: "Picky", ipa: "/ˈpɪk.i/", definition: "Very careful about what you choose; hard to satisfy.", polarity: "negative", phrase: "I'm a bit picky about food.", example: "I'm a bit {blank} about food.", tip: "Short, sharp /ɪ/ sound: PICK-ee, not PEEK-ee." },
  { id: "whiney", word: "Whiney", ipa: "/ˈwaɪ.ni/", definition: "Complaining in an annoying, childish way.", polarity: "negative", phrase: "My little cousin can be whiney.", example: "My little cousin can be {blank}.", tip: "Rhymes with 'shiny': WHY-nee." },
  { id: "irritable", word: "Irritable", ipa: "/ˈɪr.ɪ.tə.bəl/", definition: "Easily annoyed or made angry.", polarity: "negative", phrase: "I get irritable when I'm tired.", example: "I get {blank} when I'm tired.", tip: "Stress the first syllable: IR-ri-ta-ble." },
  { id: "neat", word: "Neat", ipa: "/niːt/", definition: "Tidy and well organized.", polarity: "positive", phrase: "My desk is always very neat.", example: "My desk is always very {blank}.", tip: "One syllable, long 'ee' sound." },
  { id: "talkative", word: "Talkative", ipa: "/ˈtɔː.kə.tɪv/", definition: "Liking to talk a lot.", polarity: "neutral", phrase: "I'm naturally quite talkative.", example: "I'm naturally quite {blank}.", tip: "Three syllables: TALK-a-tiv." },
  { id: "well-read", word: "Well-read", ipa: "/ˌwelˈred/", definition: "Having read a lot of books; knowledgeable through reading.", polarity: "positive", phrase: "My grandmother is remarkably well-read.", example: "My grandmother is remarkably {blank}.", tip: "Pronounced like 'red', not 'reed': well-RED." },
  { id: "well-traveled", word: "Well-traveled", ipa: "/ˌwelˈtræv.əld/", definition: "Having visited many different places or countries.", polarity: "positive", phrase: "My uncle is extremely well-traveled.", example: "My uncle is extremely {blank}.", tip: "Stress the last part: well-TRAV-eled." },
  { id: "stubborn", word: "Stubborn", ipa: "/ˈstʌb.ərn/", definition: "Unwilling to change your mind or give up.", polarity: "negative", phrase: "My father can be very stubborn.", example: "My father can be very {blank}.", tip: "Stress the first syllable: STUB-born." },
  { id: "irrational", word: "Irrational", ipa: "/ɪˈræʃ.ən.əl/", definition: "Not based on clear thinking or reason.", polarity: "negative", phrase: "I get irrational when I'm stressed.", example: "I get {blank} when I'm stressed.", tip: "Stress the second syllable: ir-RA-tion-al." },
  { id: "rational", word: "Rational", ipa: "/ˈræʃ.ən.əl/", definition: "Based on clear thinking and reason; sensible and logical.", polarity: "positive", phrase: "I try to stay rational always.", example: "I try to stay {blank} always.", tip: "Stress the first syllable: RA-tion-al." },
  { id: "emotional", word: "Emotional", ipa: "/ɪˈmoʊ.ʃən.əl/", definition: "Showing or easily influenced by strong feelings.", polarity: "neutral", phrase: "I get emotional at weddings.", example: "I get {blank} at weddings.", tip: "Stress the second syllable: e-MO-tion-al." },
  { id: "obsessive", word: "Obsessive", ipa: "/əbˈses.ɪv/", definition: "Unable to stop thinking about something.", polarity: "negative", phrase: "I'm a bit obsessive about details.", example: "I'm a bit {blank} about details.", tip: "Stress the second syllable: ob-SESS-ive." },
  { id: "aggressive", word: "Aggressive", ipa: "/əˈɡres.ɪv/", definition: "Behaving in an angry or threatening way, ready to attack or argue.", polarity: "negative", phrase: "My boss can be very aggressive.", example: "My boss can be very {blank}.", tip: "Stress the middle syllable: a-GRESS-ive." },
  { id: "bossy", word: "Bossy", ipa: "/ˈbɒs.i/", definition: "Always telling other people what to do; too controlling.", polarity: "negative", phrase: "My sister is a bit bossy.", example: "My sister is a bit {blank}.", tip: "Two syllables: BOSS-ee." },
  { id: "thoughtful", word: "Thoughtful", ipa: "/ˈθɔːt.fəl/", definition: "Considerate; showing care for other people's feelings.", polarity: "positive", phrase: "My mother is always thoughtful.", example: "My mother is always {blank}.", tip: "Stress the first syllable: THOUGHT-ful." },
  { id: "affectionate", word: "Affectionate", ipa: "/əˈfek.ʃən.ət/", definition: "Showing warmth and love openly.", polarity: "positive", phrase: "My grandfather is very affectionate.", example: "My grandfather is very {blank}.", tip: "Stress the second syllable: af-FEC-tion-ate." },
  { id: "shallow", word: "Shallow", ipa: "/ˈʃæl.oʊ/", definition: "Not interested in serious or important ideas; superficial.", polarity: "negative", phrase: "Some people think I'm shallow.", example: "Some people think I'm {blank}.", tip: "Two syllables: SHAL-oh." },
  { id: "romantic", word: "Romantic", ipa: "/roʊˈmæn.tɪk/", definition: "Showing strong feelings of love, or connected to romance.", polarity: "positive", phrase: "My husband is incredibly romantic.", example: "My husband is incredibly {blank}.", tip: "Stress the second syllable: ro-MAN-tic." },
  { id: "honest", word: "Honest", ipa: "/ˈɒn.ɪst/", definition: "Always telling the truth.", polarity: "positive", phrase: "I try to always be honest.", example: "I try to always be {blank}.", tip: "Silent H: ON-est." },
  { id: "hard-working", word: "Hard-working", ipa: "/ˌhɑːrdˈwɜːr.kɪŋ/", definition: "Putting a lot of effort into work or tasks.", polarity: "positive", phrase: "My parents are extremely hard-working.", example: "My parents are extremely {blank}.", tip: "Two words, equal stress: HARD-WORK-ing." },
  { id: "perverted", word: "Perverted", ipa: "/pərˈvɜːr.tɪd/", definition: "Having unusual thoughts or behaviour that most people consider unacceptable, especially in a sexual way.", polarity: "negative", phrase: "The character is portrayed as perverted.", example: "The character is portrayed as {blank}.", tip: "Stress the second syllable: per-VERT-ed." },
  { id: "addictive", word: "Addictive", ipa: "/əˈdɪk.tɪv/", definition: "Describing someone who becomes dependent on habits or substances easily.", polarity: "negative", phrase: "He says he has an addictive personality.", example: "He says he has an {blank} personality.", tip: "Stress the second syllable: a-DIC-tive." },
  { id: "cold-hearted", word: "Cold-hearted", ipa: "/ˌkoʊldˈhɑːr.tɪd/", definition: "Lacking sympathy or warmth toward other people.", polarity: "negative", phrase: "My ex-boss was quite cold-hearted.", example: "My ex-boss was quite {blank}.", tip: "Two words linked: COLD-HEART-ed." },
  { id: "loose-lipped", word: "Loose-lipped", ipa: "/ˌluːsˈlɪpt/", definition: "Unable to keep a secret; talks too freely.", polarity: "negative", phrase: "I'd never call myself loose-lipped.", example: "I'd never call myself {blank}.", tip: "Long 'oo' as in 'moose': LOOSE-lipped." },
  { id: "capable", word: "Capable", ipa: "/ˈkeɪ.pə.bəl/", definition: "Able to do things effectively; competent and skilled.", polarity: "positive", phrase: "I'm a very capable leader.", example: "I'm a very {blank} leader.", tip: "Stress the first syllable: CA-pa-ble." },
  { id: "caring", word: "Caring", ipa: "/ˈker.ɪŋ/", definition: "Feeling and showing concern for other people.", polarity: "positive", phrase: "My mother is incredibly caring.", example: "My mother is incredibly {blank}.", tip: "Two syllables: CARE-ing." },
  { id: "fascinating", word: "Fascinating", ipa: "/ˈfæs.ɪ.neɪ.tɪŋ/", definition: "Extremely interesting; capturing your full attention.", polarity: "positive", phrase: "My grandmother has a fascinating history.", example: "My grandmother has a {blank} history.", tip: "Stress the first syllable: FAS-cin-a-ting." },
  { id: "well-spoken", word: "Well-spoken", ipa: "/ˌwelˈspoʊ.kən/", definition: "Able to express yourself clearly and politely.", polarity: "positive", phrase: "My colleague is remarkably well-spoken.", example: "My colleague is remarkably {blank}.", tip: "Stress the second word: well-SPO-ken." },
  { id: "high-strung", word: "High-strung", ipa: "/ˌhaɪˈstrʌŋ/", definition: "Very nervous and easily upset or excited.", polarity: "negative", phrase: "I can be a bit high-strung.", example: "I can be a bit {blank}.", tip: "Two words linked with equal stress: HIGH-STRUNG." },
  { id: "moody", word: "Moody", ipa: "/ˈmuː.di/", definition: "Changing emotions often, and sometimes unfriendly or bad-tempered.", polarity: "negative", phrase: "My teenage son is quite moody.", example: "My teenage son is quite {blank}.", tip: "Long 'oo' sound: MOO-dee." },
  { id: "depressed", word: "Depressed", ipa: "/dɪˈprest/", definition: "Feeling very sad and without hope.", polarity: "negative", phrase: "She felt depressed after the news.", example: "She felt {blank} after the news.", tip: "Stress the second syllable: de-PRESSED." },
  { id: "mischievous", word: "Mischievous", ipa: "/ˈmɪs.tʃɪ.vəs/", definition: "Playfully naughty; enjoying harmless tricks or jokes.", polarity: "neutral", phrase: "My nephew is wonderfully mischievous.", example: "My nephew is wonderfully {blank}.", tip: "Three syllables, stress first: MIS-chiev-ous (not four)." },
  { id: "phony", word: "Phony", ipa: "/ˈfoʊ.ni/", definition: "Not real or sincere; fake, pretending to be something you are not.", polarity: "negative", phrase: "His smile seemed a bit phony.", example: "His smile seemed a bit {blank}.", tip: "Rhymes with 'pony': FOH-nee." },
  { id: "conceited", word: "Conceited", ipa: "/kənˈsiː.tɪd/", definition: "Having too much pride in your own abilities or appearance.", polarity: "negative", phrase: "Success made him a bit conceited.", example: "Success made him a bit {blank}.", tip: "Stress the second syllable: con-CEIT-ed." },
  { id: "humble", word: "Humble", ipa: "/ˈhʌm.bəl/", definition: "Not proud; modest about your own abilities.", polarity: "positive", phrase: "My coach stayed humble after winning.", example: "My coach stayed {blank} after winning.", tip: "The H can be soft: (H)UM-ble." },
  { id: "sadistic", word: "Sadistic", ipa: "/səˈdɪs.tɪk/", definition: "Taking pleasure in causing pain or suffering to others.", polarity: "negative", phrase: "The villain seemed genuinely sadistic.", example: "The villain seemed genuinely {blank}.", tip: "Stress the second syllable: sa-DIS-tic." },
  { id: "down-to-earth", word: "Down-to-earth", ipa: "/ˌdaʊn.tə ˈɜːrθ/", definition: "Practical and sensible; not pretentious, easy to relate to.", polarity: "positive", phrase: "My aunt is refreshingly down-to-earth.", example: "My aunt is refreshingly {blank}.", tip: "Stress the last word: down-to-EARTH." },
  { id: "cruel", word: "Cruel", ipa: "/ˈkruː.əl/", definition: "Willing to cause pain or suffering to others; not kind.", polarity: "negative", phrase: "It felt cruel to laugh at him.", example: "It felt {blank} to laugh at him.", tip: "Two syllables: CRU-el, not one like 'cool'." },
  { id: "generous", word: "Generous", ipa: "/ˈdʒen.ər.əs/", definition: "Willing to give freely; not selfish.", polarity: "positive", phrase: "My grandfather is incredibly generous.", example: "My grandfather is incredibly {blank}.", tip: "Stress the first syllable: GEN-er-ous." },
  { id: "clever", word: "Clever", ipa: "/ˈklev.ər/", definition: "Quick to learn, understand, and solve problems.", polarity: "positive", phrase: "My niece is remarkably clever.", example: "My niece is remarkably {blank}.", tip: "Stress the first syllable: CLEV-er." },
  { id: "kind", word: "Kind", ipa: "/kaɪnd/", definition: "Caring, generous, and gentle towards other people.", polarity: "positive", phrase: "I try to always be kind.", example: "I try to always be {blank}.", tip: "One syllable, long /aɪ/ sound: rhymes with 'mind'." },
  { id: "malicious", word: "Malicious", ipa: "/məˈlɪʃ.əs/", definition: "Intending to cause harm; deliberately hurtful.", polarity: "negative", phrase: "The comment felt truly malicious.", example: "The comment felt truly {blank}.", tip: "Stress the second syllable: ma-LI-cious." },
  { id: "strict", word: "Strict", ipa: "/strɪkt/", definition: "Enforcing rules firmly; not lenient.", polarity: "neutral", phrase: "My father was always quite strict.", example: "My father was always quite {blank}.", tip: "One syllable with a consonant cluster: STRICT." },
  { id: "conservative", word: "Conservative", ipa: "/kənˈsɜːr.və.tɪv/", definition: "Cautious about change; holding traditional views.", polarity: "neutral", phrase: "My grandparents are fairly conservative.", example: "My grandparents are fairly {blank}.", tip: "Stress the second syllable: con-SER-va-tive." }
];

/* ------------------------------------------------------------
   COMBO PHRASES — bonus sentences that each use TWO or more
   vocabulary words at once, in interview register, max 8 words.
   Used as an extra, harder mode in the Sentence Booth.
   ------------------------------------------------------------ */

const COMBOS = [
  { id: "combo-01", phrase: "My brother is caring but quite stubborn.", words: ["caring", "stubborn"] },
  { id: "combo-02", phrase: "I'm outgoing, but sometimes a bit bossy.", words: ["outgoing", "bossy"] },
  { id: "combo-03", phrase: "She's honest, kind, and hard-working.", words: ["honest", "kind", "hard-working"] },
  { id: "combo-04", phrase: "My sister is talkative and very affectionate.", words: ["talkative", "affectionate"] },
  { id: "combo-05", phrase: "He seems capable but a bit conceited.", words: ["capable", "conceited"] },
  { id: "combo-06", phrase: "My mother is strict but very caring.", words: ["strict", "caring"] },
  { id: "combo-07", phrase: "I can be moody and high-strung.", words: ["moody", "high-strung"] },
  { id: "combo-08", phrase: "My father is down-to-earth and honest.", words: ["down-to-earth", "honest"] },
  { id: "combo-09", phrase: "She's picky but genuinely well-read.", words: ["picky", "well-read"] },
  { id: "combo-10", phrase: "My aunt is generous and outgoing.", words: ["generous", "outgoing"] },
  { id: "combo-11", phrase: "He's punctual, rational, and well-spoken.", words: ["punctual", "rational", "well-spoken"] },
  { id: "combo-12", phrase: "My grandmother is humble and fascinating.", words: ["humble", "fascinating"] },
  { id: "combo-13", phrase: "I'm shy but pretty easygoing.", words: ["shy", "easygoing"] },
  { id: "combo-14", phrase: "My uncle is funny but obnoxious sometimes.", words: ["funny", "obnoxious"] },
  { id: "combo-15", phrase: "She's romantic and surprisingly thoughtful.", words: ["romantic", "thoughtful"] },
  { id: "combo-16", phrase: "My cousin is whiney and irritable.", words: ["whiney", "irritable"] },
  { id: "combo-17", phrase: "He's trustworthy, punctual, and hard-working.", words: ["trustworthy", "punctual", "hard-working"] },
  { id: "combo-18", phrase: "My neighbor seems cold-hearted and cruel.", words: ["cold-hearted", "cruel"] }
];
