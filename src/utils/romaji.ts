const KANA_MAP: Record<string, string> = {
  // Digraphs (yoon & katakana extensions)
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo',
  ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo',
  みゃ: 'mya', みゅ: 'myu', みょ: 'myo',
  りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  じゃ: 'ja',  じゅ: 'ju',  じょ: 'jo',
  ぢゃ: 'ja',  ぢゅ: 'ju',  ぢょ: 'jo',
  びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
  ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  ふぁ: 'fa',  ふぃ: 'fi',  ふぇ: 'fe',  ふぉ: 'fo',
  てぃ: 'ti',  でぃ: 'di',  どぅ: 'du',  とぅ: 'tu',
  しぇ: 'she', ちぇ: 'che', じぇ: 'je',
  うぃ: 'wi',  うぇ: 'we',  うぉ: 'wo',
  ゔぁ: 'va',  ゔぃ: 'vi',  ゔぇ: 've',  ゔぉ: 'vo',

  // Basic Hiragana
  あ: 'a',   い: 'i',   う: 'u',   え: 'e',   お: 'o',
  か: 'ka',  き: 'ki',  く: 'ku',  け: 'ke',  こ: 'ko',
  さ: 'sa',  し: 'shi', す: 'su',  せ: 'se',  そ: 'so',
  た: 'ta',  ち: 'chi', つ: 'tsu', て: 'te',  と: 'to',
  な: 'na',  に: 'ni',  ぬ: 'nu',  ね: 'ne',  の: 'no',
  は: 'ha',  ひ: 'hi',  ふ: 'fu',  へ: 'he',  ほ: 'ho',
  ま: 'ma',  み: 'mi',  む: 'mu',  め: 'me',  も: 'mo',
  や: 'ya',  ゆ: 'yu',  よ: 'yo',
  ら: 'ra',  り: 'ri',  る: 'ru',  れ: 're',  ろ: 'ro',
  わ: 'wa',  を: 'o',   ん: 'n',
  が: 'ga',  ぎ: 'gi',  ぐ: 'gu',  げ: 'ge',  ご: 'go',
  ざ: 'za',  じ: 'ji',  ず: 'zu',  ぜ: 'ze',  ぞ: 'zo',
  だ: 'da',  ぢ: 'ji',  づ: 'zu',  で: 'de',  ど: 'do',
  ば: 'ba',  び: 'bi',  ぶ: 'bu',  べ: 'be',  ぼ: 'bo',
  ぱ: 'pa',  ぴ: 'pi',  ぷ: 'pu',  ぺ: 'pe',  ぽ: 'po',
  ゔ: 'vu',
  ぁ: 'a',   ぃ: 'i',   ぅ: 'u',   ぇ: 'e',   ぉ: 'o',
  ゃ: 'ya',  ゅ: 'yu',  ょ: 'yo',
};

export function katakanaToHiragana(input: string): string {
  return input.replace(/[\u30a1-\u30f6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

export function kanaToRomaji(rawKana: string): string {
  const clean = katakanaToHiragana(rawKana)
    .replace(/[～〜・]/g, ' ')
    .replace(/[。、？！（）()]/g, '')
    .trim();

  let out = '';
  let i = 0;

  while (i < clean.length) {
    const ch = clean[i];

    if (ch === ' ') {
      out += ' ';
      i++;
      continue;
    }

    // Small tsu (gemination)
    if (ch === 'っ') {
      const nextTwo = clean.slice(i + 1, i + 3);
      const nextOne = clean[i + 1] || '';
      const nextRomaji = KANA_MAP[nextTwo] || KANA_MAP[nextOne] || '';
      if (nextRomaji) {
        if (nextRomaji.startsWith('ch')) {
          out += 't';
        } else {
          out += nextRomaji[0];
        }
      }
      i++;
      continue;
    }

    // Prolonged sound mark ー
    if (ch === 'ー') {
      const lastChar = out[out.length - 1];
      if (lastChar && /[aiueo]/.test(lastChar)) {
        out += lastChar;
      }
      i++;
      continue;
    }

    const pair = clean.slice(i, i + 2);
    if (KANA_MAP[pair]) {
      out += KANA_MAP[pair];
      i += 2;
      continue;
    }

    if (KANA_MAP[ch]) {
      out += KANA_MAP[ch];
      i++;
      continue;
    }

    out += ch.toLowerCase();
    i++;
  }

  return out.replace(/\s+/g, ' ').trim();
}

function deriveDictionaryVerbRomaji(
  baseRomaji: string,
  partOfSpeech: string
): string[] {
  const extra: string[] = [];
  if (!partOfSpeech.startsWith('Kata Kerja')) return extra;

  if (partOfSpeech.includes('Gol. II') && baseRomaji.endsWith('masu')) {
    extra.push(baseRomaji.slice(0, -4) + 'ru');
  } else if (partOfSpeech.includes('Gol. III')) {
    if (baseRomaji.endsWith('shimasu')) {
      extra.push(baseRomaji.slice(0, -7) + 'suru');
    } else if (baseRomaji.endsWith('kimasu')) {
      extra.push(baseRomaji.slice(0, -6) + 'kuru');
    }
  } else if (partOfSpeech.includes('Gol. I') && baseRomaji.endsWith('masu')) {
    const stem = baseRomaji.slice(0, -4); // ends in ...i
    if (stem.endsWith('shi')) {
      extra.push(stem.slice(0, -3) + 'su');
    } else if (stem.endsWith('chi')) {
      extra.push(stem.slice(0, -3) + 'tsu');
    } else if (stem.endsWith('ki')) {
      extra.push(stem.slice(0, -2) + 'ku');
    } else if (stem.endsWith('gi')) {
      extra.push(stem.slice(0, -2) + 'gu');
    } else if (stem.endsWith('ni')) {
      extra.push(stem.slice(0, -2) + 'nu');
    } else if (stem.endsWith('bi')) {
      extra.push(stem.slice(0, -2) + 'bu');
    } else if (stem.endsWith('mi')) {
      extra.push(stem.slice(0, -2) + 'mu');
    } else if (stem.endsWith('ri')) {
      extra.push(stem.slice(0, -2) + 'ru');
    } else if (stem.endsWith('i')) {
      extra.push(stem.slice(0, -1) + 'u');
    }
  }

  return extra;
}

export function buildRomajiSearchTerms(
  kana: string,
  partOfSpeech: string
): string[] {
  const base = kanaToRomaji(kana);
  const compact = base.replace(/\s+/g, '');
  const terms = new Set<string>([base, compact]);

  // Add long vowel & alternative Hepburn/Kunrei forms
  for (const t of [base, compact]) {
    terms.add(t.replace(/ou/g, 'o').replace(/oo/g, 'o').replace(/uu/g, 'u'));
    terms.add(
      t
        .replace(/shi/g, 'si')
        .replace(/chi/g, 'ti')
        .replace(/tsu/g, 'tu')
        .replace(/fu/g, 'hu')
    );
    terms.add(t.replace(/aa/g, 'a').replace(/ii/g, 'i').replace(/ee/g, 'e'));
  }

  // Add dictionary form romaji for verbs (e.g. tabemasu -> taberu)
  for (const v of deriveDictionaryVerbRomaji(compact, partOfSpeech)) {
    terms.add(v);
    terms.add(v.replace(/ou/g, 'o').replace(/oo/g, 'o').replace(/uu/g, 'u'));
  }

  return Array.from(terms).filter(Boolean);
}
