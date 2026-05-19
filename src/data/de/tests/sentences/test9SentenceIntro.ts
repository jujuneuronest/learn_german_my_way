import type { Test } from '../../../../types';

export const testSentenceIntro: Test = {
  id: 'test-sentence-intro',
  title: 'Sentences – Introducing Yourself',
  lessonId: 'sentences',
  description: 'Complete German sentences about introducing yourself. Fill in missing words or write full sentences.',
  pages: [
    // ========== Nominative (5) ==========
    {
      id: 's1',
      questions: [{
        id: 's1',
        type: 'sentence',
        prompt: 'My name is Anna.',
        sentenceParts: [
          { text: '_____', blankIndex: 0 },
          { text: 'ist Anna.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'Mein Name' }],
        vocabularyWords: [
          { german: 'der Name', english: 'name' },
          { german: 'mein', english: 'my' },
          { german: 'sein', english: 'to be' },
        ],
      }],
    },
    {
      id: 's2',
      questions: [{
        id: 's2',
        type: 'sentence',
        prompt: 'I am thirty years old.',
        sentenceParts: [
          { text: 'Ich', blankIndex: 0 },
          { text: 'dreißig Jahre alt.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'bin' }],
        vocabularyWords: [
          { german: 'ich', english: 'I' },
          { german: 'das Jahr', english: 'year' },
          { german: 'alt', english: 'old' },
          { german: 'dreißig', english: 'thirty' },
        ],
      }],
    },
    {
      id: 's3',
      questions: [{
        id: 's3',
        type: 'sentence',
        prompt: 'That is my friend (male).',
        sentenceParts: [
          { text: '_____', blankIndex: 0 },
          { text: 'ist mein Freund.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'Das' }],
        vocabularyWords: [
          { german: 'das', english: 'the (neuter)' },
          { german: 'mein', english: 'my' },
          { german: 'der Freund', english: '(male) friend' },
        ],
      }],
    },
    {
      id: 's4',
      questions: [{
        id: 's4',
        type: 'sentence',
        prompt: 'My family lives in Berlin.',
        sentenceParts: [
          { text: 'Meine Familie', blankIndex: 0 },
          { text: 'in Berlin.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'wohnt' }],
        vocabularyWords: [
          { german: 'die Familie', english: 'family' },
          { german: 'mein', english: 'my' },
          { german: 'wohnen', english: 'to live (reside)' },
          { german: 'in', english: 'in' },
          { german: 'Berlin', english: 'Berlin' },
        ],
      }],
    },
    {
      id: 's5',
      questions: [{
        id: 's5',
        type: 'sentence',
        prompt: 'Our dog is called Max.',
        sentenceParts: [
          { text: '_____', blankIndex: 0 },
          { text: 'heißt Max.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'Unser Hund' }],
        vocabularyWords: [
          { german: 'unser', english: 'our' },
          { german: 'der Hund', english: 'dog' },
          { german: 'heißen', english: 'to be called' },
        ],
      }],
    },

    // ========== Accusative (5) ==========
    {
      id: 's6',
      questions: [{
        id: 's6',
        type: 'sentence',
        prompt: 'I have a brother.',
        sentenceParts: [
          { text: 'Ich habe', blankIndex: 0 },
          { text: '.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'einen Bruder' }],
        vocabularyWords: [
          { german: 'ich', english: 'I' },
          { german: 'haben', english: 'to have' },
          { german: 'ein', english: 'a / an' },
          { german: 'der Bruder', english: 'brother' },
        ],
      }],
    },
    {
      id: 's7',
      questions: [{
        id: 's7',
        type: 'sentence',
        prompt: 'Do you know my husband?',
        sentenceParts: [
          { text: 'Kennst du', blankIndex: 0 },
          { text: '?' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'meinen Mann' }],
        vocabularyWords: [
          { german: 'du', english: 'you (sg. inf.)' },
          { german: 'kennen', english: 'to know (people)' },
          { german: 'mein', english: 'my' },
          { german: 'der Mann', english: 'man / husband' },
        ],
      }],
    },
    {
      id: 's8',
      questions: [{
        id: 's8',
        type: 'sentence',
        prompt: "I'm looking for a job.",
        sentenceParts: [
          { text: 'Ich suche', blankIndex: 0 },
          { text: '.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'einen Job' }],
        vocabularyWords: [
          { german: 'ich', english: 'I' },
          { german: 'suchen', english: 'to look for' },
          { german: 'ein', english: 'a / an' },
          { german: 'der Job', english: 'job' },
        ],
      }],
    },
    {
      id: 's9',
      questions: [{
        id: 's9',
        type: 'sentence',
        prompt: 'He loves his work.',
        sentenceParts: [
          { text: 'Er liebt', blankIndex: 0 },
          { text: '.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'seine Arbeit' }],
        vocabularyWords: [
          { german: 'er', english: 'he' },
          { german: 'lieben', english: 'to love' },
          { german: 'sein', english: 'his' },
          { german: 'die Arbeit', english: 'work' },
        ],
      }],
    },
    {
      id: 's10',
      questions: [{
        id: 's10',
        type: 'sentence',
        prompt: 'We often visit our grandparents.',
        sentenceParts: [
          { text: 'Wir besuchen oft', blankIndex: 0 },
          { text: '.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'unsere Großeltern' }],
        vocabularyWords: [
          { german: 'wir', english: 'we' },
          { german: 'besuchen', english: 'to visit' },
          { german: 'oft', english: 'often' },
          { german: 'unser', english: 'our' },
          { german: 'die Großeltern', english: 'grandparents' },
        ],
      }],
    },

    // ========== Dative (5) ==========
    {
      id: 's11',
      questions: [{
        id: 's11',
        type: 'sentence',
        prompt: 'I live with my parents.',
        sentenceParts: [
          { text: 'Ich wohne bei', blankIndex: 0 },
          { text: '.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'meinen Eltern' }],
        vocabularyWords: [
          { german: 'ich', english: 'I' },
          { german: 'wohnen', english: 'to live (reside)' },
          { german: 'bei', english: 'at / with' },
          { german: 'mein', english: 'my' },
          { german: 'die Eltern', english: 'parents' },
        ],
      }],
    },
    {
      id: 's12',
      questions: [{
        id: 's12',
        type: 'sentence',
        prompt: 'She always helps me.',
        sentenceParts: [
          { text: 'Sie hilft', blankIndex: 0 },
          { text: 'immer.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'mir' }],
        vocabularyWords: [
          { german: 'sie', english: 'she' },
          { german: 'helfen', english: 'to help' },
          { german: 'mir', english: '(to) me' },
          { german: 'immer', english: 'always' },
        ],
      }],
    },
    {
      id: 's13',
      questions: [{
        id: 's13',
        type: 'sentence',
        prompt: 'He is talking to his sister.',
        sentenceParts: [
          { text: 'Er spricht mit', blankIndex: 0 },
          { text: '.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'seiner Schwester' }],
        vocabularyWords: [
          { german: 'er', english: 'he' },
          { german: 'sprechen', english: 'to speak' },
          { german: 'mit', english: 'with' },
          { german: 'sein', english: 'his' },
          { german: 'die Schwester', english: 'sister' },
        ],
      }],
    },
    {
      id: 's14',
      questions: [{
        id: 's14',
        type: 'sentence',
        prompt: 'I thank you for the gift.',
        sentenceParts: [
          { text: 'Ich danke', blankIndex: 0 },
          { text: 'für das Geschenk.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'dir' }],
        vocabularyWords: [
          { german: 'ich', english: 'I' },
          { german: 'danken', english: 'to thank' },
          { german: 'dir', english: '(to) you (sg.)' },
          { german: 'für', english: 'for' },
          { german: 'das Geschenk', english: 'gift' },
        ],
      }],
    },
    {
      id: 's15',
      questions: [{
        id: 's15',
        type: 'sentence',
        prompt: 'The book belongs to my uncle.',
        sentenceParts: [
          { text: 'Das Buch gehört', blankIndex: 0 },
          { text: '.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'meinem Onkel' }],
        vocabularyWords: [
          { german: 'das Buch', english: 'book' },
          { german: 'gehören', english: 'to belong' },
          { german: 'mein', english: 'my' },
          { german: 'der Onkel', english: 'uncle' },
        ],
      }],
    },

    // ========== Genitive (5) ==========
    {
      id: 's16',
      questions: [{
        id: 's16',
        type: 'sentence',
        prompt: "My father's name is Thomas.",
        sentenceParts: [
          { text: 'Der Name', blankIndex: 0 },
          { text: 'ist Thomas.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'meines Vaters' }],
        vocabularyWords: [
          { german: 'der Name', english: 'name' },
          { german: 'mein', english: 'my' },
          { german: 'der Vater', english: 'father' },
          { german: 'sein', english: 'to be' },
        ],
      }],
    },
    {
      id: 's17',
      questions: [{
        id: 's17',
        type: 'sentence',
        prompt: 'The colour of her car is blue.',
        sentenceParts: [
          { text: 'Die Farbe', blankIndex: 0 },
          { text: 'ist blau.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'ihres Autos' }],
        vocabularyWords: [
          { german: 'die Farbe', english: 'colour' },
          { german: 'ihr', english: 'her' },
          { german: 'das Auto', english: 'car' },
          { german: 'blau', english: 'blue' },
        ],
      }],
    },
    {
      id: 's18',
      questions: [{
        id: 's18',
        type: 'sentence',
        prompt: 'Despite the bad weather we go for a walk.',
        sentenceParts: [
          { text: 'Trotz', blankIndex: 0 },
          { text: 'gehen wir spazieren.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'des schlechten Wetters' }],
        vocabularyWords: [
          { german: 'trotz', english: 'despite' },
          { german: 'das Wetter', english: 'weather' },
          { german: 'schlecht', english: 'bad' },
          { german: 'gehen', english: 'to go' },
          { german: 'spazieren gehen', english: 'to go for a walk' },
        ],
      }],
    },
    {
      id: 's19',
      questions: [{
        id: 's19',
        type: 'sentence',
        prompt: "The woman's bag is expensive.",
        sentenceParts: [
          { text: 'Die Tasche', blankIndex: 0 },
          { text: 'ist teuer.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'der Frau' }],
        vocabularyWords: [
          { german: 'die Tasche', english: 'bag' },
          { german: 'die Frau', english: 'woman / wife' },
          { german: 'teuer', english: 'expensive' },
        ],
      }],
    },
    {
      id: 's20',
      questions: [{
        id: 's20',
        type: 'sentence',
        prompt: 'During his trip he took many photos.',
        sentenceParts: [
          { text: 'Während', blankIndex: 0 },
          { text: 'hat er viele Fotos gemacht.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'seiner Reise' }],
        vocabularyWords: [
          { german: 'während', english: 'during' },
          { german: 'die Reise', english: 'trip' },
          { german: 'sein', english: 'his' },
          { german: 'viel', english: 'many' },
          { german: 'das Foto', english: 'photo' },
          { german: 'machen', english: 'to make / do' },
        ],
      }],
    },

    // ========== Verb conjugation (5) ==========
    {
      id: 's21',
      questions: [{
        id: 's21',
        type: 'sentence',
        prompt: 'I am called Laura. / My name is Laura.',
        sentenceParts: [
          { text: 'Ich', blankIndex: 0 },
          { text: 'Laura.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'heiße' }],
        vocabularyWords: [
          { german: 'ich', english: 'I' },
          { german: 'heißen', english: 'to be called' },
        ],
      }],
    },
    {
      id: 's22',
      questions: [{
        id: 's22',
        type: 'sentence',
        prompt: 'Where do you come from?',
        sentenceParts: [
          { text: 'Woher', blankIndex: 0 },
          { text: 'du?' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'kommst' }],
        vocabularyWords: [
          { german: 'woher', english: 'where from' },
          { german: 'du', english: 'you (sg. inf.)' },
          { german: 'kommen', english: 'to come' },
        ],
      }],
    },
    {
      id: 's23',
      questions: [{
        id: 's23',
        type: 'sentence',
        prompt: 'He speaks three languages.',
        sentenceParts: [
          { text: 'Er', blankIndex: 0 },
          { text: 'drei Sprachen.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'spricht' }],
        vocabularyWords: [
          { german: 'er', english: 'he' },
          { german: 'sprechen', english: 'to speak' },
          { german: 'drei', english: 'three' },
          { german: 'die Sprache', english: 'language' },
        ],
      }],
    },
    {
      id: 's24',
      questions: [{
        id: 's24',
        type: 'sentence',
        prompt: 'We are new here.',
        sentenceParts: [
          { text: 'Wir', blankIndex: 0 },
          { text: 'neu hier.' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'sind' }],
        vocabularyWords: [
          { german: 'wir', english: 'we' },
          { german: 'sein', english: 'to be' },
          { german: 'neu', english: 'new' },
          { german: 'hier', english: 'here' },
        ],
      }],
    },
    {
      id: 's25',
      questions: [{
        id: 's25',
        type: 'sentence',
        prompt: 'Do you (plural informal) like music?',
        sentenceParts: [
          { text: '_____', blankIndex: 0 },
          { text: 'ihr Musik?' }
        ],
        sentenceBlanks: [{ index: 0, correctAnswer: 'Mögt' }],
        vocabularyWords: [
          { german: 'ihr', english: 'you (pl. inf.)' },
          { german: 'mögen', english: 'to like' },
          { german: 'die Musik', english: 'music' },
        ],
      }],
    },

    // ========== Full‑sentence examples (just one for now, but you can add more) ==========
    {
      id: 's26',
      questions: [{
        id: 's26',
        type: 'sentence',
        prompt: 'I thank you for the gift.',
        fullSentence: true,
        germanSentence: 'Ich danke dir für das Geschenk.',
        vocabularyWords: [
          { german: 'ich', english: 'I' },
          { german: 'danken', english: 'to thank' },
          { german: 'dir', english: 'you (dat.)' },
          { german: 'für', english: 'for' },
          { german: 'das Geschenk', english: 'gift' },
        ],
      }],
    },
  ],
};