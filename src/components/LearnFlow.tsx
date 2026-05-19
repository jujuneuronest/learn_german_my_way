import React, { useState, useEffect, useCallback } from 'react';
import { useProfile } from '../contexts/ProfileContext';
import { getAudioService } from '../services/audioService';
import { getLemma } from '../data/de/lemmas';
import type { Lemma } from '../types';

interface Props {
  words: string[];
  onComplete: () => void;
  onCancel: () => void;
}

/* ── Helper: grammar facts to show ────────── */
function getGrammarFacts(lemma: Lemma): string[] {
  const facts: string[] = [];
  if (lemma.type === 'noun') {
    if (lemma.gender) facts.push(`gender: ${lemma.gender}`);
    const plural = lemma.nounForms?.pluralNominative;
    if (plural && plural !== '—' && plural.trim() !== '' && !lemma.wordform?.includes('uncountable')) {
      facts.push(`plural: ${plural}`);
    }
  } else if (lemma.type === 'verb') {
    const erSieEs = lemma.verbForms?.present?.['er/sie/es'];
    if (erSieEs) facts.push(`er/sie/es: ${erSieEs}`);
  } else if (lemma.type === 'adjective') {
    const comp = lemma.adjectiveForms?.comparative;
    if (comp) facts.push(`comparative: ${comp}`);
  }
  return facts;
}

/* ── Component ─────────────────────────────── */
const LearnFlow: React.FC<Props> = ({ words, onComplete, onCancel }) => {
  const { addVocabulary } = useProfile();
  const audio = getAudioService();
  const [index, setIndex] = useState(0);
  const [knownCount, setKnownCount] = useState(0);
  const [done, setDone] = useState(false);

  const currentWord = words[index];
  const [lemma, setLemma] = useState<Lemma | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLemma(null);
    getLemma(currentWord).then(l => {
      if (!cancelled) setLemma(l);
    });
    return () => { cancelled = true; };
  }, [currentWord]);

  const displayEnglish = lemma?.english ?? currentWord;
  const grammarFacts = lemma ? getGrammarFacts(lemma) : [];

  // Tapping "I know it" or "Still learning" only moves forward,
  // without marking the word as correct or incorrect.
  const handleKnown = useCallback(() => {
    if (lemma?.english) addVocabulary(currentWord, lemma.english);
    setKnownCount(c => c + 1);
    goNext();
  }, [currentWord, addVocabulary, lemma]);

  const handleUnknown = useCallback(() => {
    if (lemma?.english) addVocabulary(currentWord, lemma.english);
    goNext();
  }, [currentWord, addVocabulary, lemma]);

  const goNext = () => {
    if (index + 1 < words.length) {
      setIndex(i => i + 1);
    } else {
      setDone(true);
    }
  };

  const speak = () => audio.speak(currentWord);

  if (done) {
    const allKnown = knownCount === words.length;
    return (
      <div className="learn-flow">
        <div className="learn-summary">
          {allKnown ? (
            <>
              <p>🎉 You’ve seen all {words.length} words!</p>
              <button onClick={onComplete}>Continue</button>
            </>
          ) : (
            <>
              <p>You marked {knownCount} out of {words.length} words as familiar.</p>
              <p>Don’t worry – the upcoming test will help you lock them in.</p>
              <button onClick={onComplete}>Continue to test</button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="learn-flow">
      <div className="flashcard">
        <div className="german-word">{currentWord}</div>
        <div className="english-word">{displayEnglish}</div>

        {grammarFacts.length > 0 && (
          <div className="grammar-facts">
            {grammarFacts.map((fact, i) => (
              <span key={i} className="fact-pill">{fact}</span>
            ))}
          </div>
        )}

        {lemma && (
          <div className="word-info">
            ({lemma.type} · {lemma.cefrLevel}{lemma.gender ? ` · ${lemma.gender}` : ''})
          </div>
        )}

        <button onClick={speak}>🔊 Hear</button>

        <div className="learn-actions">
          <button className="known-btn" onClick={handleKnown}>I know it</button>
          <button className="unknown-btn" onClick={handleUnknown}>Still learning</button>
        </div>

        <div className="progress">
          {index + 1} / {words.length}
        </div>

        <button className="cancel-btn" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
};

export default LearnFlow;