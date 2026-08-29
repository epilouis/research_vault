<?php
/**
 * ResearchVault typo-tolerant search helpers.
 *
 * The correction dictionary is built from the repository itself so ResearchVault
 * prefers words that actually occur in stored/indexed research instead of relying
 * on a generic spell-check dictionary.
 */

if (!function_exists('rv_search_lower')) {
    function rv_search_lower(string $value): string
    {
        return function_exists('mb_strtolower') ? mb_strtolower($value, 'UTF-8') : strtolower($value);
    }
}

if (!function_exists('rv_search_strlen')) {
    function rv_search_strlen(string $value): int
    {
        return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
    }
}

if (!function_exists('rv_search_table_exists')) {
    function rv_search_table_exists(mysqli $conn, string $table): bool
    {
        $safe = $conn->real_escape_string($table);
        $res = $conn->query("SHOW TABLES LIKE '{$safe}'");
        return $res && $res->num_rows > 0;
    }
}

if (!function_exists('rv_search_stop_words')) {
    function rv_search_stop_words(): array
    {
        static $stop = null;
        if ($stop !== null) return $stop;

        $words = [
            'the','and','for','that','this','with','from','into','about','what','when','where','which','who','why','how',
            'are','was','were','been','being','have','has','had','does','did','can','could','would','should','will','may',
            'might','must','than','then','them','they','their','there','here','your','you','our','ours','his','her','its',
            'not','but','or','if','as','at','by','in','on','of','to','a','an','is','be','do','we','i','it',
            'all','any','each','every','both','either','neither','some','many','much','more','most','less','least','few',
            'several','other','another','same','own','such','only','also','very','too','quite','rather','just',
            'research','study','studies','paper','papers','student','students'
        ];
        $stop = array_fill_keys($words, true);
        return $stop;
    }
}

if (!function_exists('rv_search_word_variants')) {
    /**
     * Return conservative base-form variants for repository vocabulary words.
     * This is intentionally small and predictable; it is not a full English stemmer.
     * It mainly lets fuzzy search match a user's singular wording when the indexed
     * research only contains a common plural form, e.g. families -> family.
     */
    function rv_search_word_variants(string $word): array
    {
        $word = strtolower(trim($word));
        if ($word === '' || !preg_match('/^[a-z]+$/', $word)) return [];

        $variants = [$word => true];
        $len = strlen($word);

        // families -> family, companies -> company, technologies -> technology
        if ($len > 5 && str_ends_with($word, 'ies')) {
            $variants[substr($word, 0, -3) . 'y'] = true;
        }

        // businesses -> business, classes -> class, processes -> process
        if ($len > 5 && str_ends_with($word, 'es')) {
            $withoutEs = substr($word, 0, -2);
            if (preg_match('/(ss|ch|sh|x|z)$/', $withoutEs)) {
                $variants[$withoutEs] = true;
            }
        }

        // books -> book, methods -> method, vendors -> vendor
        // Avoid words whose singular commonly already ends in s/ss/us/is.
        if ($len > 4 && str_ends_with($word, 's')
            && !str_ends_with($word, 'ies')
            && !str_ends_with($word, 'es')
            && !str_ends_with($word, 'ss')
            && !str_ends_with($word, 'us')
            && !str_ends_with($word, 'is')) {
            $variants[substr($word, 0, -1)] = true;
        }

        return array_keys($variants);
    }
}

if (!function_exists('rv_search_add_text_to_vocabulary')) {
    function rv_search_add_text_to_vocabulary(array &$vocabulary, string $text, int $maxUnique = 20000): void
    {
        if ($text === '' || count($vocabulary) >= $maxUnique) return;
        if (!preg_match_all('/[A-Za-z]{4,}/', $text, $matches)) return;

        $stop = rv_search_stop_words();
        foreach ($matches[0] as $raw) {
            $word = strtolower($raw);
            if (isset($stop[$word])) continue;

            foreach (rv_search_word_variants($word) as $variant) {
                if (isset($stop[$variant])) continue;
                // The exact observed form gets full weight. Derived base forms get
                // slightly less weight, but are still valid typo-correction targets.
                $weight = ($variant === $word) ? 2 : 1;
                $vocabulary[$variant] = ($vocabulary[$variant] ?? 0) + $weight;
                if (count($vocabulary) >= $maxUnique) break 2;
            }
        }
    }
}

