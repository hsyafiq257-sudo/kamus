import React from 'react';
import { DictionaryParticleNote } from '@/src/types/learning';

/**
 * Renders text where **partikel** is styled boldly with a soft highlight & underline
 * so learners immediately spot every particle in dictionary examples.
 */
export function renderHighlightedParticles(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      const inner = part.slice(2, -2);
      return (
        <span
          key={idx}
          className="inline-block font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 border-b-2 border-blue-400 dark:border-blue-500 px-1 mx-0.5 rounded-xs"
        >
          {inner}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const STANDALONE_NO_PARTICLE_WORDS = new Set([
  'この',
  'その',
  'あの',
  'どの',
  'とても',
  'ちょっと',
  'もっと',
  'いつも',
  'ぜんぶ',
  'じぶん',
  'なに',
  'くに',
  'おくに',
  'はは',
  'ちち',
  'あね',
  'あに',
  'いえ',
  'うち',
  'ひと',
  'そと',
  'もの',
  'おと',
  'うた',
  'ゆめ',
  'かぜ',
  'あめ',
  'おゆ',
  'みず',
  'おかね',
  'きもち',
  'からだ',
  'あたま',
  'しごと',
  'ことば',
  'おとな',
  'こども',
  'あなた',
  'わたし',
  'ぼく',
  'きみ',
  'かれ',
  'かのじょ',
  'みんな',
  'おげんきで',
  'しつれいですが',
  'おなまえは',
  'おいくつ',
  'どちら',
  'こちら',
  'そちら',
  'あちら',
  'どこ',
  'ここ',
  'そこ',
  'あそこ',
  'だれ',
  'いくら',
  'きのう',
  'きょう',
  'あした',
  'あさって',
  'おととい',
  'おふろ',
  'おてあらい',
  'おみやげ',
  'ともだち',
  'かぞく',
  'ごかぞく',
  'がいこく',
  'しゅうまつ',
  'まいにち',
  'まいあさ',
  'まいばん',
  'こんしゅう',
  'らいしゅう',
  'せんしゅう',
  'きょねん',
  'ことし',
  'らいねん',
  'にじ',
  'さんじ',
  'よじ',
  'ごじ',
  'ろくじ',
  'しちじ',
  'はちじ',
  'くじ',
  'じゅうじ',
  'じゅういちじ',
  'じゅうにじ',
  'なんじ',
  'はい',
  'いいえ',
  'そうですね',
  'なるほど',
  'でも',
  'それから',
  'ですから',
  'そして',
]);

const SINGLE_SUFFIX_PARTICLES = ['は', 'が', 'を', 'に', 'で', 'へ', 'と', 'も', 'の', 'や'];
const MULTI_SUFFIX_PARTICLES = ['では', 'から', 'まで', 'より', 'だけ'];

/**
 * Safely wraps Japanese particles in **...** for sentences without existing markers.
 */
export function annotateJapaneseParticles(
  sentence: string,
  baseWordKana = ''
): string {
  if (sentence.includes('**')) return sentence;

  const normalizedWord = baseWordKana.replace(/[～〜\s]/g, '');
  const tokens = sentence.split(/(\s+)/);

  const annotated = tokens.map((token) => {
    if (!token || /^\s+$/.test(token)) return token;

    const punctMatch = token.match(/^(.+?)([。、？！「」]+)?$/);
    const body = punctMatch ? punctMatch[1] : token;
    const punct = punctMatch && punctMatch[2] ? punctMatch[2] : '';

    if (!body) return token;

    // Sentence-final question/emphasis endings
    if (/(ですか|ますか|ましたか|ませんか|でしょうか|ましょうか)$/.test(body)) {
      return `${body.slice(0, -1)}**か**${punct}`;
    }
    if (/(ですね|ますね|ましたね|ませんね)$/.test(body)) {
      return `${body.slice(0, -1)}**ね**${punct}`;
    }
    if (/(ですよ|ますよ|ましたよ|ませんよ)$/.test(body)) {
      return `${body.slice(0, -1)}**よ**${punct}`;
    }

    // Do not strip trailing characters from predicates or standalone words
    if (
      STANDALONE_NO_PARTICLE_WORDS.has(body) ||
      body === normalizedWord ||
      body === `お${normalizedWord}` ||
      body === `ご${normalizedWord}` ||
      /(です|ます|ました|ません|でした|ない|たい|て|だ|い)$/.test(body)
    ) {
      // Special check: reason から after predicate (e.g. あついですから、 / ありませんから、)
      if (/(です|ます|ました|ません|い)から$/.test(body)) {
        return `${body.slice(0, -2)}**から**${punct}`;
      }
      // Conditional/quotative と after verb/adjective/だ (e.g. おすと, はれると, おおいと, ひとりだと)
      if (/^.{2,}(うと|くと|ぐと|すと|つと|ぬと|ぶと|むと|ると|いと|だと)$/.test(body)) {
        return `${body.slice(0, -1)}**と**${punct}`;
      }
      return token;
    }

    // Check multi-character particles at chunk end
    for (const mp of MULTI_SUFFIX_PARTICLES) {
      if (
        body.endsWith(mp) &&
        body.length > mp.length &&
        !body.endsWith(`の${mp}`)
      ) {
        // Distinguish くるまで (くるま + で) vs うちまで (うち + まで)
        if (mp === 'まで' && body === 'くるまで') {
          return `くるま**で**${punct}`;
        }
        return `${body.slice(0, -mp.length)}**${mp}**${punct}`;
      }
    }

    // Check single-character particles at chunk end
    for (const sp of SINGLE_SUFFIX_PARTICLES) {
      if (body.endsWith(sp) && body.length > 1) {
        // Avoid splitting nouns ending in に/と/の/は/も when preceded by known root
        if (
          (body === 'くに' || body === 'なに' || body === 'はは' || body === 'ひと') &&
          !punct
        ) {
          return token;
        }
        return `${body.slice(0, -1)}**${sp}**${punct}`;
      }
    }

    return token;
  });

  return annotated.join('');
}

/**
 * Explains the exact grammatical role of every **particle** in an annotated sentence.
 */
export function getParticleExplanations(
  annotatedSentence: string
): DictionaryParticleNote[] {
  const matches = [...annotatedSentence.matchAll(/\*\*([^*]+)\*\*/g)].map(
    (m) => m[1]
  );
  const uniqueParticles = Array.from(new Set(matches));
  const plain = annotatedSentence.replace(/\*\*/g, '');

  const describeParticle = (p: string): string => {
    switch (p) {
      case 'は':
        return 'Penanda topik utama kalimat (mengenai / adalah).';
      case 'が':
        if (/(すき|きらい|じょうず|へた|できます|わかります|ほしい|たい)/.test(plain)) {
          return 'Penanda objek kemampuan, kesukaan, atau keinginan.';
        }
        if (/(あります|います)/.test(plain)) {
          return 'Penanda subjek benda atau makhluk yang ada.';
        }
        return 'Penanda subjek kalimat atau penekanan informasi baru.';
      case 'を':
        return 'Penanda objek langsung yang dikenai tindakan kata kerja.';
      case 'に':
        if (/(じ|ふん|ぷん|ようび|あさ|ひる|ばん|よる|はる|なつ|あき|ふゆ|つき|がつ|にち|なんじ)/.test(plain) && !/(いきます|きます|かえります|あります|います)/.test(plain)) {
          return 'Penanda waktu spesifik terjadinya suatu aktivitas (pada).';
        }
        if (/(あります|います|すんでいます)/.test(plain)) {
          return 'Penanda lokasi keberadaan benda atau tempat tinggal (di).';
        }
        if (/(いきます|きます|かえります|のります|はいります|つきます|でかけます)/.test(plain)) {
          return 'Penanda arah atau titik tujuan pergerakan (ke).';
        }
        if (/(あいます|あげます|もらいます|かします|かります|おしえます|ならいます|かけます|みせます|いいます|はなします|わたします)/.test(plain)) {
          return 'Penanda penerima tindakan atau lawan interaksi (kepada / dengan).';
        }
        return 'Penanda arah tujuan, lokasi keberadaan, atau waktu spesifik.';
      case 'へ':
        return 'Penanda arah pergerakan menuju suatu tempat (ke).';
      case 'で':
        if (/(でんしゃ|バス|タクシー|ひこうき|ふね|じてんしゃ|ちかてつ|しんかんせん|くるま|あるいて|にほんご|えいご|えんぴつ|ボールペン|はし|スプーン|フォーク|ナイフ|はさみ|パソコン|ケータイ|でんわ|メール|げんきん|カード|て|カタカナ|ひらがな)/.test(plain)) {
          return 'Penanda alat, sarana transportasi, atau bahasa yang dipakai (dengan / naik).';
        }
        return 'Penanda tempat berlangsungnya suatu aktivitas atau kejadian (di).';
      case 'の':
        return 'Penanda kepemilikan, asal, atau penghubung antar kata benda.';
      case 'と':
        if (/(おもいます|いいます|ききます|よみます)/.test(plain) && /と\s*(おも|い|いい)/.test(plain)) {
          return 'Penanda isi pendapat atau kutipan kalimat (bahwa).';
        }
        if (/^(?=.*と).*(ます|です)/.test(plain) && /(ともだち|かぞく|かれ|かのじょ|せんせい|あなた|いぬ|ねこ|ひと)/.test(plain)) {
          return 'Penanda pelaku bersama (bersama ...) atau kata hubung "dan".';
        }
        return 'Penanda kata hubung "dan", pelaku bersama, atau kondisi sebab-akibat.';
      case 'も':
        return 'Penanda persamaan atau penambahan makna ("juga").';
      case 'から':
        if (/(ますから|ですから|ませんから|いから)/.test(plain)) {
          return 'Penanda alasan atau sebab ("karena").';
        }
        return 'Penanda titik asal tempat atau waktu dimulainya sesuatu ("dari").';
      case 'まで':
        return 'Penanda batas akhir waktu atau jarak tempat ("sampai").';
      case 'や':
        return 'Penanda daftar contoh benda yang tidak disebutkan seluruhnya ("seperti ... dan ...").';
      case 'か':
        return 'Penanda kalimat tanya di akhir kalimat ("apakah").';
      case 'ね':
        return 'Partikel penegas di akhir kalimat untuk meminta persetujuan ("ya / kan").';
      case 'よ':
        return 'Partikel penegas di akhir kalimat untuk memberi tahu informasi baru ("lho").';
      case 'より':
        return 'Penanda pembanding antara dua hal ("daripada").';
      case 'だけ':
        return 'Penanda pembatasan jumlah atau cakupan ("hanya / saja").';
      case 'では':
        return 'Gabungan partikel penanda tempat/alat beserta topik (di ... / kalau dengan ...).';
      default:
        return 'Partikel penghubung tata bahasa dalam kalimat.';
    }
  };

  return uniqueParticles.map((particle) => ({
    particle,
    role: describeParticle(particle),
  }));
}