if (!function_exists('rv_search_repository_vocabulary')) {
    function rv_search_repository_vocabulary(mysqli $conn, bool $includeIndexedText = false): array
    {
        static $cache = [];
        $key = $includeIndexedText ? 'with_chunks' : 'metadata_only';
        if (isset($cache[$key])) return $cache[$key];

        $vocabulary = [];
        $res = $conn->query("SELECT title, authors, strand, abstract FROM researches");
        if ($res) {
            while ($row = $res->fetch_assoc()) {
                rv_search_add_text_to_vocabulary($vocabulary, (string)($row['title'] ?? ''));
                rv_search_add_text_to_vocabulary($vocabulary, (string)($row['authors'] ?? ''));
                rv_search_add_text_to_vocabulary($vocabulary, (string)($row['strand'] ?? ''));
                rv_search_add_text_to_vocabulary($vocabulary, (string)($row['abstract'] ?? ''));
            }
        }

        if ($includeIndexedText && rv_search_table_exists($conn, 'research_ai_chunks')) {
            // A cap keeps typo correction cheap even when the repository grows.
            $chunks = $conn->query("SELECT content FROM research_ai_chunks ORDER BY id DESC LIMIT 1200");
            if ($chunks) {
                while ($row = $chunks->fetch_assoc()) {
                    rv_search_add_text_to_vocabulary($vocabulary, (string)($row['content'] ?? ''));
                    if (count($vocabulary) >= 20000) break;
                }
            }
        }

        $cache[$key] = $vocabulary;
        return $vocabulary;
    }
}



if (!function_exists('rv_search_loose_phonetic_key')) {
    /**
     * Build a deliberately loose phonetic key for typo recovery.
     *
     * This is NOT used as a general spell checker. It is only a secondary signal
     * against words that already exist in the ResearchVault repository.
     * It helps with "typed how it sounds" spellings common in casual input, e.g.
     * pamli -> family, pamily -> family, bisnis -> business.
     */
    function rv_search_loose_phonetic_key(string $word): string
    {
        $word = strtolower($word);
        $word = preg_replace('/[^a-z]/', '', $word) ?? '';
        if ($word === '') return '';

        // Normalize a few conservative sound groups. These are intentionally
        // limited so academic vocabulary is not aggressively rewritten.
        $word = str_replace('ph', 'f', $word);
        $word = preg_replace('/[pf]/', 'f', $word) ?? $word;
        $word = preg_replace('/[bv]/', 'b', $word) ?? $word;
        $word = preg_replace('/[ckq]/', 'k', $word) ?? $word;
        $word = preg_replace('/[sz]/', 's', $word) ?? $word;
        $word = preg_replace('/[dt]/', 't', $word) ?? $word;

        // For a loose pronunciation skeleton, vowels (and y used as a vowel)
        // contribute less than consonants. Repeated consonants collapse.
        $word = preg_replace('/[aeiouy]+/', '', $word) ?? $word;
        $word = preg_replace('/(.)\\1+/', '$1', $word) ?? $word;

        return $word;
    }
}

if (!function_exists('rv_search_bigram_similarity')) {
    /** Dice coefficient over character bigrams, used only as a supporting signal. */
    function rv_search_bigram_similarity(string $a, string $b): float
    {
        $a = strtolower($a);
        $b = strtolower($b);
        if ($a === $b) return 1.0;
        if (strlen($a) < 2 || strlen($b) < 2) return 0.0;

        $make = static function (string $s): array {
            $grams = [];
            for ($i = 0, $n = strlen($s) - 1; $i < $n; $i++) {
                $g = substr($s, $i, 2);
                $grams[$g] = ($grams[$g] ?? 0) + 1;
            }
            return $grams;
        };

        $ga = $make($a);
        $gb = $make($b);
        $overlap = 0;
        foreach ($ga as $g => $count) {
            if (isset($gb[$g])) $overlap += min($count, $gb[$g]);
        }
        $total = array_sum($ga) + array_sum($gb);
        return $total > 0 ? (2.0 * $overlap) / $total : 0.0;
    }
}

if (!function_exists('rv_search_fuzzy_word')) {
    /**
     * Return the strongest repository word for a likely misspelling.
     * Multiple signals are combined:
     *   - Levenshtein edit distance (ordinary typos)
     *   - Soundex + Metaphone (English phonetic typos)
     *   - loose sound-group skeleton (casual/phonetic spellings)
     *   - character bigram overlap
     *   - repository frequency
     *
     * Corrections are still conservative and repository-aware.
     */
    function rv_search_fuzzy_word(string $word, array $vocabulary): string
    {
        $word = strtolower(trim($word));
        if ($word === '' || isset($vocabulary[$word])) return $word;
        if (!preg_match('/^[a-z]+$/', $word)) return $word;

        $len = strlen($word);
        if ($len < 4) return $word;
        if (isset(rv_search_stop_words()[$word])) return $word;

        $maxDistance = $len <= 5 ? 1 : ($len <= 9 ? 2 : 3);
        $bestWord = $word;
        $bestScore = 0.0;
        $secondBestScore = 0.0;
        $bestDistance = PHP_INT_MAX;

        $wordSoundex = function_exists('soundex') ? soundex($word) : '';
        $wordMetaphone = function_exists('metaphone') ? metaphone($word) : '';
        $wordLooseKey = rv_search_loose_phonetic_key($word);

        foreach ($vocabulary as $candidate => $frequency) {
            $candidate = strtolower((string)$candidate);
            $candidateLen = strlen($candidate);
            if ($candidateLen < 4) continue;
            if (isset(rv_search_stop_words()[$candidate])) continue; // never autocorrect INTO low-information/common function words
            if (abs($candidateLen - $len) > 4) continue;

            $distance = levenshtein($word, $candidate);
            $denominator = max($len, $candidateLen);
            $similarity = $denominator > 0 ? 1.0 - ($distance / $denominator) : 0.0;
            $bigram = rv_search_bigram_similarity($word, $candidate);
            $sameFirst = $word[0] === $candidate[0];
            $sameLast = $word[$len - 1] === $candidate[$candidateLen - 1];

            // 1) Ordinary typo path: still requires the same first letter.
            $normalMatch = $sameFirst
                && abs($candidateLen - $len) <= $maxDistance
                && $distance >= 0
                && $distance <= $maxDistance
                && $similarity >= ($len <= 5 ? 0.80 : 0.72);

            // 2) Traditional phonetic path.
            //
            // Phonetic algorithms can produce false friends (for example
            // money/many). A phonetic match therefore also needs lexical evidence.
            // We allow a candidate when it is already fairly close OR when the
            // repository word is a longer form that plausibly restores omitted
            // letters/vowels (bisnis -> business). We do not use phonetics alone
            // to shorten a user's word into another word.
            $phoneticMatch = false;
            if ($len >= 5 && $candidateLen >= 5 && abs($candidateLen - $len) <= 3) {
                $candidateSoundex = function_exists('soundex') ? soundex($candidate) : '';
                $candidateMetaphone = function_exists('metaphone') ? metaphone($candidate) : '';
                $samePhoneticCode = $wordSoundex !== ''
                    && $wordMetaphone !== ''
                    && $wordSoundex === $candidateSoundex
                    && $wordMetaphone === $candidateMetaphone;

                $closeEnoughLexically = $similarity >= 0.72 || $bigram >= 0.35;
                $plausibleExpansion = $candidateLen >= ($len + 2) && $similarity >= 0.50;
                $phoneticMatch = $samePhoneticCode && ($closeEnoughLexically || $plausibleExpansion);
            }

            // 3) Loose phonetic path for "typed how it sounds" input.
            // This can intentionally cross the first-letter boundary for P/F and
            // B/V (pamili -> family), but it must have extra evidence. For words
            // with the same first letter, a zero-bigram phonetic match is accepted
            // only when the repository candidate is clearly a longer expansion.
            $candidateLooseKey = rv_search_loose_phonetic_key($candidate);
            $crossInitialSoundPair = !$sameFirst
                && in_array($word[0] . $candidate[0], ['pf','fp','bv','vb'], true);

            $looseEvidence = false;
            if ($sameFirst) {
                $looseEvidence = $bigram >= 0.30
                    || ($candidateLen >= ($len + 2) && $similarity >= 0.50);
            } elseif ($crossInitialSoundPair) {
                $looseEvidence = $bigram >= 0.30 || $similarity >= 0.58;
            }

            $loosePhoneticMatch = $wordLooseKey !== ''
                && strlen($wordLooseKey) >= 2
                && $wordLooseKey === $candidateLooseKey
                && abs($candidateLen - $len) <= 3
                && $looseEvidence;

            if (!$normalMatch && !$phoneticMatch && !$loosePhoneticMatch) continue;

            $score = $similarity
                + ($sameFirst ? 0.035 : 0.0)
                + ($sameLast ? 0.015 : 0.0)
                + ($bigram * 0.12)
                + ($phoneticMatch ? 0.38 : 0.0)
                + ($loosePhoneticMatch ? 0.42 : 0.0)
                + min(0.035, log(1 + max(1, (int)$frequency)) * 0.008);

            if ($score > $bestScore || ($score === $bestScore && $distance < $bestDistance)) {
                $secondBestScore = $bestScore;
                $bestScore = $score;
                $bestDistance = $distance;
                $bestWord = $candidate;
            } elseif ($score > $secondBestScore) {
                $secondBestScore = $score;
            }
        }

        // Require confidence AND a small lead over competing candidates. This
        // prevents ambiguous short spellings from being silently rewritten.
        $confidenceThreshold = 0.78;
        $margin = $bestScore - $secondBestScore;
        if ($bestWord !== $word && $bestScore >= $confidenceThreshold && ($secondBestScore <= 0.0 || $margin >= 0.06)) {
            return $bestWord;
        }

        return $word;
    }
}

if (!function_exists('rv_search_correct_query')) {
    /**
     * Correct likely typos using words found in ResearchVault.
     * Returns original/corrected strings plus a per-word correction map.
     */
    function rv_search_correct_query(mysqli $conn, string $query, bool $includeIndexedText = false): array
    {
        $original = trim($query);
        if ($original === '') {
            return ['original' => '', 'corrected' => '', 'changed' => false, 'corrections' => []];
        }

        $vocabulary = rv_search_repository_vocabulary($conn, $includeIndexedText);
        if (!$vocabulary) {
            return ['original' => $original, 'corrected' => $original, 'changed' => false, 'corrections' => []];
        }

        $corrections = [];
        $corrected = preg_replace_callback('/\b[A-Za-z]{4,}\b/', static function ($match) use ($vocabulary, &$corrections) {
            $originalWord = $match[0];
            $lower = strtolower($originalWord);
            $replacement = rv_search_fuzzy_word($lower, $vocabulary);
            if ($replacement !== $lower) {
                $corrections[$originalWord] = $replacement;
                return $replacement;
            }
            return $originalWord;
        }, $original);

        if (!is_string($corrected)) $corrected = $original;
        return [
            'original' => $original,
            'corrected' => $corrected,
            'changed' => $corrected !== $original,
            'corrections' => $corrections,
        ];
    }
}
