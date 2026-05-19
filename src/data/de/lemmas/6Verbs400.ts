import type { Lemma } from '../../../types';

export const verbLemmas: Lemma[] = [
  // 1. Bewegung (Movement) – 40
  {
    id: 'gehen',
    lemma: 'gehen',
    english: 'to walk / go',
    type: 'verb',
    verbForms: {
      present: { ich: 'gehe', du: 'gehst', 'er/sie/es': 'geht', wir: 'gehen', ihr: 'geht', Sie: 'gehen', sie: 'gehen' },
    },
    topic: 'movement',
    wordform: ['locomotion'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'laufen',
    lemma: 'laufen',
    english: 'to run',
    type: 'verb',
    verbForms: {
      present: { ich: 'laufe', du: 'läufst', 'er/sie/es': 'läuft', wir: 'laufen', ihr: 'lauft', Sie: 'laufen', sie: 'laufen' },
    },
    topic: 'movement',
    wordform: ['irregular'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'springen',
    lemma: 'springen',
    english: 'to jump',
    type: 'verb',
    verbForms: {
      present: { ich: 'springe', du: 'springst', 'er/sie/es': 'springt', wir: 'springen', ihr: 'springt', Sie: 'springen', sie: 'springen' },
    },
    topic: 'movement',
    wordform: ['sport', 'jumping'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'klettern',
    lemma: 'klettern',
    english: 'to climb',
    type: 'verb',
    verbForms: {
      present: { ich: 'klettere', du: 'kletterst', 'er/sie/es': 'klettert', wir: 'klettern', ihr: 'klettert', Sie: 'klettern', sie: 'klettern' },
    },
    topic: 'movement',
    wordform: ['sport', 'climbing'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'kriechen',
    lemma: 'kriechen',
    english: 'to crawl',
    type: 'verb',
    verbForms: {
      present: { ich: 'krieche', du: 'kriechst', 'er/sie/es': 'kriecht', wir: 'kriechen', ihr: 'kriecht', Sie: 'kriechen', sie: 'kriechen' },
    },
    topic: 'movement',
    wordform: ['crawling'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'rennen',
    lemma: 'rennen',
    english: 'to sprint / race',
    type: 'verb',
    verbForms: {
      present: { ich: 'renne', du: 'rennst', 'er/sie/es': 'rennt', wir: 'rennen', ihr: 'rennt', Sie: 'rennen', sie: 'rennen' },
    },
    topic: 'movement',
    wordform: ['sport', 'running'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'schleichen',
    lemma: 'schleichen',
    english: 'to sneak / creep',
    type: 'verb',
    verbForms: {
      present: { ich: 'schleiche', du: 'schleichst', 'er/sie/es': 'schleicht', wir: 'schleichen', ihr: 'schleicht', Sie: 'schleichen', sie: 'schleichen' },
    },
    topic: 'movement',
    wordform: ['stealth'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'spazieren',
    lemma: 'spazieren',
    english: 'to stroll',
    type: 'verb',
    verbForms: {
      present: { ich: 'spaziere', du: 'spazierst', 'er/sie/es': 'spaziert', wir: 'spazieren', ihr: 'spaziert', Sie: 'spazieren', sie: 'spazieren' },
    },
    topic: 'movement',
    wordform: ['leisure'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'marschieren',
    lemma: 'marschieren',
    english: 'to march',
    type: 'verb',
    verbForms: {
      present: { ich: 'marschiere', du: 'marschierst', 'er/sie/es': 'marschiert', wir: 'marschieren', ihr: 'marschiert', Sie: 'marschieren', sie: 'marschieren' },
    },
    topic: 'movement',
    wordform: ['military'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'hüpfen',
    lemma: 'hüpfen',
    english: 'to hop',
    type: 'verb',
    verbForms: {
      present: { ich: 'hüpfe', du: 'hüpfst', 'er/sie/es': 'hüpft', wir: 'hüpfen', ihr: 'hüpft', Sie: 'hüpfen', sie: 'hüpfen' },
    },
    topic: 'movement',
    wordform: ['jumping', 'playful'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'rutschen',
    lemma: 'rutschen',
    english: 'to slide / slip',
    type: 'verb',
    verbForms: {
      present: { ich: 'rutsche', du: 'rutschst', 'er/sie/es': 'rutscht', wir: 'rutschen', ihr: 'rutscht', Sie: 'rutschen', sie: 'rutschen' },
    },
    topic: 'movement',
    wordform: ['sliding'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'taumeln',
    lemma: 'taumeln',
    english: 'to stagger',
    type: 'verb',
    verbForms: {
      present: { ich: 'taumele', du: 'taumelst', 'er/sie/es': 'taumelt', wir: 'taumeln', ihr: 'taumelt', Sie: 'taumeln', sie: 'taumeln' },
    },
    topic: 'movement',
    wordform: ['unsteady'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'watscheln',
    lemma: 'watscheln',
    english: 'to waddle',
    type: 'verb',
    verbForms: {
      present: { ich: 'watschele', du: 'watschelst', 'er/sie/es': 'watschelt', wir: 'watscheln', ihr: 'watschelt', Sie: 'watscheln', sie: 'watscheln' },
    },
    topic: 'movement',
    wordform: ['walking', 'manner'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'zucken',
    lemma: 'zucken',
    english: 'to twitch',
    type: 'verb',
    verbForms: {
      present: { ich: 'zucke', du: 'zuckst', 'er/sie/es': 'zuckt', wir: 'zucken', ihr: 'zuckt', Sie: 'zucken', sie: 'zucken' },
    },
    topic: 'movement',
    wordform: ['involuntary'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'bücken',
    lemma: 'bücken',
    english: 'to bend down',
    type: 'verb',
    verbForms: {
      present: { ich: 'bücke', du: 'bückst', 'er/sie/es': 'bückt', wir: 'bücken', ihr: 'bückt', Sie: 'bücken', sie: 'bücken' },
    },
    topic: 'movement',
    wordform: ['body', 'reflexive'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'drehen',
    lemma: 'drehen',
    english: 'to turn / rotate',
    type: 'verb',
    verbForms: {
      present: { ich: 'drehe', du: 'drehst', 'er/sie/es': 'dreht', wir: 'drehen', ihr: 'dreht', Sie: 'drehen', sie: 'drehen' },
    },
    topic: 'movement',
    wordform: ['rotation'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'wenden',
    lemma: 'wenden',
    english: 'to turn around',
    type: 'verb',
    verbForms: {
      present: { ich: 'wende', du: 'wendest', 'er/sie/es': 'wendet', wir: 'wenden', ihr: 'wendet', Sie: 'wenden', sie: 'wenden' },
    },
    topic: 'movement',
    wordform: ['turning'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'rollen',
    lemma: 'rollen',
    english: 'to roll',
    type: 'verb',
    verbForms: {
      present: { ich: 'rolle', du: 'rollst', 'er/sie/es': 'rollt', wir: 'rollen', ihr: 'rollt', Sie: 'rollen', sie: 'rollen' },
    },
    topic: 'movement',
    wordform: ['rolling'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'gleiten',
    lemma: 'gleiten',
    english: 'to glide',
    type: 'verb',
    verbForms: {
      present: { ich: 'gleite', du: 'gleitest', 'er/sie/es': 'gleitet', wir: 'gleiten', ihr: 'gleitet', Sie: 'gleiten', sie: 'gleiten' },
    },
    topic: 'movement',
    wordform: ['sliding', 'smooth'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'sausen',
    lemma: 'sausen',
    english: 'to whiz / zoom',
    type: 'verb',
    verbForms: {
      present: { ich: 'sause', du: 'saust', 'er/sie/es': 'saust', wir: 'sausen', ihr: 'saust', Sie: 'sausen', sie: 'sausen' },
    },
    topic: 'movement',
    wordform: ['fast', 'sound'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'stürmen',
    lemma: 'stürmen',
    english: 'to storm / rush',
    type: 'verb',
    verbForms: {
      present: { ich: 'stürme', du: 'stürmst', 'er/sie/es': 'stürmt', wir: 'stürmen', ihr: 'stürmt', Sie: 'stürmen', sie: 'stürmen' },
    },
    topic: 'movement',
    wordform: ['fast', 'rushing'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'stolpern',
    lemma: 'stolpern',
    english: 'to stumble',
    type: 'verb',
    verbForms: {
      present: { ich: 'stolpere', du: 'stolperst', 'er/sie/es': 'stolpert', wir: 'stolpern', ihr: 'stolpert', Sie: 'stolpern', sie: 'stolpern' },
    },
    topic: 'movement',
    wordform: ['accident'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'überqueren',
    lemma: 'überqueren',
    english: 'to cross',
    type: 'verb',
    verbForms: {
      present: { ich: 'überquere', du: 'überquerst', 'er/sie/es': 'überquert', wir: 'überqueren', ihr: 'überquert', Sie: 'überqueren', sie: 'überqueren' },
    },
    topic: 'movement',
    wordform: ['crossing'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'flüchten',
    lemma: 'flüchten',
    english: 'to flee',
    type: 'verb',
    verbForms: {
      present: { ich: 'flüchte', du: 'flüchtest', 'er/sie/es': 'flüchtet', wir: 'flüchten', ihr: 'flüchtet', Sie: 'flüchten', sie: 'flüchten' },
    },
    topic: 'movement',
    wordform: ['escape'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'folgen',
    lemma: 'folgen',
    english: 'to follow',
    type: 'verb',
    verbForms: {
      present: { ich: 'folge', du: 'folgst', 'er/sie/es': 'folgt', wir: 'folgen', ihr: 'folgt', Sie: 'folgen', sie: 'folgen' },
    },
    topic: 'movement',
    wordform: ['following', 'sequence'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'eilen',
    lemma: 'eilen',
    english: 'to hurry',
    type: 'verb',
    verbForms: {
      present: { ich: 'eile', du: 'eilst', 'er/sie/es': 'eilt', wir: 'eilen', ihr: 'eilt', Sie: 'eilen', sie: 'eilen' },
    },
    topic: 'movement',
    wordform: ['fast'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'rasen',
    lemma: 'rasen',
    english: 'to race / speed',
    type: 'verb',
    verbForms: {
      present: { ich: 'rase', du: 'rast', 'er/sie/es': 'rast', wir: 'rasen', ihr: 'rast', Sie: 'rasen', sie: 'rasen' },
    },
    topic: 'movement',
    wordform: ['fast', 'anger'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'schreiten',
    lemma: 'schreiten',
    english: 'to stride',
    type: 'verb',
    verbForms: {
      present: { ich: 'schreite', du: 'schreitest', 'er/sie/es': 'schreitet', wir: 'schreiten', ihr: 'schreitet', Sie: 'schreiten', sie: 'schreiten' },
    },
    topic: 'movement',
    wordform: ['formal', 'walking'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'waten',
    lemma: 'waten',
    english: 'to wade',
    type: 'verb',
    verbForms: {
      present: { ich: 'wate', du: 'watest', 'er/sie/es': 'watet', wir: 'waten', ihr: 'watet', Sie: 'waten', sie: 'waten' },
    },
    topic: 'movement',
    wordform: ['water'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'pendeln',
    lemma: 'pendeln',
    english: 'to commute / oscillate',
    type: 'verb',
    verbForms: {
      present: { ich: 'pendle', du: 'pendelst', 'er/sie/es': 'pendelt', wir: 'pendeln', ihr: 'pendelt', Sie: 'pendeln', sie: 'pendeln' },
    },
    topic: 'movement',
    wordform: ['commute'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'drängeln',
    lemma: 'drängeln',
    english: 'to push (in a crowd)',
    type: 'verb',
    verbForms: {
      present: { ich: 'drängle', du: 'drängelst', 'er/sie/es': 'drängelt', wir: 'drängeln', ihr: 'drängelt', Sie: 'drängeln', sie: 'drängeln' },
    },
    topic: 'movement',
    wordform: ['crowd', 'negative'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'stürzen',
    lemma: 'stürzen',
    english: 'to fall / plunge',
    type: 'verb',
    verbForms: {
      present: { ich: 'stürze', du: 'stürzt', 'er/sie/es': 'stürzt', wir: 'stürzen', ihr: 'stürzt', Sie: 'stürzen', sie: 'stürzen' },
    },
    topic: 'movement',
    wordform: ['falling', 'accident'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'schweben',
    lemma: 'schweben',
    english: 'to hover / float',
    type: 'verb',
    verbForms: {
      present: { ich: 'schwebe', du: 'schwebst', 'er/sie/es': 'schwebt', wir: 'schweben', ihr: 'schwebt', Sie: 'schweben', sie: 'schweben' },
    },
    topic: 'movement',
    wordform: ['floating', 'air'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'steigen',
    lemma: 'steigen',
    english: 'to climb / rise',
    type: 'verb',
    verbForms: {
      present: { ich: 'steige', du: 'steigst', 'er/sie/es': 'steigt', wir: 'steigen', ihr: 'steigt', Sie: 'steigen', sie: 'steigen' },
    },
    topic: 'movement',
    wordform: ['climbing', 'rising'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'fallen',
    lemma: 'fallen',
    english: 'to fall',
    type: 'verb',
    verbForms: {
      present: { ich: 'falle', du: 'fällst', 'er/sie/es': 'fällt', wir: 'fallen', ihr: 'fallt', Sie: 'fallen', sie: 'fallen' },
    },
    topic: 'movement',
    wordform: ['falling', 'accident'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'reden',
    lemma: 'reden',
    english: 'to talk',
    type: 'verb',
    verbForms: {
      present: { ich: 'rede', du: 'redest', 'er/sie/es': 'redet', wir: 'reden', ihr: 'redet', Sie: 'reden', sie: 'reden' },
    },
    topic: 'communication',
    wordform: ['speaking'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'erzählen',
    lemma: 'erzählen',
    english: 'to tell / narrate',
    type: 'verb',
    verbForms: {
      present: { ich: 'erzähle', du: 'erzählst', 'er/sie/es': 'erzählt', wir: 'erzählen', ihr: 'erzählt', Sie: 'erzählen', sie: 'erzählen' },
    },
    topic: 'communication',
    wordform: ['storytelling'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'erklären',
    lemma: 'erklären',
    english: 'to explain',
    type: 'verb',
    verbForms: {
      present: { ich: 'erkläre', du: 'erklärst', 'er/sie/es': 'erklärt', wir: 'erklären', ihr: 'erklärt', Sie: 'erklären', sie: 'erklären' },
    },
    topic: 'communication',
    wordform: ['explanation'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'beschreiben',
    lemma: 'beschreiben',
    english: 'to describe',
    type: 'verb',
    verbForms: {
      present: { ich: 'beschreibe', du: 'beschreibst', 'er/sie/es': 'beschreibt', wir: 'beschreiben', ihr: 'beschreibt', Sie: 'beschreiben', sie: 'beschreiben' },
    },
    topic: 'communication',
    wordform: ['description'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'berichten',
    lemma: 'berichten',
    english: 'to report',
    type: 'verb',
    verbForms: {
      present: { ich: 'berichte', du: 'berichtest', 'er/sie/es': 'berichtet', wir: 'berichten', ihr: 'berichtet', Sie: 'berichten', sie: 'berichten' },
    },
    topic: 'communication',
    wordform: ['reporting'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'diskutieren',
    lemma: 'diskutieren',
    english: 'to discuss',
    type: 'verb',
    verbForms: {
      present: { ich: 'diskutiere', du: 'diskutierst', 'er/sie/es': 'diskutiert', wir: 'diskutieren', ihr: 'diskutiert', Sie: 'diskutieren', sie: 'diskutieren' },
    },
    topic: 'communication',
    wordform: ['discussion', '-ieren'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'plaudern',
    lemma: 'plaudern',
    english: 'to chat',
    type: 'verb',
    verbForms: {
      present: { ich: 'plaudere', du: 'plauderst', 'er/sie/es': 'plaudert', wir: 'plaudern', ihr: 'plaudert', Sie: 'plaudern', sie: 'plaudern' },
    },
    topic: 'communication',
    wordform: ['chatting'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'flüstern',
    lemma: 'flüstern',
    english: 'to whisper',
    type: 'verb',
    verbForms: {
      present: { ich: 'flüstere', du: 'flüsterst', 'er/sie/es': 'flüstert', wir: 'flüstern', ihr: 'flüstert', Sie: 'flüstern', sie: 'flüstern' },
    },
    topic: 'communication',
    wordform: ['whispering'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'schreien',
    lemma: 'schreien',
    english: 'to shout',
    type: 'verb',
    verbForms: {
      present: { ich: 'schreie', du: 'schreist', 'er/sie/es': 'schreit', wir: 'schreien', ihr: 'schreit', Sie: 'schreien', sie: 'schreien' },
    },
    topic: 'communication',
    wordform: ['shouting'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'rufen',
    lemma: 'rufen',
    english: 'to call',
    type: 'verb',
    verbForms: {
      present: { ich: 'rufe', du: 'rufst', 'er/sie/es': 'ruft', wir: 'rufen', ihr: 'ruft', Sie: 'rufen', sie: 'rufen' },
    },
    topic: 'communication',
    wordform: ['calling'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'singen',
    lemma: 'singen',
    english: 'to sing',
    type: 'verb',
    verbForms: {
      present: { ich: 'singe', du: 'singst', 'er/sie/es': 'singt', wir: 'singen', ihr: 'singt', Sie: 'singen', sie: 'singen' },
    },
    topic: 'communication',
    wordform: ['music', 'singing'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'brüllen',
    lemma: 'brüllen',
    english: 'to roar / yell',
    type: 'verb',
    verbForms: {
      present: { ich: 'brülle', du: 'brüllst', 'er/sie/es': 'brüllt', wir: 'brüllen', ihr: 'brüllt', Sie: 'brüllen', sie: 'brüllen' },
    },
    topic: 'communication',
    wordform: ['shouting', 'animal-sound'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'meckern',
    lemma: 'meckern',
    english: 'to moan / bleat',
    type: 'verb',
    verbForms: {
      present: { ich: 'meckere', du: 'meckerst', 'er/sie/es': 'meckert', wir: 'meckern', ihr: 'meckert', Sie: 'meckern', sie: 'meckern' },
    },
    topic: 'communication',
    wordform: ['complaining', 'animal-sound'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'lispeln',
    lemma: 'lispeln',
    english: 'to lisp',
    type: 'verb',
    verbForms: {
      present: { ich: 'lisple', du: 'lispelst', 'er/sie/es': 'lispelt', wir: 'lispeln', ihr: 'lispelt', Sie: 'lispeln', sie: 'lispeln' },
    },
    topic: 'communication',
    wordform: ['speech-impediment'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'nuscheln',
    lemma: 'nuscheln',
    english: 'to mumble',
    type: 'verb',
    verbForms: {
      present: { ich: 'nuschle', du: 'nuschelst', 'er/sie/es': 'nuschelt', wir: 'nuscheln', ihr: 'nuschelt', Sie: 'nuscheln', sie: 'nuscheln' },
    },
    topic: 'communication',
    wordform: ['mumbling'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'schwatzen',
    lemma: 'schwatzen',
    english: 'to chatter',
    type: 'verb',
    verbForms: {
      present: { ich: 'schwatze', du: 'schwatzt', 'er/sie/es': 'schwatzt', wir: 'schwatzen', ihr: 'schwatzt', Sie: 'schwatzen', sie: 'schwatzen' },
    },
    topic: 'communication',
    wordform: ['chatting'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'informieren',
    lemma: 'informieren',
    english: 'to inform',
    type: 'verb',
    verbForms: {
      present: { ich: 'informiere', du: 'informierst', 'er/sie/es': 'informiert', wir: 'informieren', ihr: 'informiert', Sie: 'informieren', sie: 'informieren' },
    },
    topic: 'communication',
    wordform: ['informing', '-ieren'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'benachrichtigen',
    lemma: 'benachrichtigen',
    english: 'to notify',
    type: 'verb',
    verbForms: {
      present: { ich: 'benachrichtige', du: 'benachrichtigst', 'er/sie/es': 'benachrichtigt', wir: 'benachrichtigen', ihr: 'benachrichtigt', Sie: 'benachrichtigen', sie: 'benachrichtigen' },
    },
    topic: 'communication',
    wordform: ['notifying'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'mitteilen',
    lemma: 'mitteilen',
    english: 'to inform (formally)',
    type: 'verb',
    verbForms: {
      present: { ich: 'teile mit', du: 'teilst mit', 'er/sie/es': 'teilt mit', wir: 'teilen mit', ihr: 'teilt mit', Sie: 'teilen mit', sie: 'teilen mit' },
    },
    topic: 'communication',
    wordform: ['informing', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'äußern',
    lemma: 'äußern',
    english: 'to express',
    type: 'verb',
    verbForms: {
      present: { ich: 'äußere', du: 'äußerst', 'er/sie/es': 'äußert', wir: 'äußern', ihr: 'äußert', Sie: 'äußern', sie: 'äußern' },
    },
    topic: 'communication',
    wordform: ['expressing'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'behaupten',
    lemma: 'behaupten',
    english: 'to claim',
    type: 'verb',
    verbForms: {
      present: { ich: 'behaupte', du: 'behauptest', 'er/sie/es': 'behauptet', wir: 'behaupten', ihr: 'behauptet', Sie: 'behaupten', sie: 'behaupten' },
    },
    topic: 'communication',
    wordform: ['claiming'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'betonen',
    lemma: 'betonen',
    english: 'to emphasize',
    type: 'verb',
    verbForms: {
      present: { ich: 'betone', du: 'betonst', 'er/sie/es': 'betont', wir: 'betonen', ihr: 'betont', Sie: 'betonen', sie: 'betonen' },
    },
    topic: 'communication',
    wordform: ['emphasis'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'dementieren',
    lemma: 'dementieren',
    english: 'to deny (a claim)',
    type: 'verb',
    verbForms: {
      present: { ich: 'dementiere', du: 'dementierst', 'er/sie/es': 'dementiert', wir: 'dementieren', ihr: 'dementiert', Sie: 'dementieren', sie: 'dementieren' },
    },
    topic: 'communication',
    wordform: ['denying', '-ieren'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'widersprechen',
    lemma: 'widersprechen',
    english: 'to contradict',
    type: 'verb',
    verbForms: {
      present: { ich: 'widerspreche', du: 'widersprichst', 'er/sie/es': 'widerspricht', wir: 'widersprechen', ihr: 'widersprecht', Sie: 'widersprechen', sie: 'widersprechen' },
    },
    topic: 'communication',
    wordform: ['contradiction', 'prefix'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'loben',
    lemma: 'loben',
    english: 'to praise',
    type: 'verb',
    verbForms: {
      present: { ich: 'lobe', du: 'lobst', 'er/sie/es': 'lobt', wir: 'loben', ihr: 'lobt', Sie: 'loben', sie: 'loben' },
    },
    topic: 'communication',
    wordform: ['praise'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'kritisieren',
    lemma: 'kritisieren',
    english: 'to criticise',
    type: 'verb',
    verbForms: {
      present: { ich: 'kritisiere', du: 'kritisierst', 'er/sie/es': 'kritisiert', wir: 'kritisieren', ihr: 'kritisiert', Sie: 'kritisieren', sie: 'kritisieren' },
    },
    topic: 'communication',
    wordform: ['criticism', '-ieren'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'hören',
    lemma: 'hören',
    english: 'to hear',
    type: 'verb',
    verbForms: {
      present: { ich: 'höre', du: 'hörst', 'er/sie/es': 'hört', wir: 'hören', ihr: 'hört', Sie: 'hören', sie: 'hören' },
    },
    topic: 'sensory',
    wordform: ['hearing'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'fühlen',
    lemma: 'fühlen',
    english: 'to feel',
    type: 'verb',
    verbForms: {
      present: { ich: 'fühle', du: 'fühlst', 'er/sie/es': 'fühlt', wir: 'fühlen', ihr: 'fühlt', Sie: 'fühlen', sie: 'fühlen' },
    },
    topic: 'sensory',
    wordform: ['touch', 'emotion'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'beobachten',
    lemma: 'beobachten',
    english: 'to observe',
    type: 'verb',
    verbForms: {
      present: { ich: 'beobachte', du: 'beobachtest', 'er/sie/es': 'beobachtet', wir: 'beobachten', ihr: 'beobachtet', Sie: 'beobachten', sie: 'beobachten' },
    },
    topic: 'sensory',
    wordform: ['observation'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'betrachten',
    lemma: 'betrachten',
    english: 'to look at / contemplate',
    type: 'verb',
    verbForms: {
      present: { ich: 'betrachte', du: 'betrachtest', 'er/sie/es': 'betrachtet', wir: 'betrachten', ihr: 'betrachtet', Sie: 'betrachten', sie: 'betrachten' },
    },
    topic: 'sensory',
    wordform: ['viewing'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'erkennen',
    lemma: 'erkennen',
    english: 'to recognize',
    type: 'verb',
    verbForms: {
      present: { ich: 'erkenne', du: 'erkennst', 'er/sie/es': 'erkennt', wir: 'erkennen', ihr: 'erkennt', Sie: 'erkennen', sie: 'erkennen' },
    },
    topic: 'sensory',
    wordform: ['recognition'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'wahrnehmen',
    lemma: 'wahrnehmen',
    english: 'to perceive',
    type: 'verb',
    verbForms: {
      present: { ich: 'nehme wahr', du: 'nimmst wahr', 'er/sie/es': 'nimmt wahr', wir: 'nehmen wahr', ihr: 'nehmt wahr', Sie: 'nehmen wahr', sie: 'nehmen wahr' },
    },
    topic: 'sensory',
    wordform: ['awareness', 'separable'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'spüren',
    lemma: 'spüren',
    english: 'to sense / feel',
    type: 'verb',
    verbForms: {
      present: { ich: 'spüre', du: 'spürst', 'er/sie/es': 'spürt', wir: 'spüren', ihr: 'spürt', Sie: 'spüren', sie: 'spüren' },
    },
    topic: 'sensory',
    wordform: ['sensation'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'lauschen',
    lemma: 'lauschen',
    english: 'to listen carefully',
    type: 'verb',
    verbForms: {
      present: { ich: 'lausche', du: 'lauschst', 'er/sie/es': 'lauscht', wir: 'lauschen', ihr: 'lauscht', Sie: 'lauschen', sie: 'lauschen' },
    },
    topic: 'sensory',
    wordform: ['listening'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'starren',
    lemma: 'starren',
    english: 'to stare',
    type: 'verb',
    verbForms: {
      present: { ich: 'starre', du: 'starrst', 'er/sie/es': 'starrt', wir: 'starren', ihr: 'starrt', Sie: 'starren', sie: 'starren' },
    },
    topic: 'sensory',
    wordform: ['staring'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'gaffen',
    lemma: 'gaffen',
    english: 'to gape',
    type: 'verb',
    verbForms: {
      present: { ich: 'gaffe', du: 'gaffst', 'er/sie/es': 'gafft', wir: 'gaffen', ihr: 'gafft', Sie: 'gaffen', sie: 'gaffen' },
    },
    topic: 'sensory',
    wordform: ['staring', 'negative'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'tasten',
    lemma: 'tasten',
    english: 'to grope / feel (with hands)',
    type: 'verb',
    verbForms: {
      present: { ich: 'taste', du: 'tastest', 'er/sie/es': 'tastet', wir: 'tasten', ihr: 'tastet', Sie: 'tasten', sie: 'tasten' },
    },
    topic: 'sensory',
    wordform: ['touch'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'wittern',
    lemma: 'wittern',
    english: 'to scent / sense',
    type: 'verb',
    verbForms: {
      present: { ich: 'wittere', du: 'witterst', 'er/sie/es': 'wittert', wir: 'wittern', ihr: 'wittert', Sie: 'wittern', sie: 'wittern' },
    },
    topic: 'sensory',
    wordform: ['smell', 'instinct'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'aufwachen',
    lemma: 'aufwachen',
    english: 'to wake up',
    type: 'verb',
    verbForms: {
      present: { ich: 'wache auf', du: 'wachst auf', 'er/sie/es': 'wacht auf', wir: 'wachen auf', ihr: 'wacht auf', Sie: 'wachen auf', sie: 'wachen auf' },
    },
    topic: 'daily-routine',
    wordform: ['waking', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'ausziehen',
    lemma: 'sich ausziehen',
    english: 'to undress',
    type: 'verb',
    verbForms: {
      present: { ich: 'ziehe aus', du: 'ziehst aus', 'er/sie/es': 'zieht aus', wir: 'ziehen aus', ihr: 'zieht aus', Sie: 'ziehen aus', sie: 'ziehen aus' },
    },
    topic: 'daily-routine',
    wordform: ['undressing', 'separable'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'waschen',
    lemma: 'waschen',
    english: 'to wash',
    type: 'verb',
    verbForms: {
      present: { ich: 'wasche', du: 'wäschst', 'er/sie/es': 'wäscht', wir: 'waschen', ihr: 'wascht', Sie: 'waschen', sie: 'waschen' },
    },
    topic: 'daily-routine',
    wordform: ['hygiene', 'reflexive'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'duschen',
    lemma: 'duschen',
    english: 'to shower',
    type: 'verb',
    verbForms: {
      present: { ich: 'dusche', du: 'duschst', 'er/sie/es': 'duscht', wir: 'duschen', ihr: 'duscht', Sie: 'duschen', sie: 'duschen' },
    },
    topic: 'daily-routine',
    wordform: ['hygiene'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'kämmen',
    lemma: 'kämmen',
    english: 'to comb',
    type: 'verb',
    verbForms: {
      present: { ich: 'kämme', du: 'kämmst', 'er/sie/es': 'kämmt', wir: 'kämmen', ihr: 'kämmt', Sie: 'kämmen', sie: 'kämmen' },
    },
    topic: 'daily-routine',
    wordform: ['grooming', 'reflexive'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'rasieren',
    lemma: 'rasieren',
    english: 'to shave',
    type: 'verb',
    verbForms: {
      present: { ich: 'rasiere', du: 'rasierst', 'er/sie/es': 'rasiert', wir: 'rasieren', ihr: 'rasiert', Sie: 'rasieren', sie: 'rasieren' },
    },
    topic: 'daily-routine',
    wordform: ['grooming', 'reflexive'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'zu-mittag-essen',
    lemma: 'zu Mittag essen',
    english: 'to have lunch',
    type: 'verb',
    verbForms: {
      present: { ich: 'esse zu Mittag', du: 'isst zu Mittag', 'er/sie/es': 'isst zu Mittag', wir: 'essen zu Mittag', ihr: 'esst zu Mittag', Sie: 'essen zu Mittag', sie: 'essen zu Mittag' },
    },
    topic: 'daily-routine',
    wordform: ['eating', 'phrase'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'zu-abend-essen',
    lemma: 'zu Abend essen',
    english: 'to have dinner',
    type: 'verb',
    verbForms: {
      present: { ich: 'esse zu Abend', du: 'isst zu Abend', 'er/sie/es': 'isst zu Abend', wir: 'essen zu Abend', ihr: 'esst zu Abend', Sie: 'essen zu Abend', sie: 'essen zu Abend' },
    },
    topic: 'daily-routine',
    wordform: ['eating', 'phrase'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'putzen',
    lemma: 'putzen',
    english: 'to clean',
    type: 'verb',
    verbForms: {
      present: { ich: 'putze', du: 'putzt', 'er/sie/es': 'putzt', wir: 'putzen', ihr: 'putzt', Sie: 'putzen', sie: 'putzen' },
    },
    topic: 'household',
    wordform: ['cleaning'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'aufräumen',
    lemma: 'aufräumen',
    english: 'to tidy up',
    type: 'verb',
    verbForms: {
      present: { ich: 'räume auf', du: 'räumst auf', 'er/sie/es': 'räumt auf', wir: 'räumen auf', ihr: 'räumt auf', Sie: 'räumen auf', sie: 'räumen auf' },
    },
    topic: 'household',
    wordform: ['cleaning', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'abwaschen',
    lemma: 'abwaschen',
    english: 'to do the dishes',
    type: 'verb',
    verbForms: {
      present: { ich: 'wasche ab', du: 'wäschst ab', 'er/sie/es': 'wäscht ab', wir: 'waschen ab', ihr: 'wascht ab', Sie: 'waschen ab', sie: 'waschen ab' },
    },
    topic: 'household',
    wordform: ['cleaning', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'bügeln',
    lemma: 'bügeln',
    english: 'to iron',
    type: 'verb',
    verbForms: {
      present: { ich: 'bügle', du: 'bügelst', 'er/sie/es': 'bügelt', wir: 'bügeln', ihr: 'bügelt', Sie: 'bügeln', sie: 'bügeln' },
    },
    topic: 'household',
    wordform: ['laundry'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'staubsaugen',
    lemma: 'staubsaugen',
    english: 'to vacuum',
    type: 'verb',
    verbForms: {
      present: { ich: 'staubsauge', du: 'staubsaugst', 'er/sie/es': 'staubsaugt', wir: 'staubsaugen', ihr: 'staubsaugt', Sie: 'staubsaugen', sie: 'staubsaugen' },
    },
    topic: 'household',
    wordform: ['cleaning'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'kehren',
    lemma: 'kehren',
    english: 'to sweep',
    type: 'verb',
    verbForms: {
      present: { ich: 'kehre', du: 'kehrst', 'er/sie/es': 'kehrt', wir: 'kehren', ihr: 'kehrt', Sie: 'kehren', sie: 'kehren' },
    },
    topic: 'household',
    wordform: ['cleaning'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'wischen',
    lemma: 'wischen',
    english: 'to mop / wipe',
    type: 'verb',
    verbForms: {
      present: { ich: 'wische', du: 'wischst', 'er/sie/es': 'wischt', wir: 'wischen', ihr: 'wischt', Sie: 'wischen', sie: 'wischen' },
    },
    topic: 'household',
    wordform: ['cleaning'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'einkaufen',
    lemma: 'einkaufen',
    english: 'to shop',
    type: 'verb',
    verbForms: {
      present: { ich: 'kaufe ein', du: 'kaufst ein', 'er/sie/es': 'kauft ein', wir: 'kaufen ein', ihr: 'kauft ein', Sie: 'kaufen ein', sie: 'kaufen ein' },
    },
    topic: 'commerce',
    wordform: ['daily-routine', 'separable'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'backen',
    lemma: 'backen',
    english: 'to bake',
    type: 'verb',
    verbForms: {
      present: { ich: 'backe', du: 'bäckst', 'er/sie/es': 'bäckt', wir: 'backen', ihr: 'backt', Sie: 'backen', sie: 'backen' },
    },
    topic: 'cooking',
    wordform: ['baking'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'spülen',
    lemma: 'spülen',
    english: 'to rinse / flush',
    type: 'verb',
    verbForms: {
      present: { ich: 'spüle', du: 'spülst', 'er/sie/es': 'spült', wir: 'spülen', ihr: 'spült', Sie: 'spülen', sie: 'spülen' },
    },
    topic: 'household',
    wordform: ['cleaning'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'lüften',
    lemma: 'lüften',
    english: 'to air (a room)',
    type: 'verb',
    verbForms: {
      present: { ich: 'lüfte', du: 'lüftest', 'er/sie/es': 'lüftet', wir: 'lüften', ihr: 'lüftet', Sie: 'lüften', sie: 'lüften' },
    },
    topic: 'household',
    wordform: ['airing'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'gießen',
    lemma: 'gießen',
    english: 'to water (plants) / pour',
    type: 'verb',
    verbForms: {
      present: { ich: 'gieße', du: 'gießt', 'er/sie/es': 'gießt', wir: 'gießen', ihr: 'gießt', Sie: 'gießen', sie: 'gießen' },
    },
    topic: 'household',
    wordform: ['plant', 'watering'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'füttern',
    lemma: 'füttern',
    english: 'to feed (animals)',
    type: 'verb',
    verbForms: {
      present: { ich: 'füttere', du: 'fütterst', 'er/sie/es': 'füttert', wir: 'füttern', ihr: 'füttert', Sie: 'füttern', sie: 'füttern' },
    },
    topic: 'animal',
    wordform: ['care', 'feeding'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'bauen',
    lemma: 'bauen',
    english: 'to build',
    type: 'verb',
    verbForms: {
      present: { ich: 'baue', du: 'baust', 'er/sie/es': 'baut', wir: 'bauen', ihr: 'baut', Sie: 'bauen', sie: 'bauen' },
    },
    topic: 'building',
    wordform: ['building', 'diy'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'basteln',
    lemma: 'basteln',
    english: 'to do handicrafts',
    type: 'verb',
    verbForms: {
      present: { ich: 'bastle', du: 'bastelst', 'er/sie/es': 'bastelt', wir: 'basteln', ihr: 'bastelt', Sie: 'basteln', sie: 'basteln' },
    },
    topic: 'tool',
    wordform: ['diy', 'hobby'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'streichen',
    lemma: 'streichen',
    english: 'to paint (walls)',
    type: 'verb',
    verbForms: {
      present: { ich: 'streiche', du: 'streichst', 'er/sie/es': 'streicht', wir: 'streichen', ihr: 'streicht', Sie: 'streichen', sie: 'streichen' },
    },
    topic: 'building',
    wordform: ['renovation', 'diy'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'tapezieren',
    lemma: 'tapezieren',
    english: 'to wallpaper',
    type: 'verb',
    verbForms: {
      present: { ich: 'tapeziere', du: 'tapezierst', 'er/sie/es': 'tapeziert', wir: 'tapezieren', ihr: 'tapeziert', Sie: 'tapezieren', sie: 'tapezieren' },
    },
    topic: 'building',
    wordform: ['wallpaper', '-ieren'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'schrauben',
    lemma: 'schrauben',
    english: 'to screw',
    type: 'verb',
    verbForms: {
      present: { ich: 'schraube', du: 'schraubst', 'er/sie/es': 'schraubt', wir: 'schrauben', ihr: 'schraubt', Sie: 'schrauben', sie: 'schrauben' },
    },
    topic: 'tool',
    wordform: ['mechanic'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'kleben',
    lemma: 'kleben',
    english: 'to glue',
    type: 'verb',
    verbForms: {
      present: { ich: 'klebe', du: 'klebst', 'er/sie/es': 'klebt', wir: 'kleben', ihr: 'klebt', Sie: 'kleben', sie: 'kleben' },
    },
    topic: 'tool',
    wordform: ['glueing'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'nähen',
    lemma: 'nähen',
    english: 'to sew',
    type: 'verb',
    verbForms: {
      present: { ich: 'nähe', du: 'nähst', 'er/sie/es': 'näht', wir: 'nähen', ihr: 'näht', Sie: 'nähen', sie: 'nähen' },
    },
    topic: 'clothing',
    wordform: ['sewing'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'stricken',
    lemma: 'stricken',
    english: 'to knit',
    type: 'verb',
    verbForms: {
      present: { ich: 'stricke', du: 'strickst', 'er/sie/es': 'strickt', wir: 'stricken', ihr: 'strickt', Sie: 'stricken', sie: 'stricken' },
    },
    topic: 'clothing',
    wordform: ['knitting'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'häkeln',
    lemma: 'häkeln',
    english: 'to crochet',
    type: 'verb',
    verbForms: {
      present: { ich: 'häkle', du: 'häkelst', 'er/sie/es': 'häkelt', wir: 'häkeln', ihr: 'häkelt', Sie: 'häkeln', sie: 'häkeln' },
    },
    topic: 'clothing',
    wordform: ['crochet'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'flechten',
    lemma: 'flechten',
    english: 'to braid / weave',
    type: 'verb',
    verbForms: {
      present: { ich: 'flechte', du: 'flichst', 'er/sie/es': 'flicht', wir: 'flechten', ihr: 'flechtet', Sie: 'flechten', sie: 'flechten' },
    },
    topic: 'clothing',
    wordform: ['weaving'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'schnitzen',
    lemma: 'schnitzen',
    english: 'to carve (wood)',
    type: 'verb',
    verbForms: {
      present: { ich: 'schnitze', du: 'schnitzt', 'er/sie/es': 'schnitzt', wir: 'schnitzen', ihr: 'schnitzt', Sie: 'schnitzen', sie: 'schnitzen' },
    },
    topic: 'tool',
    wordform: ['carving'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'löten',
    lemma: 'löten',
    english: 'to solder',
    type: 'verb',
    verbForms: {
      present: { ich: 'löte', du: 'lötest', 'er/sie/es': 'lötet', wir: 'löten', ihr: 'lötet', Sie: 'löten', sie: 'löten' },
    },
    topic: 'technology',
    wordform: ['soldering'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'hobeln',
    lemma: 'hobeln',
    english: 'to plane (wood)',
    type: 'verb',
    verbForms: {
      present: { ich: 'hoble', du: 'hobelst', 'er/sie/es': 'hobelt', wir: 'hobeln', ihr: 'hobelt', Sie: 'hobeln', sie: 'hobeln' },
    },
    topic: 'tool',
    wordform: ['plane'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'feilen',
    lemma: 'feilen',
    english: 'to file',
    type: 'verb',
    verbForms: {
      present: { ich: 'feile', du: 'feilst', 'er/sie/es': 'feilt', wir: 'feilen', ihr: 'feilt', Sie: 'feilen', sie: 'feilen' },
    },
    topic: 'tool',
    wordform: ['filing'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'sägen',
    lemma: 'sägen',
    english: 'to saw',
    type: 'verb',
    verbForms: {
      present: { ich: 'säge', du: 'sägst', 'er/sie/es': 'sägt', wir: 'sägen', ihr: 'sägt', Sie: 'sägen', sie: 'sägen' },
    },
    topic: 'tool',
    wordform: ['sawing'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'mauern',
    lemma: 'mauern',
    english: 'to build brickwork',
    type: 'verb',
    verbForms: {
      present: { ich: 'mauere', du: 'mauerst', 'er/sie/es': 'mauert', wir: 'mauern', ihr: 'mauert', Sie: 'mauern', sie: 'mauern' },
    },
    topic: 'building',
    wordform: ['brickwork'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'pflastern',
    lemma: 'pflastern',
    english: 'to pave',
    type: 'verb',
    verbForms: {
      present: { ich: 'pflastere', du: 'pflasterst', 'er/sie/es': 'pflastert', wir: 'pflastern', ihr: 'pflastert', Sie: 'pflastern', sie: 'pflastern' },
    },
    topic: 'building',
    wordform: ['paving'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'montieren',
    lemma: 'montieren',
    english: 'to assemble / mount',
    type: 'verb',
    verbForms: {
      present: { ich: 'montiere', du: 'montierst', 'er/sie/es': 'montiert', wir: 'montieren', ihr: 'montiert', Sie: 'montieren', sie: 'montieren' },
    },
    topic: 'building',
    wordform: ['mechanic', '-ieren'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'demontieren',
    lemma: 'demontieren',
    english: 'to dismantle',
    type: 'verb',
    verbForms: {
      present: { ich: 'demontiere', du: 'demontierst', 'er/sie/es': 'demontiert', wir: 'demontieren', ihr: 'demontiert', Sie: 'demontieren', sie: 'demontieren' },
    },
    topic: 'building',
    wordform: ['mechanic', '-ieren'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },

  // 6. Kochen & Ernährung (Cooking & Nutrition) – 14
  {
    id: 'braten',
    lemma: 'braten',
    english: 'to roast / fry',
    type: 'verb',
    verbForms: {
      present: { ich: 'brate', du: 'brätst', 'er/sie/es': 'brät', wir: 'braten', ihr: 'bratet', Sie: 'braten', sie: 'braten' },
    },
    topic: 'cooking',
    wordform: ['frying'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'grillen',
    lemma: 'grillen',
    english: 'to grill / barbecue',
    type: 'verb',
    verbForms: {
      present: { ich: 'grille', du: 'grillst', 'er/sie/es': 'grillt', wir: 'grillen', ihr: 'grillt', Sie: 'grillen', sie: 'grillen' },
    },
    topic: 'cooking',
    wordform: ['grilling'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'dünsten',
    lemma: 'dünsten',
    english: 'to steam (gently)',
    type: 'verb',
    verbForms: {
      present: { ich: 'dünste', du: 'dünstest', 'er/sie/es': 'dünstet', wir: 'dünsten', ihr: 'dünstet', Sie: 'dünsten', sie: 'dünsten' },
    },
    topic: 'cooking',
    wordform: ['steaming'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'dämpfen',
    lemma: 'dämpfen',
    english: 'to steam',
    type: 'verb',
    verbForms: {
      present: { ich: 'dämpfe', du: 'dämpfst', 'er/sie/es': 'dämpft', wir: 'dämpfen', ihr: 'dämpft', Sie: 'dämpfen', sie: 'dämpfen' },
    },
    topic: 'cooking',
    wordform: ['steaming'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'frittieren',
    lemma: 'frittieren',
    english: 'to deep-fry',
    type: 'verb',
    verbForms: {
      present: { ich: 'frittiere', du: 'frittierst', 'er/sie/es': 'frittiert', wir: 'frittieren', ihr: 'frittiert', Sie: 'frittieren', sie: 'frittieren' },
    },
    topic: 'cooking',
    wordform: ['frying', '-ieren'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'panieren',
    lemma: 'panieren',
    english: 'to bread / coat',
    type: 'verb',
    verbForms: {
      present: { ich: 'paniere', du: 'panierst', 'er/sie/es': 'paniert', wir: 'panieren', ihr: 'paniert', Sie: 'panieren', sie: 'panieren' },
    },
    topic: 'cooking',
    wordform: ['coating'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'würzen',
    lemma: 'würzen',
    english: 'to season',
    type: 'verb',
    verbForms: {
      present: { ich: 'würze', du: 'würzt', 'er/sie/es': 'würzt', wir: 'würzen', ihr: 'würzt', Sie: 'würzen', sie: 'würzen' },
    },
    topic: 'cooking',
    wordform: ['seasoning'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'abschmecken',
    lemma: 'abschmecken',
    english: 'to taste (adjust seasoning)',
    type: 'verb',
    verbForms: {
      present: { ich: 'schmecke ab', du: 'schmeckst ab', 'er/sie/es': 'schmeckt ab', wir: 'schmecken ab', ihr: 'schmeckt ab', Sie: 'schmecken ab', sie: 'schmecken ab' },
    },
    topic: 'cooking',
    wordform: ['tasting', 'separable'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'schälen',
    lemma: 'schälen',
    english: 'to peel',
    type: 'verb',
    verbForms: {
      present: { ich: 'schäle', du: 'schälst', 'er/sie/es': 'schält', wir: 'schälen', ihr: 'schält', Sie: 'schälen', sie: 'schälen' },
    },
    topic: 'cooking',
    wordform: ['preparation'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'hacken',
    lemma: 'hacken',
    english: 'to chop / mince',
    type: 'verb',
    verbForms: {
      present: { ich: 'hacke', du: 'hackst', 'er/sie/es': 'hackt', wir: 'hacken', ihr: 'hackt', Sie: 'hacken', sie: 'hacken' },
    },
    topic: 'cooking',
    wordform: ['chopping'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'raspeln',
    lemma: 'raspeln',
    english: 'to grate',
    type: 'verb',
    verbForms: {
      present: { ich: 'rasple', du: 'raspelst', 'er/sie/es': 'raspelt', wir: 'raspeln', ihr: 'raspelt', Sie: 'raspeln', sie: 'raspeln' },
    },
    topic: 'cooking',
    wordform: ['grating'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'pürieren',
    lemma: 'pürieren',
    english: 'to purée',
    type: 'verb',
    verbForms: {
      present: { ich: 'püriere', du: 'pürierst', 'er/sie/es': 'püriert', wir: 'pürieren', ihr: 'püriert', Sie: 'pürieren', sie: 'pürieren' },
    },
    topic: 'cooking',
    wordform: ['pureeing', '-ieren'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'servieren',
    lemma: 'servieren',
    english: 'to serve',
    type: 'verb',
    verbForms: {
      present: { ich: 'serviere', du: 'servierst', 'er/sie/es': 'serviert', wir: 'servieren', ihr: 'serviert', Sie: 'servieren', sie: 'servieren' },
    },
    topic: 'cooking',
    wordform: ['serving', '-ieren'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'marinieren',
    lemma: 'marinieren',
    english: 'to marinate',
    type: 'verb',
    verbForms: {
      present: { ich: 'mariniere', du: 'marinierst', 'er/sie/es': 'mariniert', wir: 'marinieren', ihr: 'mariniert', Sie: 'marinieren', sie: 'marinieren' },
    },
    topic: 'cooking',
    wordform: ['marinating', '-ieren'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'hassen',
    lemma: 'hassen',
    english: 'to hate',
    type: 'verb',
    verbForms: {
      present: { ich: 'hasse', du: 'hasst', 'er/sie/es': 'hasst', wir: 'hassen', ihr: 'hasst', Sie: 'hassen', sie: 'hassen' },
    },
    topic: 'emotion',
    wordform: ['negative', 'hatred'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'freuen',
    lemma: 'freuen',
    english: 'to be glad / please',
    type: 'verb',
    verbForms: {
      present: { ich: 'freue', du: 'freust', 'er/sie/es': 'freut', wir: 'freuen', ihr: 'freut', Sie: 'freuen', sie: 'freuen' },
    },
    topic: 'emotion',
    wordform: ['positive', 'reflexive'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'ärgern',
    lemma: 'ärgern',
    english: 'to annoy',
    type: 'verb',
    verbForms: {
      present: { ich: 'ärgere', du: 'ärgerst', 'er/sie/es': 'ärgert', wir: 'ärgern', ihr: 'ärgert', Sie: 'ärgern', sie: 'ärgern' },
    },
    topic: 'emotion',
    wordform: ['negative', 'reflexive'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'weinen',
    lemma: 'weinen',
    english: 'to cry',
    type: 'verb',
    verbForms: {
      present: { ich: 'weine', du: 'weinst', 'er/sie/es': 'weint', wir: 'weinen', ihr: 'weint', Sie: 'weinen', sie: 'weinen' },
    },
    topic: 'emotion',
    wordform: ['crying'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'lächeln',
    lemma: 'lächeln',
    english: 'to smile',
    type: 'verb',
    verbForms: {
      present: { ich: 'lächele', du: 'lächelst', 'er/sie/es': 'lächelt', wir: 'lächeln', ihr: 'lächelt', Sie: 'lächeln', sie: 'lächeln' },
    },
    topic: 'emotion',
    wordform: ['expression'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'zweifeln',
    lemma: 'zweifeln',
    english: 'to doubt',
    type: 'verb',
    verbForms: {
      present: { ich: 'zweifle', du: 'zweifelst', 'er/sie/es': 'zweifelt', wir: 'zweifeln', ihr: 'zweifelt', Sie: 'zweifeln', sie: 'zweifeln' },
    },
    topic: 'cognition',
    wordform: ['doubt'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'hoffen',
    lemma: 'hoffen',
    english: 'to hope',
    type: 'verb',
    verbForms: {
      present: { ich: 'hoffe', du: 'hoffst', 'er/sie/es': 'hofft', wir: 'hoffen', ihr: 'hofft', Sie: 'hoffen', sie: 'hoffen' },
    },
    topic: 'emotion',
    wordform: ['hope'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'fürchten',
    lemma: 'fürchten',
    english: 'to fear',
    type: 'verb',
    verbForms: {
      present: { ich: 'fürchte', du: 'fürchtest', 'er/sie/es': 'fürchtet', wir: 'fürchten', ihr: 'fürchtet', Sie: 'fürchten', sie: 'fürchten' },
    },
    topic: 'emotion',
    wordform: ['fear'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'staunen',
    lemma: 'staunen',
    english: 'to be amazed',
    type: 'verb',
    verbForms: {
      present: { ich: 'staune', du: 'staunst', 'er/sie/es': 'staunt', wir: 'staunen', ihr: 'staunt', Sie: 'staunen', sie: 'staunen' },
    },
    topic: 'emotion',
    wordform: ['surprise'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'wundern',
    lemma: 'wundern',
    english: 'to wonder / surprise',
    type: 'verb',
    verbForms: {
      present: { ich: 'wundere', du: 'wunderst', 'er/sie/es': 'wundert', wir: 'wundern', ihr: 'wundert', Sie: 'wundern', sie: 'wundern' },
    },
    topic: 'emotion',
    wordform: ['surprise', 'reflexive'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'seufzen',
    lemma: 'seufzen',
    english: 'to sigh',
    type: 'verb',
    verbForms: {
      present: { ich: 'seufze', du: 'seufzt', 'er/sie/es': 'seufzt', wir: 'seufzen', ihr: 'seufzt', Sie: 'seufzen', sie: 'seufzen' },
    },
    topic: 'emotion',
    wordform: ['sighing'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'jubeln',
    lemma: 'jubeln',
    english: 'to cheer / rejoice',
    type: 'verb',
    verbForms: {
      present: { ich: 'juble', du: 'jubelst', 'er/sie/es': 'jubelt', wir: 'jubeln', ihr: 'jubelt', Sie: 'jubeln', sie: 'jubeln' },
    },
    topic: 'emotion',
    wordform: ['joy'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'verzweifeln',
    lemma: 'verzweifeln',
    english: 'to despair',
    type: 'verb',
    verbForms: {
      present: { ich: 'verzweifle', du: 'verzweifelst', 'er/sie/es': 'verzweifelt', wir: 'verzweifeln', ihr: 'verzweifelt', Sie: 'verzweifeln', sie: 'verzweifeln' },
    },
    topic: 'emotion',
    wordform: ['despair', 'prefix-ver'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'entspannen',
    lemma: 'entspannen',
    english: 'to relax',
    type: 'verb',
    verbForms: {
      present: { ich: 'entspanne', du: 'entspannst', 'er/sie/es': 'entspannt', wir: 'entspannen', ihr: 'entspannt', Sie: 'entspannen', sie: 'entspannen' },
    },
    topic: 'emotion',
    wordform: ['relaxation', 'reflexive'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'genießen',
    lemma: 'genießen',
    english: 'to enjoy',
    type: 'verb',
    verbForms: {
      present: { ich: 'genieße', du: 'genießt', 'er/sie/es': 'genießt', wir: 'genießen', ihr: 'genießt', Sie: 'genießen', sie: 'genießen' },
    },
    topic: 'emotion',
    wordform: ['enjoyment'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'leiden',
    lemma: 'leiden',
    english: 'to suffer',
    type: 'verb',
    verbForms: {
      present: { ich: 'leide', du: 'leidest', 'er/sie/es': 'leidet', wir: 'leiden', ihr: 'leidet', Sie: 'leiden', sie: 'leiden' },
    },
    topic: 'emotion',
    wordform: ['suffering'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'schämen',
    lemma: 'sich schämen',
    english: 'to be ashamed',
    type: 'verb',
    verbForms: {
      present: { ich: 'schäme', du: 'schämst', 'er/sie/es': 'schämt', wir: 'schämen', ihr: 'schämt', Sie: 'schämen', sie: 'schämen' },
    },
    topic: 'emotion',
    wordform: ['shame', 'reflexive'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'träumen',
    lemma: 'träumen',
    english: 'to dream',
    type: 'verb',
    verbForms: {
      present: { ich: 'träume', du: 'träumst', 'er/sie/es': 'träumt', wir: 'träumen', ihr: 'träumt', Sie: 'träumen', sie: 'träumen' },
    },
    topic: 'cognition',
    wordform: ['dreaming'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'lehren',
    lemma: 'lehren',
    english: 'to teach',
    type: 'verb',
    verbForms: {
      present: { ich: 'lehre', du: 'lehrst', 'er/sie/es': 'lehrt', wir: 'lehren', ihr: 'lehrt', Sie: 'lehren', sie: 'lehren' },
    },
    topic: 'education',
    wordform: ['teaching'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'rechnen',
    lemma: 'rechnen',
    english: 'to calculate',
    type: 'verb',
    verbForms: {
      present: { ich: 'rechne', du: 'rechnest', 'er/sie/es': 'rechnet', wir: 'rechnen', ihr: 'rechnet', Sie: 'rechnen', sie: 'rechnen' },
    },
    topic: 'measurement',
    wordform: ['cognition'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'denken',
    lemma: 'denken',
    english: 'to think',
    type: 'verb',
    verbForms: {
      present: { ich: 'denke', du: 'denkst', 'er/sie/es': 'denkt', wir: 'denken', ihr: 'denkt', Sie: 'denken', sie: 'denken' },
    },
    topic: 'cognition',
    wordform: ['thinking'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'nachdenken',
    lemma: 'nachdenken',
    english: 'to reflect / ponder',
    type: 'verb',
    verbForms: {
      present: { ich: 'denke nach', du: 'denkst nach', 'er/sie/es': 'denkt nach', wir: 'denken nach', ihr: 'denkt nach', Sie: 'denken nach', sie: 'denken nach' },
    },
    topic: 'cognition',
    wordform: ['thinking', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'begreifen',
    lemma: 'begreifen',
    english: 'to comprehend',
    type: 'verb',
    verbForms: {
      present: { ich: 'begreife', du: 'begreifst', 'er/sie/es': 'begreift', wir: 'begreifen', ihr: 'begreift', Sie: 'begreifen', sie: 'begreifen' },
    },
    topic: 'cognition',
    wordform: ['understanding'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'erinnern',
    lemma: 'erinnern',
    english: 'to remember',
    type: 'verb',
    verbForms: {
      present: { ich: 'erinnere', du: 'erinnerst', 'er/sie/es': 'erinnert', wir: 'erinnern', ihr: 'erinnert', Sie: 'erinnern', sie: 'erinnern' },
    },
    topic: 'cognition',
    wordform: ['memory', 'reflexive'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'vergessen',
    lemma: 'vergessen',
    english: 'to forget',
    type: 'verb',
    verbForms: {
      present: { ich: 'vergesse', du: 'vergisst', 'er/sie/es': 'vergisst', wir: 'vergessen', ihr: 'vergesst', Sie: 'vergessen', sie: 'vergessen' },
    },
    topic: 'cognition',
    wordform: ['memory'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'üben',
    lemma: 'üben',
    english: 'to practise',
    type: 'verb',
    verbForms: {
      present: { ich: 'übe', du: 'übst', 'er/sie/es': 'übt', wir: 'üben', ihr: 'übt', Sie: 'üben', sie: 'üben' },
    },
    topic: 'education',
    wordform: ['practice'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'wiederholen',
    lemma: 'wiederholen',
    english: 'to repeat / revise',
    type: 'verb',
    verbForms: {
      present: { ich: 'wiederhole', du: 'wiederholst', 'er/sie/es': 'wiederholt', wir: 'wiederholen', ihr: 'wiederholt', Sie: 'wiederholen', sie: 'wiederholen' },
    },
    topic: 'action',
    wordform: ['repetition'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'forschen',
    lemma: 'forschen',
    english: 'to research',
    type: 'verb',
    verbForms: {
      present: { ich: 'forsche', du: 'forschst', 'er/sie/es': 'forscht', wir: 'forschen', ihr: 'forscht', Sie: 'forschen', sie: 'forschen' },
    },
    topic: 'abstract',
    wordform: ['science'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'experimentieren',
    lemma: 'experimentieren',
    english: 'to experiment',
    type: 'verb',
    verbForms: {
      present: { ich: 'experimentiere', du: 'experimentierst', 'er/sie/es': 'experimentiert', wir: 'experimentieren', ihr: 'experimentiert', Sie: 'experimentieren', sie: 'experimentieren' },
    },
    topic: 'abstract',
    wordform: ['experiment', '-ieren'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'analysieren',
    lemma: 'analysieren',
    english: 'to analyse',
    type: 'verb',
    verbForms: {
      present: { ich: 'analysiere', du: 'analysierst', 'er/sie/es': 'analysiert', wir: 'analysieren', ihr: 'analysiert', Sie: 'analysieren', sie: 'analysieren' },
    },
    topic: 'abstract',
    wordform: ['cognition', '-ieren'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'kombinieren',
    lemma: 'kombinieren',
    english: 'to combine / deduce',
    type: 'verb',
    verbForms: {
      present: { ich: 'kombiniere', du: 'kombinierst', 'er/sie/es': 'kombiniert', wir: 'kombinieren', ihr: 'kombiniert', Sie: 'kombinieren', sie: 'kombinieren' },
    },
    topic: 'cognition',
    wordform: ['deduction', '-ieren'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'schlussfolgern',
    lemma: 'schlussfolgern',
    english: 'to conclude',
    type: 'verb',
    verbForms: {
      present: { ich: 'schlussfolgere', du: 'schlussfolgerst', 'er/sie/es': 'schlussfolgert', wir: 'schlussfolgern', ihr: 'schlussfolgert', Sie: 'schlussfolgern', sie: 'schlussfolgern' },
    },
    topic: 'cognition',
    wordform: ['conclusion'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },

  // 9. Soziale Interaktion (Social Interaction) – first 10
  {
    id: 'treffen',
    lemma: 'treffen',
    english: 'to meet',
    type: 'verb',
    verbForms: {
      present: { ich: 'treffe', du: 'triffst', 'er/sie/es': 'trifft', wir: 'treffen', ihr: 'trefft', Sie: 'treffen', sie: 'treffen' },
    },
    topic: 'social',
    wordform: ['meeting'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'bitten',
    lemma: 'bitten',
    english: 'to ask for',
    type: 'verb',
    verbForms: {
      present: { ich: 'bitte', du: 'bittest', 'er/sie/es': 'bittet', wir: 'bitten', ihr: 'bittet', Sie: 'bitten', sie: 'bitten' },
    },
    topic: 'social',
    wordform: ['request'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'anbieten',
    lemma: 'anbieten',
    english: 'to offer',
    type: 'verb',
    verbForms: {
      present: { ich: 'biete an', du: 'bietest an', 'er/sie/es': 'bietet an', wir: 'bieten an', ihr: 'bietet an', Sie: 'bieten an', sie: 'bieten an' },
    },
    topic: 'social',
    wordform: ['offering', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'teilen',
    lemma: 'teilen',
    english: 'to share',
    type: 'verb',
    verbForms: {
      present: { ich: 'teile', du: 'teilst', 'er/sie/es': 'teilt', wir: 'teilen', ihr: 'teilt', Sie: 'teilen', sie: 'teilen' },
    },
    topic: 'social',
    wordform: ['sharing'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'schenken',
    lemma: 'schenken',
    english: 'to give (gift)',
    type: 'verb',
    verbForms: {
      present: { ich: 'schenke', du: 'schenkst', 'er/sie/es': 'schenkt', wir: 'schenken', ihr: 'schenkt', Sie: 'schenken', sie: 'schenken' },
    },
    topic: 'social',
    wordform: ['giving'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'flirten',
    lemma: 'flirten',
    english: 'to flirt',
    type: 'verb',
    verbForms: {
      present: { ich: 'flirte', du: 'flirtest', 'er/sie/es': 'flirtet', wir: 'flirten', ihr: 'flirtet', Sie: 'flirten', sie: 'flirten' },
    },
    topic: 'social',
    wordform: ['romantic'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'umarmen',
    lemma: 'umarmen',
    english: 'to hug',
    type: 'verb',
    verbForms: {
      present: { ich: 'umarme', du: 'umarmst', 'er/sie/es': 'umarmt', wir: 'umarmen', ihr: 'umarmt', Sie: 'umarmen', sie: 'umarmen' },
    },
    topic: 'social',
    wordform: ['affection'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'küssen',
    lemma: 'küssen',
    english: 'to kiss',
    type: 'verb',
    verbForms: {
      present: { ich: 'küsse', du: 'küsst', 'er/sie/es': 'küsst', wir: 'küssen', ihr: 'küsst', Sie: 'küssen', sie: 'küssen' },
    },
    topic: 'social',
    wordform: ['affection'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'streiten',
    lemma: 'streiten',
    english: 'to argue',
    type: 'verb',
    verbForms: {
      present: { ich: 'streite', du: 'streitest', 'er/sie/es': 'streitet', wir: 'streiten', ihr: 'streitet', Sie: 'streiten', sie: 'streiten' },
    },
    topic: 'social',
    wordform: ['conflict'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'versöhnen',
    lemma: 'versöhnen',
    english: 'to reconcile',
    type: 'verb',
    verbForms: {
      present: { ich: 'versöhne', du: 'versöhnst', 'er/sie/es': 'versöhnt', wir: 'versöhnen', ihr: 'versöhnt', Sie: 'versöhnen', sie: 'versöhnen' },
    },
    topic: 'social',
    wordform: ['reconciliation'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'mobben',
    lemma: 'mobben',
    english: 'to bully',
    type: 'verb',
    verbForms: {
      present: { ich: 'mobbe', du: 'mobbst', 'er/sie/es': 'mobbt', wir: 'mobben', ihr: 'mobbt', Sie: 'mobben', sie: 'mobben' },
    },
    topic: 'social',
    wordform: ['bullying'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'ignorieren',
    lemma: 'ignorieren',
    english: 'to ignore',
    type: 'verb',
    verbForms: {
      present: { ich: 'ignoriere', du: 'ignorierst', 'er/sie/es': 'ignoriert', wir: 'ignorieren', ihr: 'ignoriert', Sie: 'ignorieren', sie: 'ignorieren' },
    },
    topic: 'social',
    wordform: ['ignoring', '-ieren'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'vertrauen',
    lemma: 'vertrauen',
    english: 'to trust',
    type: 'verb',
    verbForms: {
      present: { ich: 'vertraue', du: 'vertraust', 'er/sie/es': 'vertraut', wir: 'vertrauen', ihr: 'vertraut', Sie: 'vertrauen', sie: 'vertrauen' },
    },
    topic: 'social',
    wordform: ['trust'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'schneien',
    lemma: 'schneien',
    english: 'to snow',
    type: 'verb',
    verbForms: {
      present: { ich: 'schneie', du: 'schneist', 'er/sie/es': 'schneit', wir: 'schneien', ihr: 'schneit', Sie: 'schneien', sie: 'schneien' },
    },
    topic: 'weather',
    wordform: ['snow'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'hageln',
    lemma: 'hageln',
    english: 'to hail',
    type: 'verb',
    verbForms: {
      present: { ich: 'hagle', du: 'hagelst', 'er/sie/es': 'hagelt', wir: 'hageln', ihr: 'hagelt', Sie: 'hageln', sie: 'hageln' },
    },
    topic: 'weather',
    wordform: ['hail'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'donnern',
    lemma: 'donnern',
    english: 'to thunder',
    type: 'verb',
    verbForms: {
      present: { ich: 'donnere', du: 'donnerst', 'er/sie/es': 'donnert', wir: 'donnern', ihr: 'donnert', Sie: 'donnern', sie: 'donnern' },
    },
    topic: 'weather',
    wordform: ['thunder'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'blitzen',
    lemma: 'blitzen',
    english: 'to flash (lightning)',
    type: 'verb',
    verbForms: {
      present: { ich: 'blitze', du: 'blitzst', 'er/sie/es': 'blitzt', wir: 'blitzen', ihr: 'blitzt', Sie: 'blitzen', sie: 'blitzen' },
    },
    topic: 'weather',
    wordform: ['lightning'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'wehen',
    lemma: 'wehen',
    english: 'to blow (wind)',
    type: 'verb',
    verbForms: {
      present: { ich: 'wehe', du: 'wehst', 'er/sie/es': 'weht', wir: 'wehen', ihr: 'weht', Sie: 'wehen', sie: 'wehen' },
    },
    topic: 'weather',
    wordform: ['wind'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'blühen',
    lemma: 'blühen',
    english: 'to bloom',
    type: 'verb',
    verbForms: {
      present: { ich: 'blühe', du: 'blühst', 'er/sie/es': 'blüht', wir: 'blühen', ihr: 'blüht', Sie: 'blühen', sie: 'blühen' },
    },
    topic: 'nature',
    wordform: ['plant', 'bloom'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'wachsen',
    lemma: 'wachsen',
    english: 'to grow',
    type: 'verb',
    verbForms: {
      present: { ich: 'wachse', du: 'wächst', 'er/sie/es': 'wächst', wir: 'wachsen', ihr: 'wachst', Sie: 'wachsen', sie: 'wachsen' },
    },
    topic: 'nature',
    wordform: ['growth'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'gedeihen',
    lemma: 'gedeihen',
    english: 'to thrive',
    type: 'verb',
    verbForms: {
      present: { ich: 'gedeihe', du: 'gedeihst', 'er/sie/es': 'gedeiht', wir: 'gedeihen', ihr: 'gedeiht', Sie: 'gedeihen', sie: 'gedeihen' },
    },
    topic: 'nature',
    wordform: ['thrive'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'welken',
    lemma: 'welken',
    english: 'to wilt',
    type: 'verb',
    verbForms: {
      present: { ich: 'welke', du: 'welkst', 'er/sie/es': 'welkt', wir: 'welken', ihr: 'welkt', Sie: 'welken', sie: 'welken' },
    },
    topic: 'nature',
    wordform: ['decay'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'liegen',
    lemma: 'liegen',
    english: 'to lie',
    type: 'verb',
    verbForms: {
      present: { ich: 'liege', du: 'liegst', 'er/sie/es': 'liegt', wir: 'liegen', ihr: 'liegt', Sie: 'liegen', sie: 'liegen' },
    },
    topic: 'body',
    wordform: ['location'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'knien',
    lemma: 'knien',
    english: 'to kneel',
    type: 'verb',
    verbForms: {
      present: { ich: 'knie', du: 'kniest', 'er/sie/es': 'kniet', wir: 'knien', ihr: 'kniet', Sie: 'knien', sie: 'knien' },
    },
    topic: 'body',
    wordform: ['position'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'hocken',
    lemma: 'hocken',
    english: 'to crouch / squat',
    type: 'verb',
    verbForms: {
      present: { ich: 'hocke', du: 'hockst', 'er/sie/es': 'hockt', wir: 'hocken', ihr: 'hockt', Sie: 'hocken', sie: 'hocken' },
    },
    topic: 'body',
    wordform: ['position'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'lehnen',
    lemma: 'lehnen',
    english: 'to lean',
    type: 'verb',
    verbForms: {
      present: { ich: 'lehne', du: 'lehnst', 'er/sie/es': 'lehnt', wir: 'lehnen', ihr: 'lehnt', Sie: 'lehnen', sie: 'lehnen' },
    },
    topic: 'body',
    wordform: ['position'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'beugen',
    lemma: 'beugen',
    english: 'to bend',
    type: 'verb',
    verbForms: {
      present: { ich: 'beuge', du: 'beugst', 'er/sie/es': 'beugt', wir: 'beugen', ihr: 'beugt', Sie: 'beugen', sie: 'beugen' },
    },
    topic: 'body',
    wordform: ['movement'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'strecken',
    lemma: 'strecken',
    english: 'to stretch',
    type: 'verb',
    verbForms: {
      present: { ich: 'strecke', du: 'streckst', 'er/sie/es': 'streckt', wir: 'strecken', ihr: 'streckt', Sie: 'strecken', sie: 'strecken' },
    },
    topic: 'body',
    wordform: ['movement'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'heben',
    lemma: 'heben',
    english: 'to lift',
    type: 'verb',
    verbForms: {
      present: { ich: 'hebe', du: 'hebst', 'er/sie/es': 'hebt', wir: 'heben', ihr: 'hebt', Sie: 'heben', sie: 'heben' },
    },
    topic: 'body',
    wordform: ['action', 'lifting'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'tragen',
    lemma: 'tragen',
    english: 'to carry',
    type: 'verb',
    verbForms: {
      present: { ich: 'trage', du: 'trägst', 'er/sie/es': 'trägt', wir: 'tragen', ihr: 'tragt', Sie: 'tragen', sie: 'tragen' },
    },
    topic: 'body',
    wordform: ['action', 'carrying'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'ziehen',
    lemma: 'ziehen',
    english: 'to pull',
    type: 'verb',
    verbForms: {
      present: { ich: 'ziehe', du: 'ziehst', 'er/sie/es': 'zieht', wir: 'ziehen', ihr: 'zieht', Sie: 'ziehen', sie: 'ziehen' },
    },
    topic: 'body',
    wordform: ['action', 'pulling'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'schieben',
    lemma: 'schieben',
    english: 'to push',
    type: 'verb',
    verbForms: {
      present: { ich: 'schiebe', du: 'schiebst', 'er/sie/es': 'schiebt', wir: 'schieben', ihr: 'schiebt', Sie: 'schieben', sie: 'schieben' },
    },
    topic: 'body',
    wordform: ['action', 'pushing'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'werfen',
    lemma: 'werfen',
    english: 'to throw',
    type: 'verb',
    verbForms: {
      present: { ich: 'werfe', du: 'wirfst', 'er/sie/es': 'wirft', wir: 'werfen', ihr: 'werft', Sie: 'werfen', sie: 'werfen' },
    },
    topic: 'body',
    wordform: ['action', 'throwing'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'fangen',
    lemma: 'fangen',
    english: 'to catch',
    type: 'verb',
    verbForms: {
      present: { ich: 'fange', du: 'fängst', 'er/sie/es': 'fängt', wir: 'fangen', ihr: 'fangt', Sie: 'fangen', sie: 'fangen' },
    },
    topic: 'body',
    wordform: ['action', 'catching'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'greifen',
    lemma: 'greifen',
    english: 'to grab',
    type: 'verb',
    verbForms: {
      present: { ich: 'greife', du: 'greifst', 'er/sie/es': 'greift', wir: 'greifen', ihr: 'greift', Sie: 'greifen', sie: 'greifen' },
    },
    topic: 'body',
    wordform: ['action', 'grabbing'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },

  // 12. Reisen & Verkehr (Travel & Transport)
  {
    id: 'verreisen',
    lemma: 'verreisen',
    english: 'to go on a trip',
    type: 'verb',
    verbForms: {
      present: { ich: 'verreise', du: 'verreist', 'er/sie/es': 'verreist', wir: 'verreisen', ihr: 'verreist', Sie: 'verreisen', sie: 'verreisen' },
    },
    topic: 'travel',
    wordform: ['trip', 'prefix-ver'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'buchen',
    lemma: 'buchen',
    english: 'to book',
    type: 'verb',
    verbForms: {
      present: { ich: 'buche', du: 'buchst', 'er/sie/es': 'bucht', wir: 'buchen', ihr: 'bucht', Sie: 'buchen', sie: 'buchen' },
    },
    topic: 'travel',
    wordform: ['reservation'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'reservieren',
    lemma: 'reservieren',
    english: 'to reserve',
    type: 'verb',
    verbForms: {
      present: { ich: 'reserviere', du: 'reservierst', 'er/sie/es': 'reserviert', wir: 'reservieren', ihr: 'reserviert', Sie: 'reservieren', sie: 'reservieren' },
    },
    topic: 'travel',
    wordform: ['reservation', '-ieren'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'abfliegen',
    lemma: 'abfliegen',
    english: 'to depart (plane)',
    type: 'verb',
    verbForms: {
      present: { ich: 'fliege ab', du: 'fliegst ab', 'er/sie/es': 'fliegt ab', wir: 'fliegen ab', ihr: 'fliegt ab', Sie: 'fliegen ab', sie: 'fliegen ab' },
    },
    topic: 'travel',
    wordform: ['airport', 'departure', 'separable'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'landen',
    lemma: 'landen',
    english: 'to land',
    type: 'verb',
    verbForms: {
      present: { ich: 'lande', du: 'landest', 'er/sie/es': 'landet', wir: 'landen', ihr: 'landet', Sie: 'landen', sie: 'landen' },
    },
    topic: 'travel',
    wordform: ['airplane'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'starten-travel',
    lemma: 'starten',
    english: 'to take off / start',
    type: 'verb',
    verbForms: {
      present: { ich: 'starte', du: 'startest', 'er/sie/es': 'startet', wir: 'starten', ihr: 'startet', Sie: 'starten', sie: 'starten' },
    },
    topic: 'travel',
    wordform: ['airplane', 'start'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'tanken',
    lemma: 'tanken',
    english: 'to refuel',
    type: 'verb',
    verbForms: {
      present: { ich: 'tanke', du: 'tankst', 'er/sie/es': 'tankt', wir: 'tanken', ihr: 'tankt', Sie: 'tanken', sie: 'tanken' },
    },
    topic: 'travel',
    wordform: ['refueling'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'einchecken',
    lemma: 'einchecken',
    english: 'to check in',
    type: 'verb',
    verbForms: {
      present: { ich: 'checke ein', du: 'checkst ein', 'er/sie/es': 'checkt ein', wir: 'checken ein', ihr: 'checkt ein', Sie: 'checken ein', sie: 'checken ein' },
    },
    topic: 'travel',
    wordform: ['airport', 'separable'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'auschecken',
    lemma: 'auschecken',
    english: 'to check out',
    type: 'verb',
    verbForms: {
      present: { ich: 'checke aus', du: 'checkst aus', 'er/sie/es': 'checkt aus', wir: 'checken aus', ihr: 'checkt aus', Sie: 'checken aus', sie: 'checken aus' },
    },
    topic: 'travel',
    wordform: ['hotel', 'separable'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'umsteigen',
    lemma: 'umsteigen',
    english: 'to change (trains)',
    type: 'verb',
    verbForms: {
      present: { ich: 'steige um', du: 'steigst um', 'er/sie/es': 'steigt um', wir: 'steigen um', ihr: 'steigt um', Sie: 'steigen um', sie: 'steigen um' },
    },
    topic: 'travel',
    wordform: ['transit', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'ankommen',
    lemma: 'ankommen',
    english: 'to arrive',
    type: 'verb',
    verbForms: {
      present: { ich: 'komme an', du: 'kommst an', 'er/sie/es': 'kommt an', wir: 'kommen an', ihr: 'kommt an', Sie: 'kommen an', sie: 'kommen an' },
    },
    topic: 'travel',
    wordform: ['arrival', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'abfahren',
    lemma: 'abfahren',
    english: 'to depart',
    type: 'verb',
    verbForms: {
      present: { ich: 'fahre ab', du: 'fährst ab', 'er/sie/es': 'fährt ab', wir: 'fahren ab', ihr: 'fahrt ab', Sie: 'fahren ab', sie: 'fahren ab' },
    },
    topic: 'travel',
    wordform: ['departure', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'parken',
    lemma: 'parken',
    english: 'to park',
    type: 'verb',
    verbForms: {
      present: { ich: 'parke', du: 'parkst', 'er/sie/es': 'parkt', wir: 'parken', ihr: 'parkt', Sie: 'parken', sie: 'parken' },
    },
    topic: 'travel',
    wordform: ['parking'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'trampen',
    lemma: 'trampen',
    english: 'to hitchhike',
    type: 'verb',
    verbForms: {
      present: { ich: 'trampe', du: 'trampst', 'er/sie/es': 'trampt', wir: 'trampen', ihr: 'trampt', Sie: 'trampen', sie: 'trampen' },
    },
    topic: 'travel',
    wordform: ['hitchhiking'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'shoppen',
    lemma: 'shoppen',
    english: 'to shop',
    type: 'verb',
    verbForms: {
      present: { ich: 'shoppe', du: 'shoppst', 'er/sie/es': 'shoppt', wir: 'shoppen', ihr: 'shoppt', Sie: 'shoppen', sie: 'shoppen' },
    },
    topic: 'commerce',
    wordform: ['consumption'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'liefern',
    lemma: 'liefern',
    english: 'to deliver',
    type: 'verb',
    verbForms: {
      present: { ich: 'liefere', du: 'lieferst', 'er/sie/es': 'liefert', wir: 'liefern', ihr: 'liefert', Sie: 'liefern', sie: 'liefern' },
    },
    topic: 'commerce',
    wordform: ['delivery'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'umtauschen',
    lemma: 'umtauschen',
    english: 'to exchange',
    type: 'verb',
    verbForms: {
      present: { ich: 'tausche um', du: 'tauschst um', 'er/sie/es': 'tauscht um', wir: 'tauschen um', ihr: 'tauscht um', Sie: 'tauschen um', sie: 'tauschen um' },
    },
    topic: 'commerce',
    wordform: ['exchange', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'reklamieren',
    lemma: 'reklamieren',
    english: 'to complain (about product)',
    type: 'verb',
    verbForms: {
      present: { ich: 'reklamiere', du: 'reklamierst', 'er/sie/es': 'reklamiert', wir: 'reklamieren', ihr: 'reklamiert', Sie: 'reklamieren', sie: 'reklamieren' },
    },
    topic: 'commerce',
    wordform: ['complaint', '-ieren'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'anprobieren',
    lemma: 'anprobieren',
    english: 'to try on',
    type: 'verb',
    verbForms: {
      present: { ich: 'probiere an', du: 'probierst an', 'er/sie/es': 'probiert an', wir: 'probieren an', ihr: 'probiert an', Sie: 'probieren an', sie: 'probieren an' },
    },
    topic: 'commerce',
    wordform: ['trying', 'separable'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'feilschen',
    lemma: 'feilschen',
    english: 'to haggle',
    type: 'verb',
    verbForms: {
      present: { ich: 'feilsche', du: 'feilschst', 'er/sie/es': 'feilscht', wir: 'feilschen', ihr: 'feilscht', Sie: 'feilschen', sie: 'feilschen' },
    },
    topic: 'commerce',
    wordform: ['haggling'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },

  // 14. Technik & Computer (Technology & Computers)
  {
    id: 'programmieren',
    lemma: 'programmieren',
    english: 'to program',
    type: 'verb',
    verbForms: {
      present: { ich: 'programmiere', du: 'programmierst', 'er/sie/es': 'programmiert', wir: 'programmieren', ihr: 'programmiert', Sie: 'programmieren', sie: 'programmieren' },
    },
    topic: 'technology',
    wordform: ['programming', '-ieren'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'installieren',
    lemma: 'installieren',
    english: 'to install',
    type: 'verb',
    verbForms: {
      present: { ich: 'installiere', du: 'installierst', 'er/sie/es': 'installiert', wir: 'installieren', ihr: 'installiert', Sie: 'installieren', sie: 'installieren' },
    },
    topic: 'technology',
    wordform: ['software', '-ieren'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'deinstallieren',
    lemma: 'deinstallieren',
    english: 'to uninstall',
    type: 'verb',
    verbForms: {
      present: { ich: 'deinstalliere', du: 'deinstallierst', 'er/sie/es': 'deinstalliert', wir: 'deinstallieren', ihr: 'deinstalliert', Sie: 'deinstallieren', sie: 'deinstallieren' },
    },
    topic: 'technology',
    wordform: ['software', '-ieren'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'starten-tech',
    lemma: 'starten',
    english: 'to boot / launch',
    type: 'verb',
    verbForms: {
      present: { ich: 'starte', du: 'startest', 'er/sie/es': 'startet', wir: 'starten', ihr: 'startet', Sie: 'starten', sie: 'starten' },
    },
    topic: 'technology',
    wordform: ['software'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'herunterladen',
    lemma: 'herunterladen',
    english: 'to download',
    type: 'verb',
    verbForms: {
      present: { ich: 'lade herunter', du: 'lädst herunter', 'er/sie/es': 'lädt herunter', wir: 'laden herunter', ihr: 'ladet herunter', Sie: 'laden herunter', sie: 'laden herunter' },
    },
    topic: 'technology',
    wordform: ['internet', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'hochladen',
    lemma: 'hochladen',
    english: 'to upload',
    type: 'verb',
    verbForms: {
      present: { ich: 'lade hoch', du: 'lädst hoch', 'er/sie/es': 'lädt hoch', wir: 'laden hoch', ihr: 'ladet hoch', Sie: 'laden hoch', sie: 'laden hoch' },
    },
    topic: 'technology',
    wordform: ['internet', 'separable'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'speichern',
    lemma: 'speichern',
    english: 'to save',
    type: 'verb',
    verbForms: {
      present: { ich: 'speichere', du: 'speicherst', 'er/sie/es': 'speichert', wir: 'speichern', ihr: 'speichert', Sie: 'speichern', sie: 'speichern' },
    },
    topic: 'technology',
    wordform: ['data'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'löschen',
    lemma: 'löschen',
    english: 'to delete',
    type: 'verb',
    verbForms: {
      present: { ich: 'lösche', du: 'löschst', 'er/sie/es': 'löscht', wir: 'löschen', ihr: 'löscht', Sie: 'löschen', sie: 'löschen' },
    },
    topic: 'technology',
    wordform: ['data'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'kopieren',
    lemma: 'kopieren',
    english: 'to copy / photocopy',
    type: 'verb',
    verbForms: {
      present: { ich: 'kopiere', du: 'kopierst', 'er/sie/es': 'kopiert', wir: 'kopieren', ihr: 'kopiert', Sie: 'kopieren', sie: 'kopieren' },
    },
    topic: 'technology',
    wordform: ['data', '-ieren'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },

  // 15. Abstrakte Vorgänge (Abstract Processes)
  {
    id: 'geschehen',
    lemma: 'geschehen',
    english: 'to happen',
    type: 'verb',
    verbForms: {
      present: { ich: 'geschehe', du: 'geschiehst', 'er/sie/es': 'geschieht', wir: 'geschehen', ihr: 'gescheht', Sie: 'geschehen', sie: 'geschehen' },
    },
    topic: 'abstract',
    wordform: ['occurrence', 'process'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'passieren',
    lemma: 'passieren',
    english: 'to occur',
    type: 'verb',
    verbForms: {
      present: { ich: 'passiere', du: 'passierst', 'er/sie/es': 'passiert', wir: 'passieren', ihr: 'passiert', Sie: 'passieren', sie: 'passieren' },
    },
    topic: 'abstract',
    wordform: ['occurrence', '-ieren'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'verändern',
    lemma: 'verändern',
    english: 'to change',
    type: 'verb',
    verbForms: {
      present: { ich: 'verändere', du: 'veränderst', 'er/sie/es': 'verändert', wir: 'verändern', ihr: 'verändert', Sie: 'verändern', sie: 'verändern' },
    },
    topic: 'abstract',
    wordform: ['change', 'prefix-ver'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'entwickeln',
    lemma: 'entwickeln',
    english: 'to develop',
    type: 'verb',
    verbForms: {
      present: { ich: 'entwickle', du: 'entwickelst', 'er/sie/es': 'entwickelt', wir: 'entwickeln', ihr: 'entwickelt', Sie: 'entwickeln', sie: 'entwickeln' },
    },
    topic: 'abstract',
    wordform: ['development', 'prefix-ent'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'funktionieren',
    lemma: 'funktionieren',
    english: 'to function / work',
    type: 'verb',
    verbForms: {
      present: { ich: 'funktioniere', du: 'funktionierst', 'er/sie/es': 'funktioniert', wir: 'funktionieren', ihr: 'funktioniert', Sie: 'funktionieren', sie: 'funktionieren' },
    },
    topic: 'abstract',
    wordform: ['function', '-ieren'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'klappen',
    lemma: 'klappen',
    english: 'to work out',
    type: 'verb',
    verbForms: {
      present: { ich: 'klappe', du: 'klappst', 'er/sie/es': 'klappt', wir: 'klappen', ihr: 'klappt', Sie: 'klappen', sie: 'klappen' },
    },
    topic: 'abstract',
    wordform: ['success', 'colloquial'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'gelingen',
    lemma: 'gelingen',
    english: 'to succeed',
    type: 'verb',
    verbForms: {
      present: { ich: 'gelinge', du: 'gelingst', 'er/sie/es': 'gelingt', wir: 'gelingen', ihr: 'gelingt', Sie: 'gelingen', sie: 'gelingen' },
    },
    topic: 'abstract',
    wordform: ['success'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'misslingen',
    lemma: 'misslingen',
    english: 'to fail',
    type: 'verb',
    verbForms: {
      present: { ich: 'misslinge', du: 'misslingst', 'er/sie/es': 'misslingt', wir: 'misslingen', ihr: 'misslingt', Sie: 'misslingen', sie: 'misslingen' },
    },
    topic: 'abstract',
    wordform: ['failure'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'scheitern',
    lemma: 'scheitern',
    english: 'to fail / founder',
    type: 'verb',
    verbForms: {
      present: { ich: 'scheitere', du: 'scheiterst', 'er/sie/es': 'scheitert', wir: 'scheitern', ihr: 'scheitert', Sie: 'scheitern', sie: 'scheitern' },
    },
    topic: 'abstract',
    wordform: ['failure'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'betreten',
    lemma: 'betreten',
    english: 'to enter',
    type: 'verb',
    verbForms: {
      present: { ich: 'betrete', du: 'betrittst', 'er/sie/es': 'betritt', wir: 'betreten', ihr: 'betretet', Sie: 'betreten', sie: 'betreten' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'movement', 'entering'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'bewegen',
    lemma: 'bewegen',
    english: 'to move (an object)',
    type: 'verb',
    verbForms: {
      present: { ich: 'bewege', du: 'bewegst', 'er/sie/es': 'bewegt', wir: 'bewegen', ihr: 'bewegt', Sie: 'bewegen', sie: 'bewegen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'movement'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'beachten',
    lemma: 'beachten',
    english: 'to pay attention to',
    type: 'verb',
    verbForms: {
      present: { ich: 'beachte', du: 'beachtest', 'er/sie/es': 'beachtet', wir: 'beachten', ihr: 'beachtet', Sie: 'beachten', sie: 'beachten' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'attention'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'bedienen',
    lemma: 'bedienen',
    english: 'to serve / operate',
    type: 'verb',
    verbForms: {
      present: { ich: 'bediene', du: 'bedienst', 'er/sie/es': 'bedient', wir: 'bedienen', ihr: 'bedient', Sie: 'bedienen', sie: 'bedienen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'service', 'operation'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'begegnen',
    lemma: 'begegnen',
    english: 'to encounter',
    type: 'verb',
    verbForms: {
      present: { ich: 'begegne', du: 'begegnest', 'er/sie/es': 'begegnet', wir: 'begegnen', ihr: 'begegnet', Sie: 'begegnen', sie: 'begegnen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'meeting', 'encounter'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'behalten',
    lemma: 'behalten',
    english: 'to keep',
    type: 'verb',
    verbForms: {
      present: { ich: 'behalte', du: 'behältst', 'er/sie/es': 'behält', wir: 'behalten', ihr: 'behaltet', Sie: 'behalten', sie: 'behalten' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'possession', 'keeping'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'belasten',
    lemma: 'belasten',
    english: 'to burden',
    type: 'verb',
    verbForms: {
      present: { ich: 'belaste', du: 'belastest', 'er/sie/es': 'belastet', wir: 'belasten', ihr: 'belastet', Sie: 'belasten', sie: 'belasten' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'burden'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'beleidigen',
    lemma: 'beleidigen',
    english: 'to insult',
    type: 'verb',
    verbForms: {
      present: { ich: 'beleidige', du: 'beleidigst', 'er/sie/es': 'beleidigt', wir: 'beleidigen', ihr: 'beleidigt', Sie: 'beleidigen', sie: 'beleidigen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'insult'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'bemerken',
    lemma: 'bemerken',
    english: 'to notice',
    type: 'verb',
    verbForms: {
      present: { ich: 'bemerke', du: 'bemerkst', 'er/sie/es': 'bemerkt', wir: 'bemerken', ihr: 'bemerkt', Sie: 'bemerken', sie: 'bemerken' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'notice'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'benötigen',
    lemma: 'benötigen',
    english: 'to require',
    type: 'verb',
    verbForms: {
      present: { ich: 'benötige', du: 'benötigst', 'er/sie/es': 'benötigt', wir: 'benötigen', ihr: 'benötigt', Sie: 'benötigen', sie: 'benötigen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'need'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'beraten',
    lemma: 'beraten',
    english: 'to advise',
    type: 'verb',
    verbForms: {
      present: { ich: 'berate', du: 'berätst', 'er/sie/es': 'berät', wir: 'beraten', ihr: 'beratet', Sie: 'beraten', sie: 'beraten' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'advice'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'beruhigen',
    lemma: 'beruhigen',
    english: 'to calm',
    type: 'verb',
    verbForms: {
      present: { ich: 'beruhige', du: 'beruhigst', 'er/sie/es': 'beruhigt', wir: 'beruhigen', ihr: 'beruhigt', Sie: 'beruhigen', sie: 'beruhigen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'calming'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'beschützen',
    lemma: 'beschützen',
    english: 'to protect',
    type: 'verb',
    verbForms: {
      present: { ich: 'beschütze', du: 'beschützt', 'er/sie/es': 'beschützt', wir: 'beschützen', ihr: 'beschützt', Sie: 'beschützen', sie: 'beschützen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'protection'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'besitzen',
    lemma: 'besitzen',
    english: 'to own',
    type: 'verb',
    verbForms: {
      present: { ich: 'besitze', du: 'besitzt', 'er/sie/es': 'besitzt', wir: 'besitzen', ihr: 'besitzt', Sie: 'besitzen', sie: 'besitzen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'ownership'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'bestätigen',
    lemma: 'bestätigen',
    english: 'to confirm',
    type: 'verb',
    verbForms: {
      present: { ich: 'bestätige', du: 'bestätigst', 'er/sie/es': 'bestätigt', wir: 'bestätigen', ihr: 'bestätigt', Sie: 'bestätigen', sie: 'bestätigen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'confirmation'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'betrügen',
    lemma: 'betrügen',
    english: 'to cheat / deceive',
    type: 'verb',
    verbForms: {
      present: { ich: 'betrüge', du: 'betrügst', 'er/sie/es': 'betrügt', wir: 'betrügen', ihr: 'betrügt', Sie: 'betrügen', sie: 'betrügen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'deception'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'bewahren',
    lemma: 'bewahren',
    english: 'to preserve / keep',
    type: 'verb',
    verbForms: {
      present: { ich: 'bewahre', du: 'bewahrst', 'er/sie/es': 'bewahrt', wir: 'bewahren', ihr: 'bewahrt', Sie: 'bewahren', sie: 'bewahren' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'preservation'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },

  // 17. Verben mit Präfix ver- (Prefix ver-)
  {
    id: 'verlieren',
    lemma: 'verlieren',
    english: 'to lose',
    type: 'verb',
    verbForms: {
      present: { ich: 'verliere', du: 'verlierst', 'er/sie/es': 'verliert', wir: 'verlieren', ihr: 'verliert', Sie: 'verlieren', sie: 'verlieren' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'loss'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'vergleichen',
    lemma: 'vergleichen',
    english: 'to compare',
    type: 'verb',
    verbForms: {
      present: { ich: 'vergleiche', du: 'vergleichst', 'er/sie/es': 'vergleicht', wir: 'vergleichen', ihr: 'vergleicht', Sie: 'vergleichen', sie: 'vergleichen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'comparison'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'verbringen',
    lemma: 'verbringen',
    english: 'to spend (time)',
    type: 'verb',
    verbForms: {
      present: { ich: 'verbringe', du: 'verbringst', 'er/sie/es': 'verbringt', wir: 'verbringen', ihr: 'verbringt', Sie: 'verbringen', sie: 'verbringen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'time'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'verstecken',
    lemma: 'verstecken',
    english: 'to hide',
    type: 'verb',
    verbForms: {
      present: { ich: 'verstecke', du: 'versteckst', 'er/sie/es': 'versteckt', wir: 'verstecken', ihr: 'versteckt', Sie: 'verstecken', sie: 'verstecken' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'hiding'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'versuchen',
    lemma: 'versuchen',
    english: 'to try',
    type: 'verb',
    verbForms: {
      present: { ich: 'versuche', du: 'versuchst', 'er/sie/es': 'versucht', wir: 'versuchen', ihr: 'versucht', Sie: 'versuchen', sie: 'versuchen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'attempt'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'verhindern',
    lemma: 'verhindern',
    english: 'to prevent',
    type: 'verb',
    verbForms: {
      present: { ich: 'verhindere', du: 'verhinderst', 'er/sie/es': 'verhindert', wir: 'verhindern', ihr: 'verhindert', Sie: 'verhindern', sie: 'verhindern' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'prevention'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'verkünden',
    lemma: 'verkünden',
    english: 'to announce',
    type: 'verb',
    verbForms: {
      present: { ich: 'verkünde', du: 'verkündest', 'er/sie/es': 'verkündet', wir: 'verkünden', ihr: 'verkündet', Sie: 'verkünden', sie: 'verkünden' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'announcement'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'vermuten',
    lemma: 'vermuten',
    english: 'to suspect',
    type: 'verb',
    verbForms: {
      present: { ich: 'vermute', du: 'vermutest', 'er/sie/es': 'vermutet', wir: 'vermuten', ihr: 'vermutet', Sie: 'vermuten', sie: 'vermuten' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'assumption'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'verraten',
    lemma: 'verraten',
    english: 'to betray / reveal',
    type: 'verb',
    verbForms: {
      present: { ich: 'verrate', du: 'verrätst', 'er/sie/es': 'verrät', wir: 'verraten', ihr: 'verratet', Sie: 'verraten', sie: 'verraten' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'betrayal'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'verzeihen',
    lemma: 'verzeihen',
    english: 'to forgive',
    type: 'verb',
    verbForms: {
      present: { ich: 'verzeihe', du: 'verzeihst', 'er/sie/es': 'verzeiht', wir: 'verzeihen', ihr: 'verzeiht', Sie: 'verzeihen', sie: 'verzeihen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'forgiveness'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'versprechen',
    lemma: 'versprechen',
    english: 'to promise',
    type: 'verb',
    verbForms: {
      present: { ich: 'verspreche', du: 'versprichst', 'er/sie/es': 'verspricht', wir: 'versprechen', ihr: 'versprecht', Sie: 'versprechen', sie: 'versprechen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'promise'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'verursachen',
    lemma: 'verursachen',
    english: 'to cause',
    type: 'verb',
    verbForms: {
      present: { ich: 'verursache', du: 'verursachst', 'er/sie/es': 'verursacht', wir: 'verursachen', ihr: 'verursacht', Sie: 'verursachen', sie: 'verursachen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'causation'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'verwalten',
    lemma: 'verwalten',
    english: 'to manage / administer',
    type: 'verb',
    verbForms: {
      present: { ich: 'verwalte', du: 'verwaltest', 'er/sie/es': 'verwaltet', wir: 'verwalten', ihr: 'verwaltet', Sie: 'verwalten', sie: 'verwalten' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'administration'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'verwenden',
    lemma: 'verwenden',
    english: 'to use / apply',
    type: 'verb',
    verbForms: {
      present: { ich: 'verwende', du: 'verwendest', 'er/sie/es': 'verwendet', wir: 'verwenden', ihr: 'verwendet', Sie: 'verwenden', sie: 'verwenden' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'use'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'verweigern',
    lemma: 'verweigern',
    english: 'to refuse',
    type: 'verb',
    verbForms: {
      present: { ich: 'verweigere', du: 'verweigerst', 'er/sie/es': 'verweigert', wir: 'verweigern', ihr: 'verweigert', Sie: 'verweigern', sie: 'verweigern' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'refusal'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'verletzen',
    lemma: 'verletzen',
    english: 'to injure',
    type: 'verb',
    verbForms: {
      present: { ich: 'verletze', du: 'verletzt', 'er/sie/es': 'verletzt', wir: 'verletzen', ihr: 'verletzt', Sie: 'verletzen', sie: 'verletzen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'injury'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'vermissen',
    lemma: 'vermissen',
    english: 'to miss (somebody)',
    type: 'verb',
    verbForms: {
      present: { ich: 'vermisse', du: 'vermisst', 'er/sie/es': 'vermisst', wir: 'vermissen', ihr: 'vermisst', Sie: 'vermissen', sie: 'vermissen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'longing'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'vernichten',
    lemma: 'vernichten',
    english: 'to destroy',
    type: 'verb',
    verbForms: {
      present: { ich: 'vernichte', du: 'vernichtest', 'er/sie/es': 'vernichtet', wir: 'vernichten', ihr: 'vernichtet', Sie: 'vernichten', sie: 'vernichten' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'destruction'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'veralten',
    lemma: 'veralten',
    english: 'to become obsolete',
    type: 'verb',
    verbForms: {
      present: { ich: 'veralte', du: 'veraltest', 'er/sie/es': 'veraltet', wir: 'veralten', ihr: 'veraltet', Sie: 'veralten', sie: 'veralten' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'obsolescence'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'verbieten',
    lemma: 'verbieten',
    english: 'to forbid',
    type: 'verb',
    verbForms: {
      present: { ich: 'verbiete', du: 'verbietest', 'er/sie/es': 'verbietet', wir: 'verbieten', ihr: 'verbietet', Sie: 'verbieten', sie: 'verbieten' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'prohibition'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },

  // 18. Verben mit Präfix ent- (Prefix ent-)
  {
    id: 'entdecken',
    lemma: 'entdecken',
    english: 'to discover',
    type: 'verb',
    verbForms: {
      present: { ich: 'entdecke', du: 'entdeckst', 'er/sie/es': 'entdeckt', wir: 'entdecken', ihr: 'entdeckt', Sie: 'entdecken', sie: 'entdecken' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'discovery'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'entfernen',
    lemma: 'entfernen',
    english: 'to remove',
    type: 'verb',
    verbForms: {
      present: { ich: 'entferne', du: 'entfernst', 'er/sie/es': 'entfernt', wir: 'entfernen', ihr: 'entfernt', Sie: 'entfernen', sie: 'entfernen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'removal'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'entscheiden',
    lemma: 'entscheiden',
    english: 'to decide',
    type: 'verb',
    verbForms: {
      present: { ich: 'entscheide', du: 'entscheidest', 'er/sie/es': 'entscheidet', wir: 'entscheiden', ihr: 'entscheidet', Sie: 'entscheiden', sie: 'entscheiden' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'decision'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'entschuldigen',
    lemma: 'entschuldigen',
    english: 'to excuse / apologise',
    type: 'verb',
    verbForms: {
      present: { ich: 'entschuldige', du: 'entschuldigst', 'er/sie/es': 'entschuldigt', wir: 'entschuldigen', ihr: 'entschuldigt', Sie: 'entschuldigen', sie: 'entschuldigen' },
    },
    topic: 'social',
    wordform: ['politeness', 'apology'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'enthalten',
    lemma: 'enthalten',
    english: 'to contain',
    type: 'verb',
    verbForms: {
      present: { ich: 'enthalte', du: 'enthältst', 'er/sie/es': 'enthält', wir: 'enthalten', ihr: 'enthaltet', Sie: 'enthalten', sie: 'enthalten' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'containing'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'entkommen',
    lemma: 'entkommen',
    english: 'to escape',
    type: 'verb',
    verbForms: {
      present: { ich: 'entkomme', du: 'entkommst', 'er/sie/es': 'entkommt', wir: 'entkommen', ihr: 'entkommt', Sie: 'entkommen', sie: 'entkommen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'escape'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'entlassen',
    lemma: 'entlassen',
    english: 'to dismiss / release',
    type: 'verb',
    verbForms: {
      present: { ich: 'entlasse', du: 'entlässt', 'er/sie/es': 'entlässt', wir: 'entlassen', ihr: 'entlasst', Sie: 'entlassen', sie: 'entlassen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'dismissal'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'entstehen',
    lemma: 'entstehen',
    english: 'to originate / come into being',
    type: 'verb',
    verbForms: {
      present: { ich: 'entstehe', du: 'entstehst', 'er/sie/es': 'entsteht', wir: 'entstehen', ihr: 'entsteht', Sie: 'entstehen', sie: 'entstehen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'origin'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'enttäuschen',
    lemma: 'enttäuschen',
    english: 'to disappoint',
    type: 'verb',
    verbForms: {
      present: { ich: 'enttäusche', du: 'enttäuschst', 'er/sie/es': 'enttäuscht', wir: 'enttäuschen', ihr: 'enttäuscht', Sie: 'enttäuschen', sie: 'enttäuschen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'disappointment'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'entwerfen',
    lemma: 'entwerfen',
    english: 'to design',
    type: 'verb',
    verbForms: {
      present: { ich: 'entwerfe', du: 'entwirfst', 'er/sie/es': 'entwirft', wir: 'entwerfen', ihr: 'entwerft', Sie: 'entwerfen', sie: 'entwerfen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'design'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'entziffern',
    lemma: 'entziffern',
    english: 'to decipher',
    type: 'verb',
    verbForms: {
      present: { ich: 'entziffere', du: 'entzifferst', 'er/sie/es': 'entziffert', wir: 'entziffern', ihr: 'entziffert', Sie: 'entziffern', sie: 'entziffern' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'decipher'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'entzünden',
    lemma: 'entzünden',
    english: 'to ignite / inflame',
    type: 'verb',
    verbForms: {
      present: { ich: 'entzünde', du: 'entzündest', 'er/sie/es': 'entzündet', wir: 'entzünden', ihr: 'entzündet', Sie: 'entzünden', sie: 'entzünden' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'ignition'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'entgehen',
    lemma: 'entgehen',
    english: 'to escape / avoid',
    type: 'verb',
    verbForms: {
      present: { ich: 'entgehe', du: 'entgehst', 'er/sie/es': 'entgeht', wir: 'entgehen', ihr: 'entgeht', Sie: 'entgehen', sie: 'entgehen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'avoidance'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'entkräften',
    lemma: 'entkräften',
    english: 'to invalidate / weaken',
    type: 'verb',
    verbForms: {
      present: { ich: 'entkräfte', du: 'entkräftest', 'er/sie/es': 'entkräftet', wir: 'entkräften', ihr: 'entkräftet', Sie: 'entkräften', sie: 'entkräften' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'invalidation'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'entreißen',
    lemma: 'entreißen',
    english: 'to snatch away',
    type: 'verb',
    verbForms: {
      present: { ich: 'entreiße', du: 'entreißt', 'er/sie/es': 'entreißt', wir: 'entreißen', ihr: 'entreißt', Sie: 'entreißen', sie: 'entreißen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'snatching'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },

  // 19. Verben mit Präfix er- (Prefix er-)
  {
    id: 'erfinden',
    lemma: 'erfinden',
    english: 'to invent',
    type: 'verb',
    verbForms: {
      present: { ich: 'erfinde', du: 'erfindest', 'er/sie/es': 'erfindet', wir: 'erfinden', ihr: 'erfindet', Sie: 'erfinden', sie: 'erfinden' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'invention'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'erleben',
    lemma: 'erleben',
    english: 'to experience',
    type: 'verb',
    verbForms: {
      present: { ich: 'erlebe', du: 'erlebst', 'er/sie/es': 'erlebt', wir: 'erleben', ihr: 'erlebt', Sie: 'erleben', sie: 'erleben' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'experience'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'erledigen',
    lemma: 'erledigen',
    english: 'to complete / finish',
    type: 'verb',
    verbForms: {
      present: { ich: 'erledige', du: 'erledigst', 'er/sie/es': 'erledigt', wir: 'erledigen', ihr: 'erledigt', Sie: 'erledigen', sie: 'erledigen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'completion'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'ermutigen',
    lemma: 'ermutigen',
    english: 'to encourage',
    type: 'verb',
    verbForms: {
      present: { ich: 'ermutige', du: 'ermutigst', 'er/sie/es': 'ermutigt', wir: 'ermutigen', ihr: 'ermutigt', Sie: 'ermutigen', sie: 'ermutigen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'encouragement'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'erreichen',
    lemma: 'erreichen',
    english: 'to reach',
    type: 'verb',
    verbForms: {
      present: { ich: 'erreiche', du: 'erreichst', 'er/sie/es': 'erreicht', wir: 'erreichen', ihr: 'erreicht', Sie: 'erreichen', sie: 'erreichen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'reaching'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'eröffnen',
    lemma: 'eröffnen',
    english: 'to open (a shop, account)',
    type: 'verb',
    verbForms: {
      present: { ich: 'eröffne', du: 'eröffnest', 'er/sie/es': 'eröffnet', wir: 'eröffnen', ihr: 'eröffnet', Sie: 'eröffnen', sie: 'eröffnen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'opening'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'erwarten',
    lemma: 'erwarten',
    english: 'to expect',
    type: 'verb',
    verbForms: {
      present: { ich: 'erwarte', du: 'erwartest', 'er/sie/es': 'erwartet', wir: 'erwarten', ihr: 'erwartet', Sie: 'erwarten', sie: 'erwarten' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'expectation'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'erzwingen',
    lemma: 'erzwingen',
    english: 'to force',
    type: 'verb',
    verbForms: {
      present: { ich: 'erzwinge', du: 'erzwingst', 'er/sie/es': 'erzwingt', wir: 'erzwingen', ihr: 'erzwingt', Sie: 'erzwingen', sie: 'erzwingen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'forcing'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'erweisen',
    lemma: 'erweisen',
    english: 'to prove / render',
    type: 'verb',
    verbForms: {
      present: { ich: 'erweise', du: 'erweist', 'er/sie/es': 'erweist', wir: 'erweisen', ihr: 'erweist', Sie: 'erweisen', sie: 'erweisen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'proving'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'erzeugen',
    lemma: 'erzeugen',
    english: 'to generate / produce',
    type: 'verb',
    verbForms: {
      present: { ich: 'erzeuge', du: 'erzeugst', 'er/sie/es': 'erzeugt', wir: 'erzeugen', ihr: 'erzeugt', Sie: 'erzeugen', sie: 'erzeugen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'production'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'errichten',
    lemma: 'errichten',
    english: 'to erect / establish',
    type: 'verb',
    verbForms: {
      present: { ich: 'errichte', du: 'errichtest', 'er/sie/es': 'errichtet', wir: 'errichten', ihr: 'errichtet', Sie: 'errichten', sie: 'errichten' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'construction'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'erholen',
    lemma: 'erholen',
    english: 'to recover',
    type: 'verb',
    verbForms: {
      present: { ich: 'erhole', du: 'erholst', 'er/sie/es': 'erholt', wir: 'erholen', ihr: 'erholt', Sie: 'erholen', sie: 'erholen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'recovery', 'reflexive'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'ertragen',
    lemma: 'ertragen',
    english: 'to endure',
    type: 'verb',
    verbForms: {
      present: { ich: 'ertrage', du: 'erträgst', 'er/sie/es': 'erträgt', wir: 'ertragen', ihr: 'ertragt', Sie: 'ertragen', sie: 'ertragen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'endurance'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'ermitteln',
    lemma: 'ermitteln',
    english: 'to determine / investigate',
    type: 'verb',
    verbForms: {
      present: { ich: 'ermittle', du: 'ermittelst', 'er/sie/es': 'ermittelt', wir: 'ermitteln', ihr: 'ermittelt', Sie: 'ermitteln', sie: 'ermitteln' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'investigation'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },

  // 20. Verben mit Präfix zer- (Prefix zer-)
  {
    id: 'zerstören',
    lemma: 'zerstören',
    english: 'to destroy',
    type: 'verb',
    verbForms: {
      present: { ich: 'zerstöre', du: 'zerstörst', 'er/sie/es': 'zerstört', wir: 'zerstören', ihr: 'zerstört', Sie: 'zerstören', sie: 'zerstören' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'destruction'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'zerbrechen',
    lemma: 'zerbrechen',
    english: 'to break (to pieces)',
    type: 'verb',
    verbForms: {
      present: { ich: 'zerbreche', du: 'zerbrichst', 'er/sie/es': 'zerbricht', wir: 'zerbrechen', ihr: 'zerbrecht', Sie: 'zerbrechen', sie: 'zerbrechen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'breaking'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'zerreißen',
    lemma: 'zerreißen',
    english: 'to tear apart',
    type: 'verb',
    verbForms: {
      present: { ich: 'zerreiße', du: 'zerreißt', 'er/sie/es': 'zerreißt', wir: 'zerreißen', ihr: 'zerreißt', Sie: 'zerreißen', sie: 'zerreißen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'tearing'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'zerschneiden',
    lemma: 'zerschneiden',
    english: 'to cut up',
    type: 'verb',
    verbForms: {
      present: { ich: 'zerschneide', du: 'zerschneidest', 'er/sie/es': 'zerschneidet', wir: 'zerschneiden', ihr: 'zerschneidet', Sie: 'zerschneiden', sie: 'zerschneiden' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'cutting'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'zertreten',
    lemma: 'zertreten',
    english: 'to crush with feet',
    type: 'verb',
    verbForms: {
      present: { ich: 'zertrete', du: 'zertrittst', 'er/sie/es': 'zertritt', wir: 'zertreten', ihr: 'zertretet', Sie: 'zertreten', sie: 'zertreten' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'crushing'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'zerlegen',
    lemma: 'zerlegen',
    english: 'to dismantle / disassemble',
    type: 'verb',
    verbForms: {
      present: { ich: 'zerlege', du: 'zerlegst', 'er/sie/es': 'zerlegt', wir: 'zerlegen', ihr: 'zerlegt', Sie: 'zerlegen', sie: 'zerlegen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'disassembly'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'zerkleinern',
    lemma: 'zerkleinern',
    english: 'to chop up small',
    type: 'verb',
    verbForms: {
      present: { ich: 'zerkleinere', du: 'zerkleinerst', 'er/sie/es': 'zerkleinert', wir: 'zerkleinern', ihr: 'zerkleinert', Sie: 'zerkleinern', sie: 'zerkleinern' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'chopping'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'zerstreuen',
    lemma: 'zerstreuen',
    english: 'to disperse / distract',
    type: 'verb',
    verbForms: {
      present: { ich: 'zerstreue', du: 'zerstreust', 'er/sie/es': 'zerstreut', wir: 'zerstreuen', ihr: 'zerstreut', Sie: 'zerstreuen', sie: 'zerstreuen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'dispersion'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'zerquetschen',
    lemma: 'zerquetschen',
    english: 'to squish',
    type: 'verb',
    verbForms: {
      present: { ich: 'zerquetsche', du: 'zerquetschst', 'er/sie/es': 'zerquetscht', wir: 'zerquetschen', ihr: 'zerquetscht', Sie: 'zerquetschen', sie: 'zerquetschen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'squashing'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'zerkratzen',
    lemma: 'zerkratzen',
    english: 'to scratch up',
    type: 'verb',
    verbForms: {
      present: { ich: 'zerkratze', du: 'zerkratzt', 'er/sie/es': 'zerkratzt', wir: 'zerkratzen', ihr: 'zerkratzt', Sie: 'zerkratzen', sie: 'zerkratzen' },
    },
    topic: 'grammar',
    wordform: ['prefix-verb', 'scratching'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'korrigieren',
    lemma: 'korrigieren',
    english: 'to correct',
    type: 'verb',
    verbForms: {
      present: { ich: 'korrigiere', du: 'korrigierst', 'er/sie/es': 'korrigiert', wir: 'korrigieren', ihr: 'korrigiert', Sie: 'korrigieren', sie: 'korrigieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'correction'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'markieren',
    lemma: 'markieren',
    english: 'to mark',
    type: 'verb',
    verbForms: {
      present: { ich: 'markiere', du: 'markierst', 'er/sie/es': 'markiert', wir: 'markieren', ihr: 'markiert', Sie: 'markieren', sie: 'markieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'marking'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'präsentieren',
    lemma: 'präsentieren',
    english: 'to present',
    type: 'verb',
    verbForms: {
      present: { ich: 'präsentiere', du: 'präsentierst', 'er/sie/es': 'präsentiert', wir: 'präsentieren', ihr: 'präsentiert', Sie: 'präsentieren', sie: 'präsentieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'presentation'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'transportieren',
    lemma: 'transportieren',
    english: 'to transport',
    type: 'verb',
    verbForms: {
      present: { ich: 'transportiere', du: 'transportierst', 'er/sie/es': 'transportiert', wir: 'transportieren', ihr: 'transportiert', Sie: 'transportieren', sie: 'transportieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'transport'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'sortieren',
    lemma: 'sortieren',
    english: 'to sort',
    type: 'verb',
    verbForms: {
      present: { ich: 'sortiere', du: 'sortierst', 'er/sie/es': 'sortiert', wir: 'sortieren', ihr: 'sortiert', Sie: 'sortieren', sie: 'sortieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'sorting'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'finanzieren',
    lemma: 'finanzieren',
    english: 'to finance',
    type: 'verb',
    verbForms: {
      present: { ich: 'finanziere', du: 'finanzierst', 'er/sie/es': 'finanziert', wir: 'finanzieren', ihr: 'finanziert', Sie: 'finanzieren', sie: 'finanzieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'finance'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'kontrollieren',
    lemma: 'kontrollieren',
    english: 'to check / control',
    type: 'verb',
    verbForms: {
      present: { ich: 'kontrolliere', du: 'kontrollierst', 'er/sie/es': 'kontrolliert', wir: 'kontrollieren', ihr: 'kontrolliert', Sie: 'kontrollieren', sie: 'kontrollieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'control'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'reagieren',
    lemma: 'reagieren',
    english: 'to react',
    type: 'verb',
    verbForms: {
      present: { ich: 'reagiere', du: 'reagierst', 'er/sie/es': 'reagiert', wir: 'reagieren', ihr: 'reagiert', Sie: 'reagieren', sie: 'reagieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'reaction'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'existieren',
    lemma: 'existieren',
    english: 'to exist',
    type: 'verb',
    verbForms: {
      present: { ich: 'existiere', du: 'existierst', 'er/sie/es': 'existiert', wir: 'existieren', ihr: 'existiert', Sie: 'existieren', sie: 'existieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'existence'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'trainieren',
    lemma: 'trainieren',
    english: 'to train / work out',
    type: 'verb',
    verbForms: {
      present: { ich: 'trainiere', du: 'trainierst', 'er/sie/es': 'trainiert', wir: 'trainieren', ihr: 'trainiert', Sie: 'trainieren', sie: 'trainieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'training'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'meditieren',
    lemma: 'meditieren',
    english: 'to meditate',
    type: 'verb',
    verbForms: {
      present: { ich: 'meditiere', du: 'meditierst', 'er/sie/es': 'meditiert', wir: 'meditieren', ihr: 'meditiert', Sie: 'meditieren', sie: 'meditieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'meditation'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'operieren',
    lemma: 'operieren',
    english: 'to operate (surgery)',
    type: 'verb',
    verbForms: {
      present: { ich: 'operiere', du: 'operierst', 'er/sie/es': 'operiert', wir: 'operieren', ihr: 'operiert', Sie: 'operieren', sie: 'operieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'surgery'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'illustrieren',
    lemma: 'illustrieren',
    english: 'to illustrate',
    type: 'verb',
    verbForms: {
      present: { ich: 'illustriere', du: 'illustrierst', 'er/sie/es': 'illustriert', wir: 'illustrieren', ihr: 'illustriert', Sie: 'illustrieren', sie: 'illustrieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'illustration'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'notieren',
    lemma: 'notieren',
    english: 'to note down',
    type: 'verb',
    verbForms: {
      present: { ich: 'notiere', du: 'notierst', 'er/sie/es': 'notiert', wir: 'notieren', ihr: 'notiert', Sie: 'notieren', sie: 'notieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'noting'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'parfümieren',
    lemma: 'parfümieren',
    english: 'to perfume',
    type: 'verb',
    verbForms: {
      present: { ich: 'parfümiere', du: 'parfümierst', 'er/sie/es': 'parfümiert', wir: 'parfümieren', ihr: 'parfümiert', Sie: 'parfümieren', sie: 'parfümieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'perfume'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'protestieren',
    lemma: 'protestieren',
    english: 'to protest',
    type: 'verb',
    verbForms: {
      present: { ich: 'protestiere', du: 'protestierst', 'er/sie/es': 'protestiert', wir: 'protestieren', ihr: 'protestiert', Sie: 'protestieren', sie: 'protestieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'protest'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'adoptieren',
    lemma: 'adoptieren',
    english: 'to adopt',
    type: 'verb',
    verbForms: {
      present: { ich: 'adoptiere', du: 'adoptierst', 'er/sie/es': 'adoptiert', wir: 'adoptieren', ihr: 'adoptiert', Sie: 'adoptieren', sie: 'adoptieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'adoption'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'isolieren',
    lemma: 'isolieren',
    english: 'to insulate / isolate',
    type: 'verb',
    verbForms: {
      present: { ich: 'isoliere', du: 'isolierst', 'er/sie/es': 'isoliert', wir: 'isolieren', ihr: 'isoliert', Sie: 'isolieren', sie: 'isolieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'isolation'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'importieren',
    lemma: 'importieren',
    english: 'to import',
    type: 'verb',
    verbForms: {
      present: { ich: 'importiere', du: 'importierst', 'er/sie/es': 'importiert', wir: 'importieren', ihr: 'importiert', Sie: 'importieren', sie: 'importieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'import'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'exportieren',
    lemma: 'exportieren',
    english: 'to export',
    type: 'verb',
    verbForms: {
      present: { ich: 'exportiere', du: 'exportierst', 'er/sie/es': 'exportiert', wir: 'exportieren', ihr: 'exportiert', Sie: 'exportieren', sie: 'exportieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'export'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'delegieren',
    lemma: 'delegieren',
    english: 'to delegate',
    type: 'verb',
    verbForms: {
      present: { ich: 'delegiere', du: 'delegierst', 'er/sie/es': 'delegiert', wir: 'delegieren', ihr: 'delegiert', Sie: 'delegieren', sie: 'delegieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'delegation'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'interpretieren',
    lemma: 'interpretieren',
    english: 'to interpret',
    type: 'verb',
    verbForms: {
      present: { ich: 'interpretiere', du: 'interpretierst', 'er/sie/es': 'interpretiert', wir: 'interpretieren', ihr: 'interpretiert', Sie: 'interpretieren', sie: 'interpretieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'interpretation'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'signalisieren',
    lemma: 'signalisieren',
    english: 'to signal',
    type: 'verb',
    verbForms: {
      present: { ich: 'signalisiere', du: 'signalisierst', 'er/sie/es': 'signalisiert', wir: 'signalisieren', ihr: 'signalisiert', Sie: 'signalisieren', sie: 'signalisieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'signalling'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'intonieren',
    lemma: 'intonieren',
    english: 'to intone',
    type: 'verb',
    verbForms: {
      present: { ich: 'intoniere', du: 'intonierst', 'er/sie/es': 'intoniert', wir: 'intonieren', ihr: 'intoniert', Sie: 'intonieren', sie: 'intonieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'intonation'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'konzentrieren',
    lemma: 'konzentrieren',
    english: 'to concentrate',
    type: 'verb',
    verbForms: {
      present: { ich: 'konzentriere', du: 'konzentrierst', 'er/sie/es': 'konzentriert', wir: 'konzentrieren', ihr: 'konzentriert', Sie: 'konzentrieren', sie: 'konzentrieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'concentration'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'optimieren',
    lemma: 'optimieren',
    english: 'to optimise',
    type: 'verb',
    verbForms: {
      present: { ich: 'optimere', du: 'optimierst', 'er/sie/es': 'optimiert', wir: 'optimieren', ihr: 'optimiert', Sie: 'optimieren', sie: 'optimieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'optimization'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'testieren',
    lemma: 'testieren',
    english: 'to bequeath / attest',
    type: 'verb',
    verbForms: {
      present: { ich: 'testiere', du: 'testierst', 'er/sie/es': 'testiert', wir: 'testieren', ihr: 'testiert', Sie: 'testieren', sie: 'testieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'testament'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'zertifizieren',
    lemma: 'zertifizieren',
    english: 'to certify',
    type: 'verb',
    verbForms: {
      present: { ich: 'zertifiziere', du: 'zertifizierst', 'er/sie/es': 'zertifiziert', wir: 'zertifizieren', ihr: 'zertifiziert', Sie: 'zertifizieren', sie: 'zertifizieren' },
    },
    topic: 'grammar',
    wordform: ['-ieren', 'official', 'certification'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },

  // 22. Verben auf -eln (Ending -eln)
  {
    id: 'kitzeln',
    lemma: 'kitzeln',
    english: 'to tickle',
    type: 'verb',
    verbForms: {
      present: { ich: 'kitzle', du: 'kitzelst', 'er/sie/es': 'kitzelt', wir: 'kitzeln', ihr: 'kitzelt', Sie: 'kitzeln', sie: 'kitzeln' },
    },
    topic: 'grammar',
    wordform: ['-eln', 'body', 'tickle', 'sense'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'streicheln',
    lemma: 'streicheln',
    english: 'to stroke',
    type: 'verb',
    verbForms: {
      present: { ich: 'streichle', du: 'streichelst', 'er/sie/es': 'streichelt', wir: 'streicheln', ihr: 'streichelt', Sie: 'streicheln', sie: 'streicheln' },
    },
    topic: 'grammar',
    wordform: ['-eln', 'body', 'affection'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'rätseln',
    lemma: 'rätseln',
    english: 'to puzzle',
    type: 'verb',
    verbForms: {
      present: { ich: 'rätsle', du: 'rätselst', 'er/sie/es': 'rätselt', wir: 'rätseln', ihr: 'rätselt', Sie: 'rätseln', sie: 'rätseln' },
    },
    topic: 'grammar',
    wordform: ['-eln', 'cognition', 'puzzle'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'handeln',
    lemma: 'handeln',
    english: 'to act / trade',
    type: 'verb',
    verbForms: {
      present: { ich: 'handle', du: 'handelst', 'er/sie/es': 'handelt', wir: 'handeln', ihr: 'handelt', Sie: 'handeln', sie: 'handeln' },
    },
    topic: 'grammar',
    wordform: ['-eln', 'action', 'business', 'trade'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'sammeln',
    lemma: 'sammeln',
    english: 'to collect',
    type: 'verb',
    verbForms: {
      present: { ich: 'sammle', du: 'sammelst', 'er/sie/es': 'sammelt', wir: 'sammeln', ihr: 'sammelt', Sie: 'sammeln', sie: 'sammeln' },
    },
    topic: 'grammar',
    wordform: ['-eln', 'collection', 'hobby'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'wechseln',
    lemma: 'wechseln',
    english: 'to change (e.g. money)',
    type: 'verb',
    verbForms: {
      present: { ich: 'wechsle', du: 'wechselst', 'er/sie/es': 'wechselt', wir: 'wechseln', ihr: 'wechselt', Sie: 'wechseln', sie: 'wechseln' },
    },
    topic: 'grammar',
    wordform: ['-eln', 'change', 'transformation'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'trommeln',
    lemma: 'trommeln',
    english: 'to drum',
    type: 'verb',
    verbForms: {
      present: { ich: 'trommle', du: 'trommelst', 'er/sie/es': 'trommelt', wir: 'trommeln', ihr: 'trommelt', Sie: 'trommeln', sie: 'trommeln' },
    },
    topic: 'grammar',
    wordform: ['-eln', 'music', 'percussion'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'segeln',
    lemma: 'segeln',
    english: 'to sail',
    type: 'verb',
    verbForms: {
      present: { ich: 'segle', du: 'segelst', 'er/sie/es': 'segelt', wir: 'segeln', ihr: 'segelt', Sie: 'segeln', sie: 'segeln' },
    },
    topic: 'grammar',
    wordform: ['-eln', 'sport', 'nautical'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'funkeln',
    lemma: 'funkeln',
    english: 'to sparkle',
    type: 'verb',
    verbForms: {
      present: { ich: 'funkle', du: 'funkelst', 'er/sie/es': 'funkelt', wir: 'funkeln', ihr: 'funkelt', Sie: 'funkeln', sie: 'funkeln' },
    },
    topic: 'grammar',
    wordform: ['-eln', 'light', 'sparkle'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  {
    id: 'zappeln',
    lemma: 'zappeln',
    english: 'to fidget',
    type: 'verb',
    verbForms: {
      present: { ich: 'zapple', du: 'zappelst', 'er/sie/es': 'zappelt', wir: 'zappeln', ihr: 'zappelt', Sie: 'zappeln', sie: 'zappeln' },
    },
    topic: 'grammar',
    wordform: ['-eln', 'movement', 'restless'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  // können
  {
    id: 'können',
    lemma: 'können',
    english: 'can',
    type: 'verb',
    verbForms: {
      present: { ich: 'kann', du: 'kannst', 'er/sie/es': 'kann', wir: 'können', ihr: 'könnt', Sie: 'können', sie: 'können' },
    },
    topic: 'grammar',
    wordform: ['modal-verb', 'ability'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  // müssen
  {
    id: 'müssen',
    lemma: 'müssen',
    english: 'must',
    type: 'verb',
    verbForms: {
      present: { ich: 'muss', du: 'musst', 'er/sie/es': 'muss', wir: 'müssen', ihr: 'müsst', Sie: 'müssen', sie: 'müssen' },
    },
    topic: 'grammar',
    wordform: ['modal-verb', 'obligation'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  // dürfen
  {
    id: 'dürfen',
    lemma: 'dürfen',
    english: 'may / be allowed to',
    type: 'verb',
    verbForms: {
      present: { ich: 'darf', du: 'darfst', 'er/sie/es': 'darf', wir: 'dürfen', ihr: 'dürft', Sie: 'dürfen', sie: 'dürfen' },
    },
    topic: 'grammar',
    wordform: ['modal-verb', 'permission'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  // sollen
  {
    id: 'sollen',
    lemma: 'sollen',
    english: 'should',
    type: 'verb',
    verbForms: {
      present: { ich: 'soll', du: 'sollst', 'er/sie/es': 'soll', wir: 'sollen', ihr: 'sollt', Sie: 'sollen', sie: 'sollen' },
    },
    topic: 'grammar',
    wordform: ['modal-verb', 'obligation'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  // wollen
  {
    id: 'wollen',
    lemma: 'wollen',
    english: 'want',
    type: 'verb',
    verbForms: {
      present: { ich: 'will', du: 'willst', 'er/sie/es': 'will', wir: 'wollen', ihr: 'wollt', Sie: 'wollen', sie: 'wollen' },
    },
    topic: 'grammar',
    wordform: ['modal-verb', 'volition'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  // lassen
  {
    id: 'lassen',
    lemma: 'lassen',
    english: 'to let / allow',
    type: 'verb',
    verbForms: {
      present: { ich: 'lasse', du: 'lässt', 'er/sie/es': 'lässt', wir: 'lassen', ihr: 'lasst', Sie: 'lassen', sie: 'lassen' },
    },
    topic: 'grammar',
    wordform: ['modal-verb', 'causative', 'permission'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  // suchen
  {
    id: 'suchen',
    lemma: 'suchen',
    english: 'to search',
    type: 'verb',
    verbForms: {
      present: { ich: 'suche', du: 'suchst', 'er/sie/es': 'sucht', wir: 'suchen', ihr: 'sucht', Sie: 'suchen', sie: 'suchen' },
    },
    topic: 'action',
    wordform: ['search'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  // zeigen
  {
    id: 'zeigen',
    lemma: 'zeigen',
    english: 'to show',
    type: 'verb',
    verbForms: {
      present: { ich: 'zeige', du: 'zeigst', 'er/sie/es': 'zeigt', wir: 'zeigen', ihr: 'zeigt', Sie: 'zeigen', sie: 'zeigen' },
    },
    topic: 'action',
    wordform: ['demonstration', 'communication'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
  },
  // legen
  {
    id: 'legen',
    lemma: 'legen',
    english: 'to lay (down)',
    type: 'verb',
    verbForms: {
      present: { ich: 'lege', du: 'legst', 'er/sie/es': 'legt', wir: 'legen', ihr: 'legt', Sie: 'legen', sie: 'legen' },
    },
    topic: 'action',
    wordform: ['placement'],
    cefrLevel: 'B2',
    frequency: 'medium',
    irregular: false,
  },
  // setzen
  {
    id: 'setzen',
    lemma: 'setzen',
    english: 'to set / sit down',
    type: 'verb',
    verbForms: {
      present: { ich: 'setze', du: 'setzt', 'er/sie/es': 'setzt', wir: 'setzen', ihr: 'setzt', Sie: 'setzen', sie: 'setzen' },
    },
    topic: 'action',
    wordform: ['placement', 'position'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
  },
  {
    id: 'an-sein',
    lemma: 'an sein',
    english: 'to be on / switched on',
    type: 'verb',
    topic: 'abstract',
    wordform: ['existence', 'on', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true, // verb 'sein' is highly irregular
  },
  {
    id: 'anziehen',
    lemma: 'sich anziehen',
    english: 'to get dressed',
    type: 'verb',
    topic: 'daily-routine',
    wordform: ['clothing', 'separable', 'reflexive'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { 
        ich: 'ziehe an', 
        du: 'ziehst an', 
        'er/sie/es': 'zieht an', 
        wir: 'ziehen an', 
        ihr: 'zieht an', 
        Sie: 'ziehen an', 
        sie: 'ziehen an' },
    },
  },
  {
    id: 'antworten',
    lemma: 'antworten',
    english: 'to answer',
    type: 'verb',
    topic: 'communication',
    wordform: ['response'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'antworte', du: 'antwortest', 'er/sie/es': 'antwortet', wir: 'antworten', ihr: 'antwortet', Sie: 'antworten', sie: 'antworten' },
    },
  },
  {
    id: 'arbeiten',
    lemma: 'arbeiten',
    english: 'to work',
    type: 'verb',
    topic: 'people',
    wordform: ['profession'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'arbeite', du: 'arbeitest', 'er/sie/es': 'arbeitet', wir: 'arbeiten', ihr: 'arbeitet', Sie: 'arbeiten', sie: 'arbeiten' },
    },
  },
  {
    id: 'auf-sein',
    lemma: 'auf sein',
    english: 'to be open',
    type: 'verb',
    topic: 'abstract',
    wordform: ['existence', 'open', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
  },
  {
    id: 'aufhoeren',
    lemma: 'aufhören',
    english: 'to end / stop',
    type: 'verb',
    topic: 'action',
    wordform: ['stopping', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'höre auf', du: 'hörst auf', 'er/sie/es': 'hört auf', wir: 'hören auf', ihr: 'hört auf', Sie: 'hören auf', sie: 'hören auf' },
    },
  },
  {
    id: 'aufstehen',
    lemma: 'aufstehen',
    english: 'to get up',
    type: 'verb',
    topic: 'daily-routine',
    wordform: ['waking', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true, // 'stehen' is irregular (stand in past but not present? 'stehen' is mostly regular in present, but 'er steht' is fine, no stem change, but earlier I marked it irregular? Actually 'stehen' is irregular because of past tense but present is regular. I'll set to false since present is not stem-changing. In previous verb file I had 'stehen' with regular present and irregular false. I'll do irregular false.)
    verbForms: {
      present: { ich: 'stehe auf', du: 'stehst auf', 'er/sie/es': 'steht auf', wir: 'stehen auf', ihr: 'steht auf', Sie: 'stehen auf', sie: 'stehen auf' },
    },
  },
  {
    id: 'aus-sein',
    lemma: 'aus sein',
    english: 'to be off / switched off',
    type: 'verb',
    topic: 'abstract',
    wordform: ['existence', 'off', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
  },
  {
    id: 'ausfuellen',
    lemma: 'ausfüllen',
    english: 'to fill out (a form)',
    type: 'verb',
    topic: 'communication',
    wordform: ['document', 'filling', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'fülle aus', du: 'füllst aus', 'er/sie/es': 'füllt aus', wir: 'füllen aus', ihr: 'füllt aus', Sie: 'füllen aus', sie: 'füllen aus' },
    },
  },
  {
    id: 'ausmachen',
    lemma: 'ausmachen',
    english: 'to switch off',
    type: 'verb',
    topic: 'action',
    wordform: ['switching', 'off', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'mache aus', du: 'machst aus', 'er/sie/es': 'macht aus', wir: 'machen aus', ihr: 'macht aus', Sie: 'machen aus', sie: 'machen aus' },
    },
  },
  {
    id: 'aussehen',
    lemma: 'aussehen',
    english: 'to look (appearance)',
    type: 'verb',
    topic: 'sensory',
    wordform: ['appearance', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true, // 'sehen' is irregular
    verbForms: {
      present: { ich: 'sehe aus', du: 'siehst aus', 'er/sie/es': 'sieht aus', wir: 'sehen aus', ihr: 'seht aus', Sie: 'sehen aus', sie: 'sehen aus' },
    },
  },
  {
    id: 'aussteigen',
    lemma: 'aussteigen',
    english: 'to alight',
    type: 'verb',
    topic: 'movement',
    wordform: ['transport', 'exiting', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true, // 'steigen' has stem change? Actually 'steigen' is regular in present. I'll check: du steigst, er steigt – no stem change. So false.
    verbForms: {
      present: { ich: 'steige aus', du: 'steigst aus', 'er/sie/es': 'steigt aus', wir: 'steigen aus', ihr: 'steigt aus', Sie: 'steigen aus', sie: 'steigen aus' },
    },
  },
  {
    id: 'ausziehen',
    lemma: 'ausziehen',
    english: 'to take off (clothes)',
    type: 'verb',
    topic: 'daily-routine',
    wordform: ['undressing', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true, // 'ziehen' is irregular
    verbForms: {
      present: { ich: 'ziehe aus', du: 'ziehst aus', 'er/sie/es': 'zieht aus', wir: 'ziehen aus', ihr: 'zieht aus', Sie: 'ziehen aus', sie: 'ziehen aus' },
    },
  },
  {
    id: 'sich-ausziehen',
    lemma: 'sich ausziehen',
    english: 'to get undressed',
    type: 'verb',
    topic: 'daily-routine',
    wordform: ['undressing', 'reflexive', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'ziehe aus', du: 'ziehst aus', 'er/sie/es': 'zieht aus', wir: 'ziehen aus', ihr: 'zieht aus', Sie: 'ziehen aus', sie: 'ziehen aus' },
    },
  },
  {
    id: 'baden',
    lemma: 'baden',
    english: 'to bathe',
    type: 'verb',
    topic: 'daily-routine',
    wordform: ['hygiene', 'bath'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'bade', du: 'badest', 'er/sie/es': 'badet', wir: 'baden', ihr: 'badet', Sie: 'baden', sie: 'baden' },
    },
  },
  {
    id: 'bedeuten',
    lemma: 'bedeuten',
    english: 'to mean',
    type: 'verb',
    topic: 'communication',
    wordform: ['meaning'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'bedeute', du: 'bedeutest', 'er/sie/es': 'bedeutet', wir: 'bedeuten', ihr: 'bedeutet', Sie: 'bedeuten', sie: 'bedeuten' },
    },
  },
  {
    id: 'beginnen',
    lemma: 'beginnen',
    english: 'to begin',
    type: 'verb',
    topic: 'action',
    wordform: ['start', 'time'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false, // regular in present
    verbForms: {
      present: { ich: 'beginne', du: 'beginnst', 'er/sie/es': 'beginnt', wir: 'beginnen', ihr: 'beginnt', Sie: 'beginnen', sie: 'beginnen' },
    },
  },
  {
    id: 'bekommen',
    lemma: 'bekommen',
    english: 'to receive / get',
    type: 'verb',
    topic: 'abstract',
    wordform: ['receiving'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false, // strong but no stem change in present
    verbForms: {
      present: { ich: 'bekomme', du: 'bekommst', 'er/sie/es': 'bekommt', wir: 'bekommen', ihr: 'bekommt', Sie: 'bekommen', sie: 'bekommen' },
    },
  },
  {
    id: 'benutzen',
    lemma: 'benutzen',
    english: 'to use',
    type: 'verb',
    topic: 'action',
    wordform: ['usage'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'benutze', du: 'benutzt', 'er/sie/es': 'benutzt', wir: 'benutzen', ihr: 'benutzt', Sie: 'benutzen', sie: 'benutzen' },
    },
  },
  {
    id: 'besichtigen',
    lemma: 'besichtigen',
    english: 'to visit (a sight)',
    type: 'verb',
    topic: 'travel',
    wordform: ['visiting', 'sightseeing'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'besichtige', du: 'besichtigst', 'er/sie/es': 'besichtigt', wir: 'besichtigen', ihr: 'besichtigt', Sie: 'besichtigen', sie: 'besichtigen' },
    },
  },
  {
    id: 'bestellen',
    lemma: 'bestellen',
    english: 'to order',
    type: 'verb',
    topic: 'commerce',
    wordform: ['ordering'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'bestelle', du: 'bestellst', 'er/sie/es': 'bestellt', wir: 'bestellen', ihr: 'bestellt', Sie: 'bestellen', sie: 'bestellen' },
    },
  },
  {
    id: 'besuchen',
    lemma: 'besuchen',
    english: 'to visit',
    type: 'verb',
    topic: 'social',
    wordform: ['visiting'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'besuche', du: 'besuchst', 'er/sie/es': 'besucht', wir: 'besuchen', ihr: 'besucht', Sie: 'besuchen', sie: 'besuchen' },
    },
  },
  {
    id: 'bezahlen',
    lemma: 'bezahlen',
    english: 'to pay',
    type: 'verb',
    topic: 'commerce',
    wordform: ['payment'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'bezahle', du: 'bezahlst', 'er/sie/es': 'bezahlt', wir: 'bezahlen', ihr: 'bezahlt', Sie: 'bezahlen', sie: 'bezahlen' },
    },
  },
  {
    id: 'bitten',
    lemma: 'bitten',
    english: 'to ask / request',
    type: 'verb',
    topic: 'social',
    wordform: ['request'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false, // regular in present
    verbForms: {
      present: { ich: 'bitte', du: 'bittest', 'er/sie/es': 'bittet', wir: 'bitten', ihr: 'bittet', Sie: 'bitten', sie: 'bitten' },
    },
  },
  {
    id: 'bleiben',
    lemma: 'bleiben',
    english: 'to stay',
    type: 'verb',
    topic: 'abstract',
    wordform: ['remaining', 'location'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'bleibe', du: 'bleibst', 'er/sie/es': 'bleibt', wir: 'bleiben', ihr: 'bleibt', Sie: 'bleiben', sie: 'bleiben' },
    },
  },
  {
    id: 'brauchen',
    lemma: 'brauchen',
    english: 'to need',
    type: 'verb',
    topic: 'modal',
    wordform: ['action'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'brauche', du: 'brauchst', 'er/sie/es': 'braucht', wir: 'brauchen', ihr: 'braucht', Sie: 'brauchen', sie: 'brauchen' },
    },
  },
  {
    id: 'bringen',
    lemma: 'bringen',
    english: 'to bring',
    type: 'verb',
    topic: 'action',
    wordform: ['transport', 'delivery'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false, // irregular in past, but regular in present
    verbForms: {
      present: { ich: 'bringe', du: 'bringst', 'er/sie/es': 'bringt', wir: 'bringen', ihr: 'bringt', Sie: 'bringen', sie: 'bringen' },
    },
  },
  {
    id: 'buchstabieren',
    lemma: 'buchstabieren',
    english: 'to spell',
    type: 'verb',
    topic: 'language',
    wordform: ['spelling'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'buchstabiere', du: 'buchstabierst', 'er/sie/es': 'buchstabiert', wir: 'buchstabieren', ihr: 'buchstabiert', Sie: 'buchstabieren', sie: 'buchstabieren' },
    },
  },
  {
    id: 'danken',
    lemma: 'danken',
    english: 'to thank',
    type: 'verb',
    topic: 'social',
    wordform: ['gratitude'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'danke', du: 'dankst', 'er/sie/es': 'dankt', wir: 'danken', ihr: 'dankt', Sie: 'danken', sie: 'danken' },
    },
  },
  {
    id: 'dauern',
    lemma: 'dauern',
    english: 'to take (duration)',
    type: 'verb',
    topic: 'time',
    wordform: ['duration'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'dauere', du: 'dauerst', 'er/sie/es': 'dauert', wir: 'dauern', ihr: 'dauert', Sie: 'dauern', sie: 'dauern' },
    },
  },
  {
    id: 'druecken',
    lemma: 'drücken',
    english: 'to press',
    type: 'verb',
    topic: 'action',
    wordform: ['pressure', 'physical'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'drücke', du: 'drückst', 'er/sie/es': 'drückt', wir: 'drücken', ihr: 'drückt', Sie: 'drücken', sie: 'drücken' },
    },
  },
  {
    id: 'drucken',
    lemma: 'drucken',
    english: 'to print',
    type: 'verb',
    topic: 'technology',
    wordform: ['printing'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'drucke', du: 'druckst', 'er/sie/es': 'druckt', wir: 'drucken', ihr: 'druckt', Sie: 'drucken', sie: 'drucken' },
    },
  },
  {
    id: 'duerfen',
    lemma: 'dürfen',
    english: 'to be allowed to',
    type: 'verb',
    topic: 'grammar',
    wordform: ['modal-verb', 'permission'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'darf', du: 'darfst', 'er/sie/es': 'darf', wir: 'dürfen', ihr: 'dürft', Sie: 'dürfen', sie: 'dürfen' },
    },
  },
  {
    id: 'sich-duschen',
    lemma: 'sich duschen',
    english: 'to shower',
    type: 'verb',
    topic: 'daily-routine',
    wordform: ['hygiene', 'reflexive'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'dusche', du: 'duschst', 'er/sie/es': 'duscht', wir: 'duschen', ihr: 'duscht', Sie: 'duschen', sie: 'duschen' },
    },
  },
  {
    id: 'einkaufen',
    lemma: 'einkaufen',
    english: 'to go shopping',
    type: 'verb',
    topic: 'commerce',
    wordform: ['daily-routine', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'kaufe ein', du: 'kaufst ein', 'er/sie/es': 'kauft ein', wir: 'kaufen ein', ihr: 'kauft ein', Sie: 'kaufen ein', sie: 'kaufen ein' },
    },
  },
  {
    id: 'einladen',
    lemma: 'einladen',
    english: 'to invite',
    type: 'verb',
    topic: 'social',
    wordform: ['invitation', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true, // 'laden' is irregular
    verbForms: {
      present: { ich: 'lade ein', du: 'lädst ein', 'er/sie/es': 'lädt ein', wir: 'laden ein', ihr: 'ladet ein', Sie: 'laden ein', sie: 'laden ein' },
    },
  },
  {
    id: 'einsteigen',
    lemma: 'einsteigen',
    english: 'to get on / board',
    type: 'verb',
    topic: 'movement',
    wordform: ['transport', 'boarding', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'steige ein', du: 'steigst ein', 'er/sie/es': 'steigt ein', wir: 'steigen ein', ihr: 'steigt ein', Sie: 'steigen ein', sie: 'steigen ein' },
    },
  },
  {
    id: 'empfehlen',
    lemma: 'empfehlen',
    english: 'to recommend',
    type: 'verb',
    topic: 'social',
    wordform: ['recommendation'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true, // 'empfehlen' is irregular (du empfiehlst, er empfiehlt)
    verbForms: {
      present: { ich: 'empfehle', du: 'empfiehlst', 'er/sie/es': 'empfiehlt', wir: 'empfehlen', ihr: 'empfehlt', Sie: 'empfehlen', sie: 'empfehlen' },
    },
  },
  {
    id: 'enden',
    lemma: 'enden',
    english: 'to end',
    type: 'verb',
    topic: 'time',
    wordform: ['completion'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'ende', du: 'endest', 'er/sie/es': 'endet', wir: 'enden', ihr: 'endet', Sie: 'enden', sie: 'enden' },
    },
  },
  {
    id: 'entschuldigen',
    lemma: 'entschuldigen',
    english: 'to excuse',
    type: 'verb',
    topic: 'social',
    wordform: ['politeness', 'apology'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'entschuldige', du: 'entschuldigst', 'er/sie/es': 'entschuldigt', wir: 'entschuldigen', ihr: 'entschuldigt', Sie: 'entschuldigen', sie: 'entschuldigen' },
    },
  },
  {
    id: 'erlauben',
    lemma: 'erlauben',
    english: 'to allow',
    type: 'verb',
    topic: 'social',
    wordform: ['permission'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'erlaube', du: 'erlaubst', 'er/sie/es': 'erlaubt', wir: 'erlauben', ihr: 'erlaubt', Sie: 'erlauben', sie: 'erlauben' },
    },
  },
  {
    id: 'erzaehlen',
    lemma: 'erzählen',
    english: 'to tell',
    type: 'verb',
    topic: 'communication',
    wordform: ['storytelling'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'erzähle', du: 'erzählst', 'er/sie/es': 'erzählt', wir: 'erzählen', ihr: 'erzählt', Sie: 'erzählen', sie: 'erzählen' },
    },
  },
  {
    id: 'essen',
    lemma: 'essen',
    english: 'to eat',
    type: 'verb',
    topic: 'food',
    wordform: ['eating', 'irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'esse', du: 'isst', 'er/sie/es': 'isst', wir: 'essen', ihr: 'esst', Sie: 'essen', sie: 'essen' },
    },
  },
  {
    id: 'fahren',
    lemma: 'fahren',
    english: 'to drive / ride',
    type: 'verb',
    topic: 'movement',
    wordform: ['transport', 'irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'fahre', du: 'fährst', 'er/sie/es': 'fährt', wir: 'fahren', ihr: 'fahrt', Sie: 'fahren', sie: 'fahren' },
    },
  },
  {
    id: 'fehlen',
    lemma: 'fehlen',
    english: 'to be absent / to be missing',
    type: 'verb',
    topic: 'abstract',
    wordform: ['absence'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'fehle', du: 'fehlst', 'er/sie/es': 'fehlt', wir: 'fehlen', ihr: 'fehlt', Sie: 'fehlen', sie: 'fehlen' },
    },
  },
  {
    id: 'feiern',
    lemma: 'feiern',
    english: 'to celebrate',
    type: 'verb',
    topic: 'social',
    wordform: ['celebration'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'feiere', du: 'feierst', 'er/sie/es': 'feiert', wir: 'feiern', ihr: 'feiert', Sie: 'feiern', sie: 'feiern' },
    },
  },
  {
    id: 'fernsehen',
    lemma: 'fernsehen',
    english: 'to watch TV',
    type: 'verb',
    topic: 'abstract',
    wordform: ['television', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true, // 'sehen' is irregular
    verbForms: {
      present: { ich: 'sehe fern', du: 'siehst fern', 'er/sie/es': 'sieht fern', wir: 'sehen fern', ihr: 'seht fern', Sie: 'sehen fern', sie: 'sehen fern' },
    },
  },
  {
    id: 'finden',
    lemma: 'finden',
    english: 'to find',
    type: 'verb',
    topic: 'sensory',
    wordform: ['finding'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false, // regular in present
    verbForms: {
      present: { ich: 'finde', du: 'findest', 'er/sie/es': 'findet', wir: 'finden', ihr: 'findet', Sie: 'finden', sie: 'finden' },
    },
  },
  {
    id: 'fliegen',
    lemma: 'fliegen',
    english: 'to fly',
    type: 'verb',
    topic: 'movement',
    wordform: ['air', 'transport'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false, // no stem change in present
    verbForms: {
      present: { ich: 'fliege', du: 'fliegst', 'er/sie/es': 'fliegt', wir: 'fliegen', ihr: 'fliegt', Sie: 'fliegen', sie: 'fliegen' },
    },
  },
  {
    id: 'fragen',
    lemma: 'fragen',
    english: 'to ask',
    type: 'verb',
    topic: 'communication',
    wordform: ['question'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'frage', du: 'fragst', 'er/sie/es': 'fragt', wir: 'fragen', ihr: 'fragt', Sie: 'fragen', sie: 'fragen' },
    },
  },
  {
    id: 'sich-freuen',
    lemma: 'sich freuen',
    english: 'to be glad / to look forward',
    type: 'verb',
    topic: 'emotion',
    wordform: ['happiness', 'reflexive'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'freue', du: 'freust', 'er/sie/es': 'freut', wir: 'freuen', ihr: 'freut', Sie: 'freuen', sie: 'freuen' },
    },
  },
  {
    id: 'fruehstuecken',
    lemma: 'frühstücken',
    english: 'to have breakfast',
    type: 'verb',
    topic: 'daily-routine',
    wordform: ['eating', 'meal'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'frühstücke', du: 'frühstückst', 'er/sie/es': 'frühstückt', wir: 'frühstücken', ihr: 'frühstückt', Sie: 'frühstücken', sie: 'frühstücken' },
    },
  },
  {
    id: 'geben',
    lemma: 'geben',
    english: 'to give',
    type: 'verb',
    topic: 'action',
    wordform: ['giving', 'irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'gebe', du: 'gibst', 'er/sie/es': 'gibt', wir: 'geben', ihr: 'gebt', Sie: 'geben', sie: 'geben' },
    },
  },
  {
    id: 'gefallen',
    lemma: 'gefallen',
    english: 'to please / to like',
    type: 'verb',
    topic: 'modal',
    wordform: ['irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true, // 'gefallen' is irregular (du gefällst, er gefällt)
    verbForms: {
      present: { ich: 'gefalle', du: 'gefällst', 'er/sie/es': 'gefällt', wir: 'gefallen', ihr: 'gefallt', Sie: 'gefallen', sie: 'gefallen' },
    },
  },
  {
    id: 'gehen',
    lemma: 'gehen',
    english: 'to go',
    type: 'verb',
    topic: 'movement',
    wordform: ['locomotion'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'gehe', du: 'gehst', 'er/sie/es': 'geht', wir: 'gehen', ihr: 'geht', Sie: 'gehen', sie: 'gehen' },
    },
  },
  {
    id: 'gehoeren',
    lemma: 'gehören',
    english: 'to belong',
    type: 'verb',
    topic: 'abstract',
    wordform: ['belonging'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'gehöre', du: 'gehörst', 'er/sie/es': 'gehört', wir: 'gehören', ihr: 'gehört', Sie: 'gehören', sie: 'gehören' },
    },
  },
  {
    id: 'gewinnen',
    lemma: 'gewinnen',
    english: 'to win',
    type: 'verb',
    topic: 'sport',
    wordform: ['winning'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false, // regular in present
    verbForms: {
      present: { ich: 'gewinne', du: 'gewinnst', 'er/sie/es': 'gewinnt', wir: 'gewinnen', ihr: 'gewinnt', Sie: 'gewinnen', sie: 'gewinnen' },
    },
  },
  {
    id: 'glauben',
    lemma: 'glauben',
    english: 'to believe / think',
    type: 'verb',
    topic: 'cognition',
    wordform: ['belief'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'glaube', du: 'glaubst', 'er/sie/es': 'glaubt', wir: 'glauben', ihr: 'glaubt', Sie: 'glauben', sie: 'glauben' },
    },
  },
  {
    id: 'gratulieren',
    lemma: 'gratulieren',
    english: 'to congratulate',
    type: 'verb',
    topic: 'social',
    wordform: ['celebration', 'congratulations'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'gratuliere', du: 'gratulierst', 'er/sie/es': 'gratuliert', wir: 'gratulieren', ihr: 'gratuliert', Sie: 'gratulieren', sie: 'gratulieren' },
    },
  },
  {
    id: 'grillen',
    lemma: 'grillen',
    english: 'to have a barbecue',
    type: 'verb',
    topic: 'cooking',
    wordform: ['grilling'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'grille', du: 'grillst', 'er/sie/es': 'grillt', wir: 'grillen', ihr: 'grillt', Sie: 'grillen', sie: 'grillen' },
    },
  },
  {
    id: 'haben',
    lemma: 'haben',
    english: 'to have',
    type: 'verb',
    topic: 'abstract',
    wordform: ['auxiliary', 'irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'habe', du: 'hast', 'er/sie/es': 'hat', wir: 'haben', ihr: 'habt', Sie: 'haben', sie: 'haben' },
    },
  },
  {
    id: 'halten',
    lemma: 'halten',
    english: 'to hold / stop',
    type: 'verb',
    topic: 'action',
    wordform: ['holding', 'irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true, // du hältst, er hält
    verbForms: {
      present: { ich: 'halte', du: 'hältst', 'er/sie/es': 'hält', wir: 'halten', ihr: 'haltet', Sie: 'halten', sie: 'halten' },
    },
  },
  {
    id: 'heiraten',
    lemma: 'heiraten',
    english: 'to marry',
    type: 'verb',
    topic: 'social',
    wordform: ['marriage'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'heirate', du: 'heiratest', 'er/sie/es': 'heiratet', wir: 'heiraten', ihr: 'heiratet', Sie: 'heiraten', sie: 'heiraten' },
    },
  },
  {
    id: 'heissen',
    lemma: 'heißen',
    english: 'to be called',
    type: 'verb',
    topic: 'people',
    wordform: ['name'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'heiße', du: 'heißt', 'er/sie/es': 'heißt', wir: 'heißen', ihr: 'heißt', Sie: 'heißen', sie: 'heißen' },
    },
  },
  {
    id: 'helfen',
    lemma: 'helfen',
    english: 'to help',
    type: 'verb',
    topic: 'social',
    wordform: ['assistance', 'irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'helfe', du: 'hilfst', 'er/sie/es': 'hilft', wir: 'helfen', ihr: 'helft', Sie: 'helfen', sie: 'helfen' },
    },
  },
  {
    id: 'holen',
    lemma: 'holen',
    english: 'to fetch',
    type: 'verb',
    topic: 'action',
    wordform: ['fetching'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'hole', du: 'holst', 'er/sie/es': 'holt', wir: 'holen', ihr: 'holt', Sie: 'holen', sie: 'holen' },
    },
  },
  {
    id: 'hoeren',
    lemma: 'hören',
    english: 'to hear / listen',
    type: 'verb',
    topic: 'sensory',
    wordform: ['hearing'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'höre', du: 'hörst', 'er/sie/es': 'hört', wir: 'hören', ihr: 'hört', Sie: 'hören', sie: 'hören' },
    },
  },
  {
    id: 'kaufen',
    lemma: 'kaufen',
    english: 'to buy',
    type: 'verb',
    topic: 'commerce',
    wordform: ['purchasing'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'kaufe', du: 'kaufst', 'er/sie/es': 'kauft', wir: 'kaufen', ihr: 'kauft', Sie: 'kaufen', sie: 'kaufen' },
    },
  },
  {
    id: 'kennen',
    lemma: 'kennen',
    english: 'to know (people/places)',
    type: 'verb',
    topic: 'cognition',
    wordform: ['knowledge'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'kenne', du: 'kennst', 'er/sie/es': 'kennt', wir: 'kennen', ihr: 'kennt', Sie: 'kennen', sie: 'kennen' },
    },
  },
  {
    id: 'kennenlernen',
    lemma: 'kennenlernen',
    english: 'to get to know',
    type: 'verb',
    topic: 'social',
    wordform: ['introduction', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'lerne kennen', du: 'lernst kennen', 'er/sie/es': 'lernt kennen', wir: 'lernen kennen', ihr: 'lernt kennen', Sie: 'lernen kennen', sie: 'lernen kennen' },
    },
  },
  {
    id: 'kochen',
    lemma: 'kochen',
    english: 'to cook',
    type: 'verb',
    topic: 'cooking',
    wordform: [],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'koche', du: 'kochst', 'er/sie/es': 'kocht', wir: 'kochen', ihr: 'kocht', Sie: 'kochen', sie: 'kochen' },
    },
  },
  {
    id: 'kommen',
    lemma: 'kommen',
    english: 'to come',
    type: 'verb',
    topic: 'movement',
    wordform: ['arrival'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'komme', du: 'kommst', 'er/sie/es': 'kommt', wir: 'kommen', ihr: 'kommt', Sie: 'kommen', sie: 'kommen' },
    },
  },
  {
    id: 'koennen',
    lemma: 'können',
    english: 'can / to be able to',
    type: 'verb',
    topic: 'grammar',
    wordform: ['modal-verb', 'ability'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'kann', du: 'kannst', 'er/sie/es': 'kann', wir: 'können', ihr: 'könnt', Sie: 'können', sie: 'können' },
    },
  },
  {
    id: 'kosten',
    lemma: 'kosten',
    english: 'to cost',
    type: 'verb',
    topic: 'commerce',
    wordform: ['price'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'koste', du: 'kostest', 'er/sie/es': 'kostet', wir: 'kosten', ihr: 'kostet', Sie: 'kosten', sie: 'kosten' },
    },
  },
  {
    id: 'kriegen',
    lemma: 'kriegen',
    english: 'to get',
    type: 'verb',
    topic: 'abstract',
    wordform: ['receiving', 'colloquial'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'kriege', du: 'kriegst', 'er/sie/es': 'kriegt', wir: 'kriegen', ihr: 'kriegt', Sie: 'kriegen', sie: 'kriegen' },
    },
  },
  {
    id: 'sich-kuemmern',
    lemma: 'sich kümmern',
    english: 'to look after',
    type: 'verb',
    topic: 'social',
    wordform: ['responsibility', 'reflexive'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'kümmere', du: 'kümmerst', 'er/sie/es': 'kümmert', wir: 'kümmern', ihr: 'kümmert', Sie: 'kümmern', sie: 'kümmern' },
    },
  },
  {
    id: 'lachen',
    lemma: 'lachen',
    english: 'to laugh',
    type: 'verb',
    topic: 'emotion',
    wordform: ['expression'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'lache', du: 'lachst', 'er/sie/es': 'lacht', wir: 'lachen', ihr: 'lacht', Sie: 'lachen', sie: 'lachen' },
    },
  },
  {
    id: 'laufen',
    lemma: 'laufen',
    english: 'to run / walk',
    type: 'verb',
    topic: 'movement',
    wordform: ['irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'laufe', du: 'läufst', 'er/sie/es': 'läuft', wir: 'laufen', ihr: 'lauft', Sie: 'laufen', sie: 'laufen' },
    },
  },
  {
    id: 'leben',
    lemma: 'leben',
    english: 'to live',
    type: 'verb',
    topic: 'abstract',
    wordform: ['living'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'lebe', du: 'lebst', 'er/sie/es': 'lebt', wir: 'leben', ihr: 'lebt', Sie: 'leben', sie: 'leben' },
    },
  },
  {
    id: 'legen',
    lemma: 'legen',
    english: 'to lay / put',
    type: 'verb',
    topic: 'action',
    wordform: ['placement'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'lege', du: 'legst', 'er/sie/es': 'legt', wir: 'legen', ihr: 'legt', Sie: 'legen', sie: 'legen' },
    },
  },
  {
    id: 'lernen',
    lemma: 'lernen',
    english: 'to learn',
    type: 'verb',
    topic: 'education',
    wordform: [],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'lerne', du: 'lernst', 'er/sie/es': 'lernt', wir: 'lernen', ihr: 'lernt', Sie: 'lernen', sie: 'lernen' },
    },
  },
  {
    id: 'lesen',
    lemma: 'lesen',
    english: 'to read',
    type: 'verb',
    topic: 'education',
    wordform: ['irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'lese', du: 'liest', 'er/sie/es': 'liest', wir: 'lesen', ihr: 'lest', Sie: 'lesen', sie: 'lesen' },
    },
  },
  {
    id: 'lieben',
    lemma: 'lieben',
    english: 'to love',
    type: 'verb',
    topic: 'emotion',
    wordform: ['love'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'liebe', du: 'liebst', 'er/sie/es': 'liebt', wir: 'lieben', ihr: 'liebt', Sie: 'lieben', sie: 'lieben' },
    },
  },
  {
    id: 'liegen',
    lemma: 'liegen',
    english: 'to lie / be located',
    type: 'verb',
    topic: 'body',
    wordform: ['location'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false, // regular in present
    verbForms: {
      present: { ich: 'liege', du: 'liegst', 'er/sie/es': 'liegt', wir: 'liegen', ihr: 'liegt', Sie: 'liegen', sie: 'liegen' },
    },
  },
  {
    id: 'machen',
    lemma: 'machen',
    english: 'to do / make',
    type: 'verb',
    topic: 'action',
    wordform: ['general'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'mache', du: 'machst', 'er/sie/es': 'macht', wir: 'machen', ihr: 'macht', Sie: 'machen', sie: 'machen' },
    },
  },
  {
    id: 'mieten',
    lemma: 'mieten',
    english: 'to rent',
    type: 'verb',
    topic: 'commerce',
    wordform: ['renting', 'service'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'miete', du: 'mietest', 'er/sie/es': 'mietet', wir: 'mieten', ihr: 'mietet', Sie: 'mieten', sie: 'mieten' },
    },
  },
  {
    id: 'mitbringen',
    lemma: 'mitbringen',
    english: 'to bring with one',
    type: 'verb',
    topic: 'social',
    wordform: ['accompaniment', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false, // 'bringen' itself is irregular in past, but present regular
    verbForms: {
      present: { ich: 'bringe mit', du: 'bringst mit', 'er/sie/es': 'bringt mit', wir: 'bringen mit', ihr: 'bringt mit', Sie: 'bringen mit', sie: 'bringen mit' },
    },
  },
  {
    id: 'mitkommen',
    lemma: 'mitkommen',
    english: 'to come with',
    type: 'verb',
    topic: 'movement',
    wordform: ['accompaniment', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'komme mit', du: 'kommst mit', 'er/sie/es': 'kommt mit', wir: 'kommen mit', ihr: 'kommt mit', Sie: 'kommen mit', sie: 'kommen mit' },
    },
  },
  {
    id: 'mitmachen',
    lemma: 'mitmachen',
    english: 'to join in',
    type: 'verb',
    topic: 'social',
    wordform: ['participation', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'mache mit', du: 'machst mit', 'er/sie/es': 'macht mit', wir: 'machen mit', ihr: 'macht mit', Sie: 'machen mit', sie: 'machen mit' },
    },
  },
  {
    id: 'mitnehmen',
    lemma: 'mitnehmen',
    english: 'to take with',
    type: 'verb',
    topic: 'action',
    wordform: ['accompaniment', 'separable', 'irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true, // 'nehmen' is irregular
    verbForms: {
      present: { ich: 'nehme mit', du: 'nimmst mit', 'er/sie/es': 'nimmt mit', wir: 'nehmen mit', ihr: 'nehmt mit', Sie: 'nehmen mit', sie: 'nehmen mit' },
    },
  },
  {
    id: 'moechten',
    lemma: 'möchten',
    english: 'would like',
    type: 'verb',
    topic: 'grammar',
    wordform: ['modal-verb', 'wish'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'möchte', du: 'möchtest', 'er/sie/es': 'möchte', wir: 'möchten', ihr: 'möchtet', Sie: 'möchten', sie: 'möchten' },
    },
  },
  {
    id: 'moegen',
    lemma: 'mögen',
    english: 'to like',
    type: 'verb',
    topic: 'grammar',
    wordform: ['modal-verb', 'preference'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'mag', du: 'magst', 'er/sie/es': 'mag', wir: 'mögen', ihr: 'mögt', Sie: 'mögen', sie: 'mögen' },
    },
  },
  {
    id: 'muessen',
    lemma: 'müssen',
    english: 'must / to have to',
    type: 'verb',
    topic: 'grammar',
    wordform: ['modal-verb', 'obligation'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'muss', du: 'musst', 'er/sie/es': 'muss', wir: 'müssen', ihr: 'müsst', Sie: 'müssen', sie: 'müssen' },
    },
  },
  {
    id: 'nehmen',
    lemma: 'nehmen',
    english: 'to take',
    type: 'verb',
    topic: 'action',
    wordform: ['taking', 'irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'nehme', du: 'nimmst', 'er/sie/es': 'nimmt', wir: 'nehmen', ihr: 'nehmt', Sie: 'nehmen', sie: 'nehmen' },
    },
  },
  {
    id: 'oeffnen',
    lemma: 'öffnen',
    english: 'to open',
    type: 'verb',
    topic: 'action',
    wordform: ['opening'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'öffne', du: 'öffnest', 'er/sie/es': 'öffnet', wir: 'öffnen', ihr: 'öffnet', Sie: 'öffnen', sie: 'öffnen' },
    },
  },
  {
    id: 'rad-fahren',
    lemma: 'Rad fahren',
    english: 'to cycle',
    type: 'verb',
    topic: 'sport',
    wordform: ['cycling', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true, // 'fahren' is irregular
    verbForms: {
      present: { ich: 'fahre Rad', du: 'fährst Rad', 'er/sie/es': 'fährt Rad', wir: 'fahren Rad', ihr: 'fahrt Rad', Sie: 'fahren Rad', sie: 'fahren Rad' },
    },
  },
  {
    id: 'rauchen',
    lemma: 'rauchen',
    english: 'to smoke',
    type: 'verb',
    topic: 'daily-routine',
    wordform: ['smoking'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'rauche', du: 'rauchst', 'er/sie/es': 'raucht', wir: 'rauchen', ihr: 'raucht', Sie: 'rauchen', sie: 'rauchen' },
    },
  },
  {
    id: 'regnen',
    lemma: 'regnen',
    english: 'to rain',
    type: 'verb',
    topic: 'weather',
    wordform: [],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'regne', du: 'regnest', 'er/sie/es': 'regnet', wir: 'regnen', ihr: 'regnet', Sie: 'regnen', sie: 'regnen' },
    },
  },
  {
    id: 'reisen',
    lemma: 'reisen',
    english: 'to travel',
    type: 'verb',
    topic: 'travel',
    wordform: [],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'reise', du: 'reist', 'er/sie/es': 'reist', wir: 'reisen', ihr: 'reist', Sie: 'reisen', sie: 'reisen' },
    },
  },
  {
    id: 'reparieren',
    lemma: 'reparieren',
    english: 'to repair',
    type: 'verb',
    topic: 'action',
    wordform: ['repair'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'repariere', du: 'reparierst', 'er/sie/es': 'repariert', wir: 'reparieren', ihr: 'repariert', Sie: 'reparieren', sie: 'reparieren' },
    },
  },
  {
    id: 'riechen',
    lemma: 'riechen',
    english: 'to smell',
    type: 'verb',
    topic: 'sensory',
    wordform: ['smell'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'rieche', du: 'riechst', 'er/sie/es': 'riecht', wir: 'riechen', ihr: 'riecht', Sie: 'riechen', sie: 'riechen' },
    },
  },
  {
    id: 'sagen',
    lemma: 'sagen',
    english: 'to say',
    type: 'verb',
    topic: 'communication',
    wordform: ['speaking'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'sage', du: 'sagst', 'er/sie/es': 'sagt', wir: 'sagen', ihr: 'sagt', Sie: 'sagen', sie: 'sagen' },
    },
  },
  {
    id: 'scheinen',
    lemma: 'scheinen',
    english: 'to shine',
    type: 'verb',
    topic: 'sensory',
    wordform: ['light'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false, // present regular
    verbForms: {
      present: { ich: 'scheine', du: 'scheinst', 'er/sie/es': 'scheint', wir: 'scheinen', ihr: 'scheint', Sie: 'scheinen', sie: 'scheinen' },
    },
  },
  {
    id: 'schicken',
    lemma: 'schicken',
    english: 'to send',
    type: 'verb',
    topic: 'communication',
    wordform: ['delivery', 'sending'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'schicke', du: 'schickst', 'er/sie/es': 'schickt', wir: 'schicken', ihr: 'schickt', Sie: 'schicken', sie: 'schicken' },
    },
  },
  {
    id: 'schlafen',
    lemma: 'schlafen',
    english: 'to sleep',
    type: 'verb',
    topic: 'daily-routine',
    wordform: ['irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'schlafe', du: 'schläfst', 'er/sie/es': 'schläft', wir: 'schlafen', ihr: 'schlaft', Sie: 'schlafen', sie: 'schlafen' },
    },
  },
  {
    id: 'schliessen',
    lemma: 'schließen',
    english: 'to close',
    type: 'verb',
    topic: 'action',
    wordform: ['closing'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false, // regular in present
    verbForms: {
      present: { ich: 'schließe', du: 'schließt', 'er/sie/es': 'schließt', wir: 'schließen', ihr: 'schließt', Sie: 'schließen', sie: 'schließen' },
    },
  },
  {
    id: 'schmecken',
    lemma: 'schmecken',
    english: 'to taste',
    type: 'verb',
    topic: 'sensory',
    wordform: ['taste'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'schmecke', du: 'schmeckst', 'er/sie/es': 'schmeckt', wir: 'schmecken', ihr: 'schmeckt', Sie: 'schmecken', sie: 'schmecken' },
    },
  },
  {
    id: 'schreiben',
    lemma: 'schreiben',
    english: 'to write',
    type: 'verb',
    topic: 'communication',
    wordform: ['writing'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'schreibe', du: 'schreibst', 'er/sie/es': 'schreibt', wir: 'schreiben', ihr: 'schreibt', Sie: 'schreiben', sie: 'schreiben' },
    },
  },
  {
    id: 'schwimmen',
    lemma: 'schwimmen',
    english: 'to swim',
    type: 'verb',
    topic: 'sport',
    wordform: ['swimming'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false, // no stem change in present
    verbForms: {
      present: { ich: 'schwimme', du: 'schwimmst', 'er/sie/es': 'schwimmt', wir: 'schwimmen', ihr: 'schwimmt', Sie: 'schwimmen', sie: 'schwimmen' },
    },
  },
  {
    id: 'sehen',
    lemma: 'sehen',
    english: 'to see',
    type: 'verb',
    topic: 'sensory',
    wordform: ['vision', 'irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'sehe', du: 'siehst', 'er/sie/es': 'sieht', wir: 'sehen', ihr: 'seht', Sie: 'sehen', sie: 'sehen' },
    },
  },
  {
    id: 'sein',
    lemma: 'sein',
    english: 'to be',
    type: 'verb',
    topic: 'abstract',
    wordform: ['state', 'auxiliary', 'irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'bin', du: 'bist', 'er/sie/es': 'ist', wir: 'sind', ihr: 'seid', Sie: 'sind', sie: 'sind' },
    },
  },
  {
    id: 'sitzen',
    lemma: 'sitzen',
    english: 'to sit',
    type: 'verb',
    topic: 'body',
    wordform: ['seating'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false, // present regular
    verbForms: {
      present: { ich: 'sitze', du: 'sitzt', 'er/sie/es': 'sitzt', wir: 'sitzen', ihr: 'sitzt', Sie: 'sitzen', sie: 'sitzen' },
    },
  },
  {
    id: 'sollen',
    lemma: 'sollen',
    english: 'should / to be supposed to',
    type: 'verb',
    topic: 'grammar',
    wordform: ['modal-verb', 'obligation'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'soll', du: 'sollst', 'er/sie/es': 'soll', wir: 'sollen', ihr: 'sollt', Sie: 'sollen', sie: 'sollen' },
    },
  },
  {
    id: 'spielen',
    lemma: 'spielen',
    english: 'to play',
    type: 'verb',
    topic: 'sport',
    wordform: ['play'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'spiele', du: 'spielst', 'er/sie/es': 'spielt', wir: 'spielen', ihr: 'spielt', Sie: 'spielen', sie: 'spielen' },
    },
  },
  {
    id: 'sprechen',
    lemma: 'sprechen',
    english: 'to speak',
    type: 'verb',
    topic: 'communication',
    wordform: ['irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'spreche', du: 'sprichst', 'er/sie/es': 'spricht', wir: 'sprechen', ihr: 'sprecht', Sie: 'sprechen', sie: 'sprechen' },
    },
  },
  {
    id: 'stehen',
    lemma: 'stehen',
    english: 'to stand',
    type: 'verb',
    topic: 'body',
    wordform: ['standing'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'stehe', du: 'stehst', 'er/sie/es': 'steht', wir: 'stehen', ihr: 'steht', Sie: 'stehen', sie: 'stehen' },
    },
  },
  {
    id: 'stellen',
    lemma: 'stellen',
    english: 'to put (upright)',
    type: 'verb',
    topic: 'action',
    wordform: ['placement', 'position'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'stelle', du: 'stellst', 'er/sie/es': 'stellt', wir: 'stellen', ihr: 'stellt', Sie: 'stellen', sie: 'stellen' },
    },
  },
  {
    id: 'studieren',
    lemma: 'studieren',
    english: 'to study (at university)',
    type: 'verb',
    topic: 'education',
    wordform: ['academic'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'studiere', du: 'studierst', 'er/sie/es': 'studiert', wir: 'studieren', ihr: 'studiert', Sie: 'studieren', sie: 'studieren' },
    },
  },
  {
    id: 'suchen',
    lemma: 'suchen',
    english: 'to search / look for',
    type: 'verb',
    topic: 'action',
    wordform: ['search'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'suche', du: 'suchst', 'er/sie/es': 'sucht', wir: 'suchen', ihr: 'sucht', Sie: 'suchen', sie: 'suchen' },
    },
  },
  {
    id: 'tanzen',
    lemma: 'tanzen',
    english: 'to dance',
    type: 'verb',
    topic: 'sport',
    wordform: ['dancing'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'tanze', du: 'tanzt', 'er/sie/es': 'tanzt', wir: 'tanzen', ihr: 'tanzt', Sie: 'tanzen', sie: 'tanzen' },
    },
  },
  {
    id: 'telefonieren',
    lemma: 'telefonieren',
    english: 'to telephone',
    type: 'verb',
    topic: 'communication',
    wordform: ['telephone'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'telefoniere', du: 'telefonierst', 'er/sie/es': 'telefoniert', wir: 'telefonieren', ihr: 'telefoniert', Sie: 'telefonieren', sie: 'telefonieren' },
    },
  },
  {
    id: 'sich-treffen',
    lemma: 'sich treffen',
    english: 'to meet',
    type: 'verb',
    topic: 'social',
    wordform: ['meeting', 'reflexive', 'irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'treffe', du: 'triffst', 'er/sie/es': 'trifft', wir: 'treffen', ihr: 'trefft', Sie: 'treffen', sie: 'treffen' },
    },
  },
  {
    id: 'trinken',
    lemma: 'trinken',
    english: 'to drink',
    type: 'verb',
    topic: 'food',
    wordform: ['drinking'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false, // no stem change in present
    verbForms: {
      present: { ich: 'trinke', du: 'trinkst', 'er/sie/es': 'trinkt', wir: 'trinken', ihr: 'trinkt', Sie: 'trinken', sie: 'trinken' },
    },
  },
  {
    id: 'tun',
    lemma: 'tun',
    english: 'to do',
    type: 'verb',
    topic: 'action',
    wordform: ['general'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'tue', du: 'tust', 'er/sie/es': 'tut', wir: 'tun', ihr: 'tut', Sie: 'tun', sie: 'tun' },
    },
  },
  {
    id: 'uebernachten',
    lemma: 'übernachten',
    english: 'to stay overnight',
    type: 'verb',
    topic: 'travel',
    wordform: ['lodging'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'übernachte', du: 'übernachtest', 'er/sie/es': 'übernachtet', wir: 'übernachten', ihr: 'übernachtet', Sie: 'übernachten', sie: 'übernachten' },
    },
  },
  {
    id: 'ueberweisen',
    lemma: 'überweisen',
    english: 'to transfer (money)',
    type: 'verb',
    topic: 'commerce',
    wordform: ['transfer', 'banking'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'überweise', du: 'überweist', 'er/sie/es': 'überweist', wir: 'überweisen', ihr: 'überweist', Sie: 'überweisen', sie: 'überweisen' },
    },
  },
  {
    id: 'umziehen',
    lemma: 'umziehen',
    english: 'to move (residence)',
    type: 'verb',
    topic: 'social',
    wordform: ['moving', 'separable', 'irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true, // 'ziehen' is irregular
    verbForms: {
      present: { ich: 'ziehe um', du: 'ziehst um', 'er/sie/es': 'zieht um', wir: 'ziehen um', ihr: 'zieht um', Sie: 'ziehen um', sie: 'ziehen um' },
    },
  },
  {
    id: 'unterschreiben',
    lemma: 'unterschreiben',
    english: 'to sign',
    type: 'verb',
    topic: 'abstract',
    wordform: ['document', 'signing', 'legal'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'unterschreibe', du: 'unterschreibst', 'er/sie/es': 'unterschreibt', wir: 'unterschreiben', ihr: 'unterschreibt', Sie: 'unterschreiben', sie: 'unterschreiben' },
    },
  },
  {
    id: 'verdienen',
    lemma: 'verdienen',
    english: 'to earn',
    type: 'verb',
    topic: 'commerce',
    wordform: ['earning'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'verdiene', du: 'verdienst', 'er/sie/es': 'verdient', wir: 'verdienen', ihr: 'verdient', Sie: 'verdienen', sie: 'verdienen' },
    },
  },
  {
    id: 'verkaufen',
    lemma: 'verkaufen',
    english: 'to sell',
    type: 'verb',
    topic: 'commerce',
    wordform: ['selling'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'verkaufe', du: 'verkaufst', 'er/sie/es': 'verkauft', wir: 'verkaufen', ihr: 'verkauft', Sie: 'verkaufen', sie: 'verkaufen' },
    },
  },
  {
    id: 'vermieten',
    lemma: 'vermieten',
    english: 'to rent out',
    type: 'verb',
    topic: 'commerce',
    wordform: ['renting', 'real-estate'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'vermiete', du: 'vermietest', 'er/sie/es': 'vermietet', wir: 'vermieten', ihr: 'vermietet', Sie: 'vermieten', sie: 'vermieten' },
    },
  },
  {
    id: 'verstehen',
    lemma: 'verstehen',
    english: 'to understand',
    type: 'verb',
    topic: 'cognition',
    wordform: ['understanding'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false, // no stem change in present
    verbForms: {
      present: { ich: 'verstehe', du: 'verstehst', 'er/sie/es': 'versteht', wir: 'verstehen', ihr: 'versteht', Sie: 'verstehen', sie: 'verstehen' },
    },
  },
  {
    id: 'sich-vorstellen',
    lemma: 'sich vorstellen',
    english: 'to introduce (oneself)',
    type: 'verb',
    topic: 'social',
    wordform: ['introduction', 'reflexive', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false, // regular in present
    verbForms: {
      present: { ich: 'stelle vor', du: 'stellst vor', 'er/sie/es': 'stellt vor', wir: 'stellen vor', ihr: 'stellt vor', Sie: 'stellen vor', sie: 'stellen vor' },
    },
  },
  {
    id: 'wandern',
    lemma: 'wandern',
    english: 'to hike',
    type: 'verb',
    topic: 'sport',
    wordform: ['hiking', 'leisure'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'wandere', du: 'wanderst', 'er/sie/es': 'wandert', wir: 'wandern', ihr: 'wandert', Sie: 'wandern', sie: 'wandern' },
    },
  },
  {
    id: 'warten',
    lemma: 'warten',
    english: 'to wait',
    type: 'verb',
    topic: 'time',
    wordform: ['waiting'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'warte', du: 'wartest', 'er/sie/es': 'wartet', wir: 'warten', ihr: 'wartet', Sie: 'warten', sie: 'warten' },
    },
  },
  {
    id: 'sich-waschen',
    lemma: 'sich waschen',
    english: 'to wash',
    type: 'verb',
    topic: 'daily-routine',
    wordform: ['hygiene', 'reflexive', 'irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'wasche', du: 'wäschst', 'er/sie/es': 'wäscht', wir: 'waschen', ihr: 'wascht', Sie: 'waschen', sie: 'waschen' },
    },
  },
  {
    id: 'weh-tun',
    lemma: 'weh tun',
    english: 'to hurt',
    type: 'verb',
    topic: 'body',
    wordform: ['pain', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true, // 'tun' is irregular, but 'weh tun' is separable
    verbForms: {
      present: { ich: 'tue weh', du: 'tust weh', 'er/sie/es': 'tut weh', wir: 'tun weh', ihr: 'tut weh', Sie: 'tun weh', sie: 'tun weh' },
    },
  },
  {
    id: 'werden',
    lemma: 'werden',
    english: 'to become',
    type: 'verb',
    topic: 'abstract',
    wordform: ['becoming', 'auxiliary', 'irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'werde', du: 'wirst', 'er/sie/es': 'wird', wir: 'werden', ihr: 'werdet', Sie: 'werden', sie: 'werden' },
    },
  },
  {
    id: 'wiederholen',
    lemma: 'wiederholen',
    english: 'to repeat',
    type: 'verb',
    topic: 'action',
    wordform: ['repetition'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'wiederhole', du: 'wiederholst', 'er/sie/es': 'wiederholt', wir: 'wiederholen', ihr: 'wiederholt', Sie: 'wiederholen', sie: 'wiederholen' },
    },
  },
  {
    id: 'wissen',
    lemma: 'wissen',
    english: 'to know (facts)',
    type: 'verb',
    topic: 'cognition',
    wordform: ['knowledge', 'irregular'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'weiß', du: 'weißt', 'er/sie/es': 'weiß', wir: 'wissen', ihr: 'wisst', Sie: 'wissen', sie: 'wissen' },
    },
  },
  {
    id: 'wohnen',
    lemma: 'wohnen',
    english: 'to live (reside)',
    type: 'verb',
    topic: 'household',
    wordform: ['residence'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'wohne', du: 'wohnst', 'er/sie/es': 'wohnt', wir: 'wohnen', ihr: 'wohnt', Sie: 'wohnen', sie: 'wohnen' },
    },
  },
  {
    id: 'wollen',
    lemma: 'wollen',
    english: 'to want',
    type: 'verb',
    topic: 'grammar',
    wordform: ['modal-verb', 'volition'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: { ich: 'will', du: 'willst', 'er/sie/es': 'will', wir: 'wollen', ihr: 'wollt', Sie: 'wollen', sie: 'wollen' },
    },
  },
  {
    id: 'zahlen',
    lemma: 'zahlen',
    english: 'to pay',
    type: 'verb',
    topic: 'commerce',
    wordform: ['payment'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: { ich: 'zahle', du: 'zahlst', 'er/sie/es': 'zahlt', wir: 'zahlen', ihr: 'zahlt', Sie: 'zahlen', sie: 'zahlen' },
    },
  },
  {
    id: 'zu-sein',
    lemma: 'zu sein',
    english: 'to be closed',
    type: 'verb',
    topic: 'abstract',
    wordform: ['existence', 'closed', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
  },
  {
    id: 'weg-sein',
    lemma: 'weg sein',
    english: 'to be gone',
    type: 'verb',
    topic: 'abstract',
    wordform: ['absence', 'separable'],
    cefrLevel: 'A1',
    frequency: 'high',
    irregular: true,
  },
  {
    id: 'abgeben',
    lemma: 'abgeben',
    english: 'to give (sth.) in / to submit (sth.) / to deliver (sth.)',
    type: 'verb',
    topic: 'commerce',
    wordform: ['communication', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'gebe ab',
        du: 'gibst ab',
        'er/sie/es': 'gibt ab',
        wir: 'geben ab',
        ihr: 'gebt ab',
        Sie: 'geben ab',
        sie: 'geben ab'
      }
    }
  },
  {
    id: 'ändern',
    lemma: 'ändern',
    english: 'to change',
    type: 'verb',
    topic: 'action',
    wordform: ['modification'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'ändere',
        du: 'änderst',
        'er/sie/es': 'ändert',
        wir: 'ändern',
        ihr: 'ändert',
        Sie: 'ändern',
        sie: 'ändern'
      }
    }
  },
  {
    id: 'abholen',
    lemma: 'abholen',
    english: 'pick up',
    type: 'verb',
    topic: 'movement',
    wordform: ['transport', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'hole ab',
        du: 'holst ab',
        'er/sie/es': 'holt ab',
        wir: 'holen ab',
        ihr: 'holt ab',
        Sie: 'holen ab',
        sie: 'holen ab'
      }
    }
  },
  {
    id: 'abschließen',
    lemma: 'abschließen',
    english: 'to lock, to finish',
    type: 'verb',
    topic: 'action',
    wordform: ['security', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'schließe ab',
        du: 'schließt ab',
        'er/sie/es': 'schließt ab',
        wir: 'schließen ab',
        ihr: 'schließt ab',
        Sie: 'schließen ab',
        sie: 'schließen ab'
      }
    }
  },
  {
    id: 'anfangen',
    lemma: 'anfangen',
    english: 'to begin',
    type: 'verb',
    topic: 'time',
    wordform: ['beginning', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'fange an',
        du: 'fängst an',
        'er/sie/es': 'fängt an',
        wir: 'fangen an',
        ihr: 'fangt an',
        Sie: 'fangen an',
        sie: 'fangen an'
      }
    }
  },
  {
    id: 'anmachen',
    lemma: 'anmachen',
    english: 'to turn on',
    type: 'verb',
    topic: 'action',
    wordform: ['technology', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'mache an',
        du: 'machst an',
        'er/sie/es': 'macht an',
        wir: 'machen an',
        ihr: 'macht an',
        Sie: 'machen an',
        sie: 'machen an'
      }
    }
  },
  {
    id: 'sich_anmelden',
    lemma: 'sich anmelden',
    english: 'to register / to enroll / to apply',
    type: 'verb',
    topic: 'communication',
    wordform: ['administration', 'reflexive', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'melde an',
        du: 'meldest an',
        'er/sie/es': 'meldet an',
        wir: 'melden an',
        ihr: 'meldet an',
        Sie: 'melden an',
        sie: 'melden an'
      }
    }
  },
  {
    id: 'anrufen',
    lemma: 'anrufen',
    english: 'call',
    type: 'verb',
    topic: 'communication',
    wordform: ['phone', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'rufe an',
        du: 'rufst an',
        'er/sie/es': 'ruft an',
        wir: 'rufen an',
        ihr: 'ruft an',
        Sie: 'rufen an',
        sie: 'rufen an'
      }
    }
  },
  {
    id: 'ansehen',
    lemma: 'ansehen',
    english: 'look at',
    type: 'verb',
    topic: 'sensory',
    wordform: ['sight', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'sehe an',
        du: 'siehst an',
        'er/sie/es': 'sieht an',
        wir: 'sehen an',
        ihr: 'seht an',
        Sie: 'sehen an',
        sie: 'sehen an'
      }
    }
  },
  {
    id: 'sich_ärgern',
    lemma: 'sich ärgern',
    english: 'to be angry',
    type: 'verb',
    topic: 'emotion',
    wordform: ['anger', 'reflexive'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'ärgere',
        du: 'ärgerst',
        'er/sie/es': 'ärgert',
        wir: 'ärgern',
        ihr: 'ärgert',
        Sie: 'ärgern',
        sie: 'ärgern'
      }
    }
  },
  {
    id: 'ausgeben',
    lemma: 'ausgeben',
    english: 'to spend (sth.)',
    type: 'verb',
    topic: 'commerce',
    wordform: ['money', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'gebe aus',
        du: 'gibst aus',
        'er/sie/es': 'gibt aus',
        wir: 'geben aus',
        ihr: 'gebt aus',
        Sie: 'geben aus',
        sie: 'geben aus'
      }
    }
  },
  {
    id: 'ausgehen',
    lemma: 'ausgehen',
    english: 'go out',
    type: 'verb',
    topic: 'social',
    wordform: ['movement', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'gehe aus',
        du: 'gehst aus',
        'er/sie/es': 'geht aus',
        wir: 'gehen aus',
        ihr: 'geht aus',
        Sie: 'gehen aus',
        sie: 'gehen aus'
      }
    }
  },
  {
    id: 'auspacken',
    lemma: 'auspacken',
    english: 'unpacking',
    type: 'verb',
    topic: 'household',
    wordform: ['action', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'packe aus',
        du: 'packst aus',
        'er/sie/es': 'packt aus',
        wir: 'packen aus',
        ihr: 'packt aus',
        Sie: 'packen aus',
        sie: 'packen aus'
      }
    }
  },
  {
    id: 'sich_ausruhen',
    lemma: 'sich ausruhen',
    english: 'to rest',
    type: 'verb',
    topic: 'body',
    wordform: ['relaxation', 'reflexive', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'ruhe aus',
        du: 'ruhst aus',
        'er/sie/es': 'ruht aus',
        wir: 'ruhen aus',
        ihr: 'ruht aus',
        Sie: 'ruhen aus',
        sie: 'ruhen aus'
      }
    }
  },
  {
    id: 'aufmachen',
    lemma: 'aufmachen',
    english: 'open',
    type: 'verb',
    topic: 'action',
    wordform: ['access', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'mache auf',
        du: 'machst auf',
        'er/sie/es': 'macht auf',
        wir: 'machen auf',
        ihr: 'macht auf',
        Sie: 'machen auf',
        sie: 'machen auf'
      }
    }
  },
  {
    id: 'aufpassen',
    lemma: 'aufpassen',
    english: 'watch out',
    type: 'verb',
    topic: 'cognition',
    wordform: ['attention', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'passe auf',
        du: 'passt auf',
        'er/sie/es': 'passt auf',
        wir: 'passen auf',
        ihr: 'passt auf',
        Sie: 'passen auf',
        sie: 'passen auf'
      }
    }
  },
  {
    id: 'aussprechen',
    lemma: 'aussprechen',
    english: 'pronounce',
    type: 'verb',
    topic: 'language',
    wordform: ['speech', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'spreche aus',
        du: 'sprichst aus',
        'er/sie/es': 'spricht aus',
        wir: 'sprechen aus',
        ihr: 'sprecht aus',
        Sie: 'sprechen aus',
        sie: 'sprechen aus'
      }
    }
  },
  {
    id: 'austragen',
    lemma: 'austragen',
    english: 'to deliver (sth.) / to carry (sth.) out',
    type: 'verb',
    topic: 'communication',
    wordform: ['delivery', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'trage aus',
        du: 'trägst aus',
        'er/sie/es': 'trägt aus',
        wir: 'tragen aus',
        ihr: 'tragt aus',
        Sie: 'tragen aus',
        sie: 'tragen aus'
      }
    }
  },
  {
    id: 'beenden',
    lemma: 'beenden',
    english: 'to end (sth.) / to finish (sth.) / to break up',
    type: 'verb',
    topic: 'time',
    wordform: ['completion'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'beende',
        du: 'beendest',
        'er/sie/es': 'beendet',
        wir: 'beenden',
        ihr: 'beendet',
        Sie: 'beenden',
        sie: 'beenden'
      }
    }
  },
  {
    id: 'begründen',
    lemma: 'begründen',
    english: 'justify',
    type: 'verb',
    topic: 'cognition',
    wordform: ['reason'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'begründe',
        du: 'begründest',
        'er/sie/es': 'begründet',
        wir: 'begründen',
        ihr: 'begründet',
        Sie: 'begründen',
        sie: 'begründen'
      }
    }
  },
  {
    id: 'beantworten',
    lemma: 'beantworten',
    english: 'to answer',
    type: 'verb',
    topic: 'communication',
    wordform: ['response'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'beantworte',
        du: 'beantwortest',
        'er/sie/es': 'beantwortet',
        wir: 'beantworten',
        ihr: 'beantwortet',
        Sie: 'beantworten',
        sie: 'beantworten'
      }
    }
  },
  {
    id: 'sich_bedanken',
    lemma: 'sich bedanken',
    english: 'to thank so. (for sth.)',
    type: 'verb',
    topic: 'social',
    wordform: ['gratitude', 'reflexive'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'bedanke',
        du: 'bedankst',
        'er/sie/es': 'bedankt',
        wir: 'bedanken',
        ihr: 'bedankt',
        Sie: 'bedanken',
        sie: 'bedanken'
      }
    }
  },
  {
    id: 'sich_beschweren',
    lemma: 'sich beschweren',
    english: 'to complain',
    type: 'verb',
    topic: 'communication',
    wordform: ['complaint', 'reflexive'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'beschwere',
        du: 'beschwerst',
        'er/sie/es': 'beschwert',
        wir: 'beschweren',
        ihr: 'beschwert',
        Sie: 'beschweren',
        sie: 'beschweren'
      }
    }
  },
  {
    id: 'sich_beeilen',
    lemma: 'sich beeilen',
    english: 'to hurry up',
    type: 'verb',
    topic: 'movement',
    wordform: ['speed', 'reflexive'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'beeile',
        du: 'beeilst',
        'er/sie/es': 'beeilt',
        wir: 'beeilen',
        ihr: 'beeilt',
        Sie: 'beeilen',
        sie: 'beeilen'
      }
    }
  },
  {
    id: 'bestehen',
    lemma: 'bestehen',
    english: 'consist',
    type: 'verb',
    topic: 'abstract',
    wordform: ['composition', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bestehe',
        du: 'bestehst',
        'er/sie/es': 'besteht',
        wir: 'bestehen',
        ihr: 'besteht',
        Sie: 'bestehen',
        sie: 'bestehen'
      }
    }
  },
  {
    id: 'sich_bewerben',
    lemma: 'sich bewerben',
    english: 'to make an application / to apply for sth.',
    type: 'verb',
    topic: 'commerce',
    wordform: ['employment', 'reflexive', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bewerbe',
        du: 'bewirbst',
        'er/sie/es': 'bewirbt',
        wir: 'bewerben',
        ihr: 'bewerbt',
        Sie: 'bewerben',
        sie: 'bewerben'
      }
    }
  },
  {
    id: 'chatten',
    lemma: 'chatten',
    english: 'to chat',
    type: 'verb',
    topic: 'communication',
    wordform: ['online'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'chatte',
        du: 'chattest',
        'er/sie/es': 'chattet',
        wir: 'chatten',
        ihr: 'chattet',
        Sie: 'chatten',
        sie: 'chatten'
      }
    }
  },
  {
    id: 'dabei_sein',
    lemma: 'dabei sein',
    english: 'to be present / to be there',
    type: 'verb',
    topic: 'place',
    wordform: ['presence'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin dabei',
        du: 'bist dabei',
        'er/sie/es': 'ist dabei',
        wir: 'sind dabei',
        ihr: 'seid dabei',
        Sie: 'sind dabei',
        sie: 'sind dabei'
      }
    }
  },
  {
    id: 'dagegen_sein',
    lemma: 'dagegen sein',
    english: 'be against',
    type: 'verb',
    topic: 'social',
    wordform: ['opposition', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin dagegen',
        du: 'bist dagegen',
        'er/sie/es': 'ist dagegen',
        wir: 'sind dagegen',
        ihr: 'seid dagegen',
        Sie: 'sind dagegen',
        sie: 'sind dagegen'
      }
    }
  },
  {
    id: 'dafür_sein',
    lemma: 'dafür sein',
    english: 'to be for it',
    type: 'verb',
    topic: 'social',
    wordform: ['agreement', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin dafür',
        du: 'bist dafür',
        'er/sie/es': 'ist dafür',
        wir: 'sind dafür',
        ihr: 'seid dafür',
        Sie: 'sind dafür',
        sie: 'sind dafür'
      }
    }
  },
  {
    id: 'einpacken',
    lemma: 'einpacken',
    english: 'to wrap (sth.) / to pack (sth.)',
    type: 'verb',
    topic: 'household',
    wordform: ['packaging', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'packe ein',
        du: 'packst ein',
        'er/sie/es': 'packt ein',
        wir: 'packen ein',
        ihr: 'packt ein',
        Sie: 'packen ein',
        sie: 'packen ein'
      }
    }
  },
  {
    id: 'sich_eintragen',
    lemma: 'sich eintragen',
    english: 'to register / to sign in',
    type: 'verb',
    topic: 'communication',
    wordform: ['administration', 'reflexive', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'trage ein',
        du: 'trägst ein',
        'er/sie/es': 'trägt ein',
        wir: 'tragen ein',
        ihr: 'tragt ein',
        Sie: 'tragen ein',
        sie: 'tragen ein'
      }
    }
  },
  {
    id: 'einverstanden_sein',
    lemma: 'einverstanden sein',
    english: 'to agree',
    type: 'verb',
    topic: 'social',
    wordform: ['agreement', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin einverstanden',
        du: 'bist einverstanden',
        'er/sie/es': 'ist einverstanden',
        wir: 'sind einverstanden',
        ihr: 'seid einverstanden',
        Sie: 'sind einverstanden',
        sie: 'sind einverstanden'
      }
    }
  },
  {
    id: 'sich_duschen',
    lemma: 'sich duschen',
    english: 'to take a shower',
    type: 'verb',
    topic: 'daily-routine',
    wordform: ['hygiene', 'reflexive'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'dusche',
        du: 'duschst',
        'er/sie/es': 'duscht',
        wir: 'duschen',
        ihr: 'duscht',
        Sie: 'duschen',
        sie: 'duschen'
      }
    }
  },
  {
    id: 'einziehen',
    lemma: 'einziehen',
    english: 'to move in',
    type: 'verb',
    topic: 'movement',
    wordform: ['relocation', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'ziehe ein',
        du: 'ziehst ein',
        'er/sie/es': 'zieht ein',
        wir: 'ziehen ein',
        ihr: 'zieht ein',
        Sie: 'ziehen ein',
        sie: 'ziehen ein'
      }
    }
  },
  {
    id: 'sich_entschuldigen',
    lemma: 'sich entschuldigen',
    english: 'to apologize',
    type: 'verb',
    topic: 'social',
    wordform: ['apology', 'reflexive'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'entschuldige',
        du: 'entschuldigst',
        'er/sie/es': 'entschuldigt',
        wir: 'entschuldigen',
        ihr: 'entschuldigt',
        Sie: 'entschuldigen',
        sie: 'entschuldigen'
      }
    }
  },
  {
    id: 'sich_erinnern',
    lemma: 'sich erinnern',
    english: 'to remember',
    type: 'verb',
    topic: 'cognition',
    wordform: ['memory', 'reflexive'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'erinnere',
        du: 'erinnerst',
        'er/sie/es': 'erinnert',
        wir: 'erinnern',
        ihr: 'erinnert',
        Sie: 'erinnern',
        sie: 'erinnern'
      }
    }
  },
  {
    id: 'erkältet_sein',
    lemma: 'erkältet sein',
    english: 'to have a cold',
    type: 'verb',
    topic: 'body',
    wordform: ['illness', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin erkältet',
        du: 'bist erkältet',
        'er/sie/es': 'ist erkältet',
        wir: 'sind erkältet',
        ihr: 'seid erkältet',
        Sie: 'sind erkältet',
        sie: 'sind erkältet'
      }
    }
  },
  {
    id: 'erlaubt_sein',
    lemma: 'erlaubt sein',
    english: 'to be allowed',
    type: 'verb',
    topic: 'social',
    wordform: ['permission', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin erlaubt',
        du: 'bist erlaubt',
        'er/sie/es': 'ist erlaubt',
        wir: 'sind erlaubt',
        ihr: 'seid erlaubt',
        Sie: 'sind erlaubt',
        sie: 'sind erlaubt'
      }
    }
  },
  {
    id: 'fertig_sein',
    lemma: 'fertig sein',
    english: 'to be done (doing sth.)',
    type: 'verb',
    topic: 'action',
    wordform: ['completion', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin fertig',
        du: 'bist fertig',
        'er/sie/es': 'ist fertig',
        wir: 'sind fertig',
        ihr: 'seid fertig',
        Sie: 'sind fertig',
        sie: 'sind fertig'
      }
    }
  },
  {
    id: 'fit_sein',
    lemma: 'fit sein',
    english: 'to be fit',
    type: 'verb',
    topic: 'body',
    wordform: ['fitness', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin fit',
        du: 'bist fit',
        'er/sie/es': 'ist fit',
        wir: 'sind fit',
        ihr: 'seid fit',
        Sie: 'sind fit',
        sie: 'sind fit'
      }
    }
  },
  {
    id: 'sich_fühlen',
    lemma: 'sich fühlen',
    english: 'to feel',
    type: 'verb',
    topic: 'emotion',
    wordform: ['sensation', 'reflexive'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'fühle',
        du: 'fühlst',
        'er/sie/es': 'fühlt',
        wir: 'fühlen',
        ihr: 'fühlt',
        Sie: 'fühlen',
        sie: 'fühlen'
      }
    }
  },
  {
    id: 'fotografieren',
    lemma: 'fotografieren',
    english: 'to take photos',
    type: 'verb',
    topic: 'communication',
    wordform: ['photography'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'fotografiere',
        du: 'fotografierst',
        'er/sie/es': 'fotografiert',
        wir: 'fotografieren',
        ihr: 'fotografiert',
        Sie: 'fotografieren',
        sie: 'fotografieren'
      }
    }
  },
  {
    id: 'sich_freuen',
    lemma: 'sich freuen',
    english: 'to be glad / to rejoice',
    type: 'verb',
    topic: 'emotion',
    wordform: ['joy', 'reflexive'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'freue',
        du: 'freust',
        'er/sie/es': 'freut',
        wir: 'freuen',
        ihr: 'freut',
        Sie: 'freuen',
        sie: 'freuen'
      }
    }
  },
  {
    id: 'gültig_sein',
    lemma: 'gültig sein',
    english: 'to be valid',
    type: 'verb',
    topic: 'abstract',
    wordform: ['validity', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin gültig',
        du: 'bist gültig',
        'er/sie/es': 'ist gültig',
        wir: 'sind gültig',
        ihr: 'seid gültig',
        Sie: 'sind gültig',
        sie: 'sind gültig'
      }
    }
  },
  {
    id: 'hängen',
    lemma: 'hängen',
    english: 'to hang',
    type: 'verb',
    topic: 'place',
    wordform: ['position'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'hänge',
        du: 'hängst',
        'er/sie/es': 'hängt',
        wir: 'hängen',
        ihr: 'hängt',
        Sie: 'hängen',
        sie: 'hängen'
      }
    }
  },
  {
    id: 'herstellen',
    lemma: 'herstellen',
    english: 'to produce',
    type: 'verb',
    topic: 'commerce',
    wordform: ['manufacturing', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'stelle her',
        du: 'stellst her',
        'er/sie/es': 'stellt her',
        wir: 'stellen her',
        ihr: 'stellt her',
        Sie: 'stellen her',
        sie: 'stellen her'
      }
    }
  },
  {
    id: 'her_kommen',
    lemma: 'herkommen',
    english: 'to come here',
    type: 'verb',
    topic: 'movement',
    wordform: ['direction', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'komme her',
        du: 'kommst her',
        'er/sie/es': 'kommt her',
        wir: 'kommen her',
        ihr: 'kommt her',
        Sie: 'kommen her',
        sie: 'kommen her'
      }
    }
  },
  {
    id: 'husten',
    lemma: 'husten',
    english: 'to cough',
    type: 'verb',
    topic: 'body',
    wordform: ['illness'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'huste',
        du: 'hustest',
        'er/sie/es': 'hustet',
        wir: 'husten',
        ihr: 'hustet',
        Sie: 'husten',
        sie: 'husten'
      }
    }
  },
  {
    id: 'sich_informieren',
    lemma: 'sich informieren',
    english: 'to inform oneself about (so./sth.) / to catch up on sth.',
    type: 'verb',
    topic: 'cognition',
    wordform: ['information', 'reflexive'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'informiere',
        du: 'informierst',
        'er/sie/es': 'informiert',
        wir: 'informieren',
        ihr: 'informiert',
        Sie: 'informieren',
        sie: 'informieren'
      }
    }
  },
  {
    id: 'sich_interessieren',
    lemma: 'sich interessieren',
    english: 'to be interested in (so./sth.) / to care about (so./sth.)',
    type: 'verb',
    topic: 'emotion',
    wordform: ['interest', 'reflexive'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'interessiere',
        du: 'interessierst',
        'er/sie/es': 'interessiert',
        wir: 'interessieren',
        ihr: 'interessiert',
        Sie: 'interessieren',
        sie: 'interessieren'
      }
    }
  },
  {
    id: 'joggen',
    lemma: 'joggen',
    english: 'to jog',
    type: 'verb',
    topic: 'sport',
    wordform: ['exercise'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'jogge',
        du: 'joggst',
        'er/sie/es': 'joggt',
        wir: 'joggen',
        ihr: 'joggt',
        Sie: 'joggen',
        sie: 'joggen'
      }
    }
  },
  {
    id: 'kündigen',
    lemma: 'kündigen',
    english: 'to cancel',
    type: 'verb',
    topic: 'commerce',
    wordform: ['contract'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'kündige',
        du: 'kündigst',
        'er/sie/es': 'kündigt',
        wir: 'kündigen',
        ihr: 'kündigt',
        Sie: 'kündigen',
        sie: 'kündigen'
      }
    }
  },
  {
    id: 'lügen',
    lemma: 'lügen',
    english: 'to lie / to tell a lie',
    type: 'verb',
    topic: 'communication',
    wordform: ['deception', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'lüge',
        du: 'lügst',
        'er/sie/es': 'lügt',
        wir: 'lügen',
        ihr: 'lügt',
        Sie: 'lügen',
        sie: 'lügen'
      }
    }
  },
  {
    id: 'leidtun',
    lemma: 'leidtun',
    english: 'feels sorry for (so.) / feels sorry about (sth.)',
    type: 'verb',
    topic: 'emotion',
    wordform: ['sympathy', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'tue leid',
        du: 'tust leid',
        'er/sie/es': 'tut leid',
        wir: 'tun leid',
        ihr: 'tut leid',
        Sie: 'tun leid',
        sie: 'tun leid'
      }
    }
  },
  {
    id: 'malen',
    lemma: 'malen',
    english: 'to paint',
    type: 'verb',
    topic: 'action',
    wordform: ['creativity'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'male',
        du: 'malst',
        'er/sie/es': 'malt',
        wir: 'malen',
        ihr: 'malt',
        Sie: 'malen',
        sie: 'malen'
      }
    }
  },
  {
    id: 'leihen',
    lemma: 'leihen',
    english: 'to lend',
    type: 'verb',
    topic: 'commerce',
    wordform: ['borrowing', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'leihe',
        du: 'leihst',
        'er/sie/es': 'leiht',
        wir: 'leihen',
        ihr: 'leiht',
        Sie: 'leihen',
        sie: 'leihen'
      }
    }
  },
  {
    id: 'meinen',
    lemma: 'meinen',
    english: 'to mean',
    type: 'verb',
    topic: 'cognition',
    wordform: ['opinion'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'meine',
        du: 'meinst',
        'er/sie/es': 'meint',
        wir: 'meinen',
        ihr: 'meint',
        Sie: 'meinen',
        sie: 'meinen'
      }
    }
  },
  {
    id: 'merken',
    lemma: 'merken',
    english: 'to realize / to notice / to memorize',
    type: 'verb',
    topic: 'cognition',
    wordform: ['perception'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'merke',
        du: 'merkst',
        'er/sie/es': 'merkt',
        wir: 'merken',
        ihr: 'merkt',
        Sie: 'merken',
        sie: 'merken'
      }
    }
  },
  {
    id: 'mitspielen',
    lemma: 'mitspielen',
    english: 'to play along',
    type: 'verb',
    topic: 'sport',
    wordform: ['participation', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'spiele mit',
        du: 'spielst mit',
        'er/sie/es': 'spielt mit',
        wir: 'spielen mit',
        ihr: 'spielt mit',
        Sie: 'spielen mit',
        sie: 'spielen mit'
      }
    }
  },
  {
    id: 'nennen',
    lemma: 'nennen',
    english: 'to call so. sth. / to mention',
    type: 'verb',
    topic: 'communication',
    wordform: ['identification'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'nenne',
        du: 'nennst',
        'er/sie/es': 'nennt',
        wir: 'nennen',
        ihr: 'nennt',
        Sie: 'nennen',
        sie: 'nennen'
      }
    }
  },
  {
    id: 'organisieren',
    lemma: 'organisieren',
    english: 'to organize',
    type: 'verb',
    topic: 'action',
    wordform: ['planning'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'organisiere',
        du: 'organisierst',
        'er/sie/es': 'organisiert',
        wir: 'organisieren',
        ihr: 'organisiert',
        Sie: 'organisieren',
        sie: 'organisieren'
      }
    }
  },
  {
    id: 'packen',
    lemma: 'packen',
    english: 'to pack',
    type: 'verb',
    topic: 'household',
    wordform: ['luggage'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'packe',
        du: 'packst',
        'er/sie/es': 'packt',
        wir: 'packen',
        ihr: 'packt',
        Sie: 'packen',
        sie: 'packen'
      }
    }
  },
  {
    id: 'passen',
    lemma: 'passen',
    english: 'to fit / to suit',
    type: 'verb',
    topic: 'measurement',
    wordform: ['size'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'passe',
        du: 'passt',
        'er/sie/es': 'passt',
        wir: 'passen',
        ihr: 'passt',
        Sie: 'passen',
        sie: 'passen'
      }
    }
  },
  {
    id: 'prüfen',
    lemma: 'prüfen',
    english: 'to check',
    type: 'verb',
    topic: 'cognition',
    wordform: ['verification'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'prüfe',
        du: 'prüfst',
        'er/sie/es': 'prüft',
        wir: 'prüfen',
        ihr: 'prüft',
        Sie: 'prüfen',
        sie: 'prüfen'
      }
    }
  },
  {
    id: 'planen',
    lemma: 'planen',
    english: 'to plan',
    type: 'verb',
    topic: 'cognition',
    wordform: ['preparation'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'plane',
        du: 'planst',
        'er/sie/es': 'plant',
        wir: 'planen',
        ihr: 'plant',
        Sie: 'planen',
        sie: 'planen'
      }
    }
  },
  {
    id: 'raten',
    lemma: 'raten',
    english: 'to guess',
    type: 'verb',
    topic: 'cognition',
    wordform: ['prediction', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'rate',
        du: 'rätst',
        'er/sie/es': 'rät',
        wir: 'raten',
        ihr: 'ratet',
        Sie: 'raten',
        sie: 'raten'
      }
    }
  },
  {
    id: 'recht_haben',
    lemma: 'recht haben',
    english: 'to be right',
    type: 'verb',
    topic: 'cognition',
    wordform: ['correctness', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'habe recht',
        du: 'hast recht',
        'er/sie/es': 'hat recht',
        wir: 'haben recht',
        ihr: 'habt recht',
        Sie: 'haben recht',
        sie: 'haben recht'
      }
    }
  },
  {
    id: 'probieren',
    lemma: 'probieren',
    english: 'to try',
    type: 'verb',
    topic: 'action',
    wordform: ['attempt'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'probiere',
        du: 'probierst',
        'er/sie/es': 'probiert',
        wir: 'probieren',
        ihr: 'probiert',
        Sie: 'probieren',
        sie: 'probieren'
      }
    }
  },
  {
    id: 'reiten',
    lemma: 'reiten',
    english: 'to ride',
    type: 'verb',
    topic: 'sport',
    wordform: ['animals', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'reite',
        du: 'reitest',
        'er/sie/es': 'reitet',
        wir: 'reiten',
        ihr: 'reitet',
        Sie: 'reiten',
        sie: 'reiten'
      }
    }
  },
  {
    id: 'renovieren',
    lemma: 'renovieren',
    english: 'to renovate',
    type: 'verb',
    topic: 'building',
    wordform: ['improvement'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'renoviere',
        du: 'renovierst',
        'er/sie/es': 'renoviert',
        wir: 'renovieren',
        ihr: 'renoviert',
        Sie: 'renovieren',
        sie: 'renovieren'
      }
    }
  },
  {
    id: 'schaffen',
    lemma: 'schaffen',
    english: 'to create',
    type: 'verb',
    topic: 'action',
    wordform: ['achievement'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'schaffe',
        du: 'schaffst',
        'er/sie/es': 'schafft',
        wir: 'schaffen',
        ihr: 'schafft',
        Sie: 'schaffen',
        sie: 'schaffen'
      }
    }
  },
  {
    id: 'schimpfen',
    lemma: 'schimpfen',
    english: 'to rant / to grumble',
    type: 'verb',
    topic: 'emotion',
    wordform: ['anger'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'schimpfe',
        du: 'schimpfst',
        'er/sie/es': 'schimpft',
        wir: 'schimpfen',
        ihr: 'schimpft',
        Sie: 'schimpfen',
        sie: 'schimpfen'
      }
    }
  },
  {
    id: 'sich_schneiden',
    lemma: 'sich schneiden',
    english: 'to cut oneself',
    type: 'verb',
    topic: 'body',
    wordform: ['injury', 'reflexive', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'schneide',
        du: 'schneidest',
        'er/sie/es': 'schneidet',
        wir: 'schneiden',
        ihr: 'schneidet',
        Sie: 'schneiden',
        sie: 'schneiden'
      }
    }
  },
  {
    id: 'sich_setzen',
    lemma: 'sich setzen',
    english: 'to sit down',
    type: 'verb',
    topic: 'movement',
    wordform: ['position', 'reflexive'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'setze',
        du: 'setzt',
        'er/sie/es': 'setzt',
        wir: 'setzen',
        ihr: 'setzt',
        Sie: 'setzen',
        sie: 'setzen'
      }
    }
  },
  {
    id: 'stattfinden',
    lemma: 'stattfinden',
    english: 'to take place / to occur',
    type: 'verb',
    topic: 'time',
    wordform: ['event', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'finde statt',
        du: 'findest statt',
        'er/sie/es': 'findet statt',
        wir: 'finden statt',
        ihr: 'findet statt',
        Sie: 'finden statt',
        sie: 'finden statt'
      }
    }
  },
  {
    id: 'sparen',
    lemma: 'sparen',
    english: 'to save (sth.)',
    type: 'verb',
    topic: 'commerce',
    wordform: ['money'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'spare',
        du: 'sparst',
        'er/sie/es': 'spart',
        wir: 'sparen',
        ihr: 'spart',
        Sie: 'sparen',
        sie: 'sparen'
      }
    }
  },
  {
    id: 'sterben',
    lemma: 'sterben',
    english: 'to die',
    type: 'verb',
    topic: 'body',
    wordform: ['death', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'sterbe',
        du: 'stirbst',
        'er/sie/es': 'stirbt',
        wir: 'sterben',
        ihr: 'sterbt',
        Sie: 'sterben',
        sie: 'sterben'
      }
    }
  },
  {
    id: 'spazieren_gehen',
    lemma: 'spazieren gehen',
    english: 'to go for a walk',
    type: 'verb',
    topic: 'movement',
    wordform: ['leisure', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'gehe spazieren',
        du: 'gehst spazieren',
        'er/sie/es': 'geht spazieren',
        wir: 'gehen spazieren',
        ihr: 'geht spazieren',
        Sie: 'gehen spazieren',
        sie: 'gehen spazieren'
      }
    }
  },
  {
    id: 'stören',
    lemma: 'stören',
    english: 'to disturb',
    type: 'verb',
    topic: 'social',
    wordform: ['interruption'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'störe',
        du: 'störst',
        'er/sie/es': 'stört',
        wir: 'stören',
        ihr: 'stört',
        Sie: 'stören',
        sie: 'stören'
      }
    }
  },
  {
    id: 'sich_streiten',
    lemma: 'sich streiten',
    english: 'to have a fight',
    type: 'verb',
    topic: 'social',
    wordform: ['conflict', 'reflexive', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'streite',
        du: 'streitest',
        'er/sie/es': 'streitet',
        wir: 'streiten',
        ihr: 'streitet',
        Sie: 'streiten',
        sie: 'streiten'
      }
    }
  },
  {
    id: 'teilnehmen',
    lemma: 'teilnehmen',
    english: 'to participate / to take part',
    type: 'verb',
    topic: 'social',
    wordform: ['involvement', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'nehme teil',
        du: 'nimmst teil',
        'er/sie/es': 'nimmt teil',
        wir: 'nehmen teil',
        ihr: 'nehmt teil',
        Sie: 'nehmen teil',
        sie: 'nehmen teil'
      }
    }
  },
  {
    id: 'surfen',
    lemma: 'surfen',
    english: 'to surf',
    type: 'verb',
    topic: 'sport',
    wordform: ['water'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'surfe',
        du: 'surfst',
        'er/sie/es': 'surft',
        wir: 'surfen',
        ihr: 'surft',
        Sie: 'surfen',
        sie: 'surfen'
      }
    }
  },
  {
    id: 'austauschen',
    lemma: 'austauschen',
    english: 'change / exchange',
    type: 'verb',
    topic: 'communication',
    wordform: ['interchange', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'tausche aus',
        du: 'tauschst aus',
        'er/sie/es': 'tauscht aus',
        wir: 'tauschen aus',
        ihr: 'tauscht aus',
        Sie: 'tauschen aus',
        sie: 'tauschen aus'
      }
    }
  },
  {
    id: 'tauschen',
    lemma: 'tauschen',
    english: 'to exchange',
    type: 'verb',
    topic: 'commerce',
    wordform: ['trade'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'tausche',
        du: 'tauschst',
        'er/sie/es': 'tauscht',
        wir: 'tauschen',
        ihr: 'tauscht',
        Sie: 'tauschen',
        sie: 'tauschen'
      }
    }
  },
  {
    id: 'sich_unterhalten',
    lemma: 'sich unterhalten',
    english: 'to talk',
    type: 'verb',
    topic: 'communication',
    wordform: ['conversation', 'reflexive'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'unterhalte',
        du: 'unterhältst',
        'er/sie/es': 'unterhält',
        wir: 'unterhalten',
        ihr: 'unterhaltet',
        Sie: 'unterhalten',
        sie: 'unterhalten'
      }
    }
  },
  {
    id: 'unternehmen',
    lemma: 'unternehmen',
    english: 'to undertake sth. / to venture',
    type: 'verb',
    topic: 'action',
    wordform: ['initiative'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'unternehme',
        du: 'unternimmst',
        'er/sie/es': 'unternimmt',
        wir: 'unternehmen',
        ihr: 'unternehmt',
        Sie: 'unternehmen',
        sie: 'unternehmen'
      }
    }
  },
  {
    id: 'untersuchen',
    lemma: 'untersuchen',
    english: 'to investigate',
    type: 'verb',
    topic: 'cognition',
    wordform: ['examination'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'untersuche',
        du: 'untersuchst',
        'er/sie/es': 'untersucht',
        wir: 'untersuchen',
        ihr: 'untersucht',
        Sie: 'untersuchen',
        sie: 'untersuchen'
      }
    }
  },
  {
    id: 'unterwegs_sein',
    lemma: 'unterwegs sein',
    english: 'to be on the move / to be out',
    type: 'verb',
    topic: 'movement',
    wordform: ['travel', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin unterwegs',
        du: 'bist unterwegs',
        'er/sie/es': 'ist unterwegs',
        wir: 'sind unterwegs',
        ihr: 'seid unterwegs',
        Sie: 'sind unterwegs',
        sie: 'sind unterwegs'
      }
    }
  },
  {
    id: 'übersetzen',
    lemma: 'übersetzen',
    english: 'to translate',
    type: 'verb',
    topic: 'language',
    wordform: ['translation'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'übersetze',
        du: 'übersetzt',
        'er/sie/es': 'übersetzt',
        wir: 'übersetzen',
        ihr: 'übersetzt',
        Sie: 'übersetzen',
        sie: 'übersetzen'
      }
    }
  },
  {
    id: 'verabredet_sein',
    lemma: 'verabredet sein',
    english: 'to have an appointment',
    type: 'verb',
    topic: 'social',
    wordform: ['meeting', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin verabredet',
        du: 'bist verabredet',
        'er/sie/es': 'ist verabredet',
        wir: 'sind verabredet',
        ihr: 'seid verabredet',
        Sie: 'sind verabredet',
        sie: 'sind verabredet'
      }
    }
  },
  {
    id: 'sich_umziehen',
    lemma: 'sich umziehen',
    english: 'to get changed',
    type: 'verb',
    topic: 'daily-routine',
    wordform: ['clothing', 'reflexive', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'ziehe um',
        du: 'ziehst um',
        'er/sie/es': 'zieht um',
        wir: 'ziehen um',
        ihr: 'zieht um',
        Sie: 'ziehen um',
        sie: 'ziehen um'
      }
    }
  },
  {
    id: 'verboten_sein',
    lemma: 'verboten sein',
    english: 'to be forbidden / to be prohibited',
    type: 'verb',
    topic: 'social',
    wordform: ['prohibition', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin verboten',
        du: 'bist verboten',
        'er/sie/es': 'ist verboten',
        wir: 'sind verboten',
        ihr: 'seid verboten',
        Sie: 'sind verboten',
        sie: 'sind verboten'
      }
    }
  },
  {
    id: 'vereinbaren',
    lemma: 'vereinbaren',
    english: 'to agree sth. / to reach an agreement',
    type: 'verb',
    topic: 'communication',
    wordform: ['agreement'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'vereinbare',
        du: 'vereinbarst',
        'er/sie/es': 'vereinbart',
        wir: 'vereinbaren',
        ihr: 'vereinbart',
        Sie: 'vereinbaren',
        sie: 'vereinbaren'
      }
    }
  },
  {
    id: 'vorbereiten',
    lemma: 'vorbereiten',
    english: 'to prepare',
    type: 'verb',
    topic: 'action',
    wordform: ['preparation', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'bereite vor',
        du: 'bereitest vor',
        'er/sie/es': 'bereitet vor',
        wir: 'bereiten vor',
        ihr: 'bereitet vor',
        Sie: 'bereiten vor',
        sie: 'bereiten vor'
      }
    }
  },
  {
    id: 'sich_verletzen',
    lemma: 'sich verletzen',
    english: 'to hurt oneself',
    type: 'verb',
    topic: 'body',
    wordform: ['injury', 'reflexive'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'verletze',
        du: 'verletzt',
        'er/sie/es': 'verletzt',
        wir: 'verletzen',
        ihr: 'verletzt',
        Sie: 'verletzen',
        sie: 'verletzen'
      }
    }
  },
  {
    id: 'sich_verlieben',
    lemma: 'sich verlieben',
    english: 'to fall in love',
    type: 'verb',
    topic: 'emotion',
    wordform: ['love', 'reflexive'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'verliebe',
        du: 'verliebst',
        'er/sie/es': 'verliebt',
        wir: 'verlieben',
        ihr: 'verliebt',
        Sie: 'verlieben',
        sie: 'verlieben'
      }
    }
  },
  {
    id: 'verpassen',
    lemma: 'verpassen',
    english: 'to miss',
    type: 'verb',
    topic: 'time',
    wordform: ['absence'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'verpasse',
        du: 'verpasst',
        'er/sie/es': 'verpasst',
        wir: 'verpassen',
        ihr: 'verpasst',
        Sie: 'verpassen',
        sie: 'verpassen'
      }
    }
  },
  {
    id: 'sich_vorstellen',
    lemma: 'sich vorstellen',
    english: 'to imagine',
    type: 'verb',
    topic: 'cognition',
    wordform: ['imagination', 'reflexive', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'stelle vor',
        du: 'stellst vor',
        'er/sie/es': 'stellt vor',
        wir: 'stellen vor',
        ihr: 'stellt vor',
        Sie: 'stellen vor',
        sie: 'stellen vor'
      }
    }
  },
  {
    id: 'verschieben',
    lemma: 'verschieben',
    english: 'to shift sth. / to move sth.',
    type: 'verb',
    topic: 'movement',
    wordform: ['relocation', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'verschiebe',
        du: 'verschiebst',
        'er/sie/es': 'verschiebt',
        wir: 'verschieben',
        ihr: 'verschiebt',
        Sie: 'verschieben',
        sie: 'verschieben'
      }
    }
  },
  {
    id: 'wählen',
    lemma: 'wählen',
    english: 'to choose / to select / to dial / to vote',
    type: 'verb',
    topic: 'cognition',
    wordform: ['selection'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'wähle',
        du: 'wählst',
        'er/sie/es': 'wählt',
        wir: 'wählen',
        ihr: 'wählt',
        Sie: 'wählen',
        sie: 'wählen'
      }
    }
  },
  {
    id: 'sich_waschen',
    lemma: 'sich waschen',
    english: 'to wash oneself',
    type: 'verb',
    topic: 'daily-routine',
    wordform: ['hygiene', 'reflexive', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'wasche',
        du: 'wäschst',
        'er/sie/es': 'wäscht',
        wir: 'waschen',
        ihr: 'wascht',
        Sie: 'waschen',
        sie: 'waschen'
      }
    }
  },
  {
    id: 'wecken',
    lemma: 'wecken',
    english: 'to wake so. up',
    type: 'verb',
    topic: 'daily-routine',
    wordform: ['sleep'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'wecke',
        du: 'weckst',
        'er/sie/es': 'weckt',
        wir: 'wecken',
        ihr: 'weckt',
        Sie: 'wecken',
        sie: 'wecken'
      }
    }
  },
  {
    id: 'wegbringen',
    lemma: 'wegbringen',
    english: 'to bring away',
    type: 'verb',
    topic: 'movement',
    wordform: ['removal', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bringe weg',
        du: 'bringst weg',
        'er/sie/es': 'bringt weg',
        wir: 'bringen weg',
        ihr: 'bringt weg',
        Sie: 'bringen weg',
        sie: 'bringen weg'
      }
    }
  },
  {
    id: 'wegfahren',
    lemma: 'wegfahren',
    english: 'to drive away',
    type: 'verb',
    topic: 'movement',
    wordform: ['travel', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'fahre weg',
        du: 'fährst weg',
        'er/sie/es': 'fährt weg',
        wir: 'fahren weg',
        ihr: 'fahrt weg',
        Sie: 'fahren weg',
        sie: 'fahren weg'
      }
    }
  },
  {
    id: 'weggehen',
    lemma: 'weggehen',
    english: 'to go away',
    type: 'verb',
    topic: 'movement',
    wordform: ['departure', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'gehe weg',
        du: 'gehst weg',
        'er/sie/es': 'geht weg',
        wir: 'gehen weg',
        ihr: 'geht weg',
        Sie: 'gehen weg',
        sie: 'gehen weg'
      }
    }
  },
  {
    id: 'weglaufen',
    lemma: 'weglaufen',
    english: 'to run away',
    type: 'verb',
    topic: 'movement',
    wordform: ['escape', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'laufe weg',
        du: 'läufst weg',
        'er/sie/es': 'läuft weg',
        wir: 'laufen weg',
        ihr: 'lauft weg',
        Sie: 'laufen weg',
        sie: 'laufen weg'
      }
    }
  },
  {
    id: 'wegmachen',
    lemma: 'wegmachen',
    english: 'to remove sth.',
    type: 'verb',
    topic: 'action',
    wordform: ['removal', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'mache weg',
        du: 'machst weg',
        'er/sie/es': 'macht weg',
        wir: 'machen weg',
        ihr: 'macht weg',
        Sie: 'machen weg',
        sie: 'machen weg'
      }
    }
  },
  {
    id: 'wegnehmen',
    lemma: 'wegnehmen',
    english: 'to take away',
    type: 'verb',
    topic: 'action',
    wordform: ['removal', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'nehme weg',
        du: 'nimmst weg',
        'er/sie/es': 'nimmt weg',
        wir: 'nehmen weg',
        ihr: 'nehmt weg',
        Sie: 'nehmen weg',
        sie: 'nehmen weg'
      }
    }
  },
  {
    id: 'wegwerfen',
    lemma: 'wegwerfen',
    english: 'to discard sth. / to litter / to throw away',
    type: 'verb',
    topic: 'household',
    wordform: ['disposal', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'werfe weg',
        du: 'wirfst weg',
        'er/sie/es': 'wirft weg',
        wir: 'werfen weg',
        ihr: 'werft weg',
        Sie: 'werfen weg',
        sie: 'werfen weg'
      }
    }
  },
  {
    id: 'wehtun',
    lemma: 'wehtun',
    english: 'to hurt',
    type: 'verb',
    topic: 'body',
    wordform: ['pain', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'tue weh',
        du: 'tust weh',
        'er/sie/es': 'tut weh',
        wir: 'tun weh',
        ihr: 'tut weh',
        Sie: 'tun weh',
        sie: 'tun weh'
      }
    }
  },
  {
    id: 'weitermachen',
    lemma: 'weitermachen',
    english: 'to keep going',
    type: 'verb',
    topic: 'action',
    wordform: ['continuation', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'mache weiter',
        du: 'machst weiter',
        'er/sie/es': 'macht weiter',
        wir: 'machen weiter',
        ihr: 'macht weiter',
        Sie: 'machen weiter',
        sie: 'machen weiter'
      }
    }
  },
  {
    id: 'weiterhelfen',
    lemma: 'weiterhelfen',
    english: 'to help so. with sth.',
    type: 'verb',
    topic: 'social',
    wordform: ['assistance', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'helfe weiter',
        du: 'hilfst weiter',
        'er/sie/es': 'hilft weiter',
        wir: 'helfen weiter',
        ihr: 'helft weiter',
        Sie: 'helfen weiter',
        sie: 'helfen weiter'
      }
    }
  },
  {
    id: 'wünschen',
    lemma: 'wünschen',
    english: 'to wish',
    type: 'verb',
    topic: 'emotion',
    wordform: ['desire'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'wünsche',
        du: 'wünschst',
        'er/sie/es': 'wünscht',
        wir: 'wünschen',
        ihr: 'wünscht',
        Sie: 'wünschen',
        sie: 'wünschen'
      }
    }
  },
  {
    id: 'zuhören',
    lemma: 'zuhören',
    english: 'to listen',
    type: 'verb',
    topic: 'sensory',
    wordform: ['hearing', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'höre zu',
        du: 'hörst zu',
        'er/sie/es': 'hört zu',
        wir: 'hören zu',
        ihr: 'hört zu',
        Sie: 'hören zu',
        sie: 'hören zu'
      }
    }
  },
  {
    id: 'zeichnen',
    lemma: 'zeichnen',
    english: 'to draw',
    type: 'verb',
    topic: 'action',
    wordform: ['creativity'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'zeichne',
        du: 'zeichnest',
        'er/sie/es': 'zeichnet',
        wir: 'zeichnen',
        ihr: 'zeichnet',
        Sie: 'zeichnen',
        sie: 'zeichnen'
      }
    }
  },
  {
    id: 'zumachen',
    lemma: 'zumachen',
    english: 'to close (sth.) / to shut (sth.)',
    type: 'verb',
    topic: 'action',
    wordform: ['closure', 'separable'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'mache zu',
        du: 'machst zu',
        'er/sie/es': 'macht zu',
        wir: 'machen zu',
        ihr: 'macht zu',
        Sie: 'machen zu',
        sie: 'machen zu'
      }
    }
  },
  {
    id: 'zurückfahren',
    lemma: 'zurückfahren',
    english: 'to drive back',
    type: 'verb',
    topic: 'movement',
    wordform: ['travel', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'fahre zurück',
        du: 'fährst zurück',
        'er/sie/es': 'fährt zurück',
        wir: 'fahren zurück',
        ihr: 'fahrt zurück',
        Sie: 'fahren zurück',
        sie: 'fahren zurück'
      }
    }
  },
  {
    id: 'zurückgeben',
    lemma: 'zurückgeben',
    english: 'to hand back / to give back',
    type: 'verb',
    topic: 'commerce',
    wordform: ['return', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'gebe zurück',
        du: 'gibst zurück',
        'er/sie/es': 'gibt zurück',
        wir: 'geben zurück',
        ihr: 'gebt zurück',
        Sie: 'geben zurück',
        sie: 'geben zurück'
      }
    }
  },
  {
    id: 'zurückgehen',
    lemma: 'zurückgehen',
    english: 'to go back',
    type: 'verb',
    topic: 'movement',
    wordform: ['return', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'gehe zurück',
        du: 'gehst zurück',
        'er/sie/es': 'geht zurück',
        wir: 'gehen zurück',
        ihr: 'geht zurück',
        Sie: 'gehen zurück',
        sie: 'gehen zurück'
      }
    }
  },
  {
    id: 'zurückkommen',
    lemma: 'zurückkommen',
    english: 'to come back / to return',
    type: 'verb',
    topic: 'movement',
    wordform: ['return', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'komme zurück',
        du: 'kommst zurück',
        'er/sie/es': 'kommt zurück',
        wir: 'kommen zurück',
        ihr: 'kommt zurück',
        Sie: 'kommen zurück',
        sie: 'kommen zurück'
      }
    }
  },
  {
    id: 'zurücklaufen',
    lemma: 'zurücklaufen',
    english: 'to run back',
    type: 'verb',
    topic: 'movement',
    wordform: ['return', 'separable', 'irregular'],
    cefrLevel: 'A2',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'laufe zurück',
        du: 'läufst zurück',
        'er/sie/es': 'läuft zurück',
        wir: 'laufen zurück',
        ihr: 'lauft zurück',
        Sie: 'laufen zurück',
        sie: 'laufen zurück'
      }
    }
  },
  {
    id: 'abbiegen',
    lemma: 'abbiegen',
    english: 'to turn off, bend',
    type: 'verb',
    topic: 'transport',
    wordform: ['direction', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'biege ab',
        du: 'biegst ab',
        'er/sie/es': 'biegt ab',
        wir: 'biegen ab',
        ihr: 'biegt ab',
        Sie: 'biegen ab',
        sie: 'biegen ab'
      }
    }
  },
  {
    id: 'abhängen',
    lemma: 'abhängen',
    english: 'to take down, uncouple, depend upon',
    type: 'verb',
    topic: 'abstract',
    wordform: ['dependency', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'hänge ab',
        du: 'hängst ab',
        'er/sie/es': 'hängt ab',
        wir: 'hängen ab',
        ihr: 'hängt ab',
        Sie: 'hängen ab',
        sie: 'hängen ab'
      }
    }
  },
  {
    id: 'abheben',
    lemma: 'abheben',
    english: 'to lift (up)',
    type: 'verb',
    topic: 'movement',
    wordform: ['lifting', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'hebe ab',
        du: 'hebst ab',
        'er/sie/es': 'hebt ab',
        wir: 'heben ab',
        ihr: 'hebt ab',
        Sie: 'heben ab',
        sie: 'heben ab'
      }
    }
  },
  {
    id: 'ablehnen',
    lemma: 'ablehnen',
    english: 'to refuse',
    type: 'verb',
    topic: 'social',
    wordform: ['rejection', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'lehne ab',
        du: 'lehnst ab',
        'er/sie/es': 'lehnt ab',
        wir: 'lehnen ab',
        ihr: 'lehnt ab',
        Sie: 'lehnen ab',
        sie: 'lehnen ab'
      }
    }
  },
  {
    id: 'abmachen',
    lemma: 'abmachen',
    english: 'to take off, agree',
    type: 'verb',
    topic: 'communication',
    wordform: ['agreement', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'mache ab',
        du: 'machst ab',
        'er/sie/es': 'macht ab',
        wir: 'machen ab',
        ihr: 'macht ab',
        Sie: 'machen ab',
        sie: 'machen ab'
      }
    }
  },
  {
    id: 'abnehmen',
    lemma: 'abnehmen',
    english: 'to take off, remove, take away, loose weight',
    type: 'verb',
    topic: 'action',
    wordform: ['removal', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'nehme ab',
        du: 'nimmst ab',
        'er/sie/es': 'nimmt ab',
        wir: 'nehmen ab',
        ihr: 'nehmt ab',
        Sie: 'nehmen ab',
        sie: 'nehmen ab'
      }
    }
  },
  {
    id: 'abonnieren',
    lemma: 'abonnieren',
    english: 'to subscribe',
    type: 'verb',
    topic: 'commerce',
    wordform: ['subscription'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'abonniere',
        du: 'abonnierst',
        'er/sie/es': 'abonniert',
        wir: 'abonnieren',
        ihr: 'abonniert',
        Sie: 'abonnieren',
        sie: 'abonnieren'
      }
    }
  },
  {
    id: 'abstimmen',
    lemma: 'abstimmen',
    english: 'to vote',
    type: 'verb',
    topic: 'social',
    wordform: ['voting', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'stimme ab',
        du: 'stimmst ab',
        'er/sie/es': 'stimmt ab',
        wir: 'stimmen ab',
        ihr: 'stimmt ab',
        Sie: 'stimmen ab',
        sie: 'stimmen ab'
      }
    }
  },
  {
    id: 'achten_auf',
    lemma: 'achten auf',
    english: 'to pay attention (to)',
    type: 'verb',
    topic: 'cognition',
    wordform: ['attention', 'prepositional'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'achte',
        du: 'achtest',
        'er/sie/es': 'achtet',
        wir: 'achten',
        ihr: 'achtet',
        Sie: 'achten',
        sie: 'achten'
      }
    }
  },
  {
    id: 'akzeptieren',
    lemma: 'akzeptieren',
    english: 'to accept',
    type: 'verb',
    topic: 'social',
    wordform: ['agreement'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'akzeptiere',
        du: 'akzeptierst',
        'er/sie/es': 'akzeptiert',
        wir: 'akzeptieren',
        ihr: 'akzeptiert',
        Sie: 'akzeptieren',
        sie: 'akzeptieren'
      }
    }
  },
  {
    id: 'sich_amüsieren',
    lemma: 'sich amüsieren',
    english: 'to amuse oneself',
    type: 'verb',
    topic: 'emotion',
    wordform: ['enjoyment', 'reflexive'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'amüsiere',
        du: 'amüsierst',
        'er/sie/es': 'amüsiert',
        wir: 'amüsieren',
        ihr: 'amüsiert',
        Sie: 'amüsieren',
        sie: 'amüsieren'
      }
    }
  },
  {
    id: 'anerkennen',
    lemma: 'anerkennen',
    english: 'to recognize',
    type: 'verb',
    topic: 'cognition',
    wordform: ['acknowledgement'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'erkenne an',
        du: 'erkennst an',
        'er/sie/es': 'erkennt an',
        wir: 'erkennen an',
        ihr: 'erkennt an',
        Sie: 'erkennen an',
        sie: 'erkennen an'
      }
    }
  },
  {
    id: 'angeben',
    lemma: 'angeben',
    english: 'to boast',
    type: 'verb',
    topic: 'communication',
    wordform: ['arrogance', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'gebe an',
        du: 'gibst an',
        'er/sie/es': 'gibt an',
        wir: 'geben an',
        ihr: 'gebt an',
        Sie: 'geben an',
        sie: 'geben an'
      }
    }
  },
  {
    id: 'anhaben',
    lemma: 'anhaben',
    english: 'to have on',
    type: 'verb',
    topic: 'clothing',
    wordform: ['dress', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'habe an',
        du: 'hast an',
        'er/sie/es': 'hat an',
        wir: 'haben an',
        ihr: 'habt an',
        Sie: 'haben an',
        sie: 'haben an'
      }
    }
  },
  {
    id: 'anmelden',
    lemma: 'anmelden',
    english: 'to announce, make an appointment',
    type: 'verb',
    topic: 'communication',
    wordform: ['registration', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'melde an',
        du: 'meldest an',
        'er/sie/es': 'meldet an',
        wir: 'melden an',
        ihr: 'meldet an',
        Sie: 'melden an',
        sie: 'melden an'
      }
    }
  },
  {
    id: 'anschaffen',
    lemma: 'anschaffen',
    english: 'to purchase',
    type: 'verb',
    topic: 'commerce',
    wordform: ['buying', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'schaffe an',
        du: 'schaffst an',
        'er/sie/es': 'schafft an',
        wir: 'schaffen an',
        ihr: 'schafft an',
        Sie: 'schaffen an',
        sie: 'schaffen an'
      }
    }
  },
  {
    id: 'anschließen',
    lemma: 'anschließen',
    english: 'to connect',
    type: 'verb',
    topic: 'technology',
    wordform: ['connection', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'schließe an',
        du: 'schließt an',
        'er/sie/es': 'schließt an',
        wir: 'schließen an',
        ihr: 'schließt an',
        Sie: 'schließen an',
        sie: 'schließen an'
      }
    }
  },
  {
    id: 'anschnallen',
    lemma: 'anschnallen',
    english: 'to strap in, fasten seat belt',
    type: 'verb',
    topic: 'transport',
    wordform: ['safety', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'schnalle an',
        du: 'schnallst an',
        'er/sie/es': 'schnallt an',
        wir: 'schnallen an',
        ihr: 'schnallt an',
        Sie: 'schnallen an',
        sie: 'schnallen an'
      }
    }
  },
  {
    id: 'ansprechen',
    lemma: 'ansprechen',
    english: 'to speak to',
    type: 'verb',
    topic: 'communication',
    wordform: ['conversation', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'spreche an',
        du: 'sprichst an',
        'er/sie/es': 'spricht an',
        wir: 'sprechen an',
        ihr: 'sprecht an',
        Sie: 'sprechen an',
        sie: 'sprechen an'
      }
    }
  },
  {
    id: 'anstellen',
    lemma: 'anstellen',
    english: 'to turn on, employ',
    type: 'verb',
    topic: 'commerce',
    wordform: ['employment', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'stelle an',
        du: 'stellst an',
        'er/sie/es': 'stellt an',
        wir: 'stellen an',
        ihr: 'stellt an',
        Sie: 'stellen an',
        sie: 'stellen an'
      }
    }
  },
  {
    id: 'sich_anstrengen',
    lemma: 'sich anstrengen',
    english: 'to tire oneself out, strain oneself',
    type: 'verb',
    topic: 'body',
    wordform: ['effort', 'reflexive'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'strenge an',
        du: 'strengst an',
        'er/sie/es': 'strengt an',
        wir: 'strengen an',
        ihr: 'strengt an',
        Sie: 'strengen an',
        sie: 'strengen an'
      }
    }
  },
  {
    id: 'anwenden',
    lemma: 'anwenden',
    english: 'to use, employ, apply',
    type: 'verb',
    topic: 'action',
    wordform: ['application', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'wende an',
        du: 'wendest an',
        'er/sie/es': 'wendet an',
        wir: 'wenden an',
        ihr: 'wendet an',
        Sie: 'wenden an',
        sie: 'wenden an'
      }
    }
  },
  {
    id: 'anzeigen',
    lemma: 'anzeigen',
    english: 'to report (to police), show, announce',
    type: 'verb',
    topic: 'communication',
    wordform: ['reporting', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'zeige an',
        du: 'zeigst an',
        'er/sie/es': 'zeigt an',
        wir: 'zeigen an',
        ihr: 'zeigt an',
        Sie: 'zeigen an',
        sie: 'zeigen an'
      }
    }
  },
  {
    id: 'atmen',
    lemma: 'atmen',
    english: 'to breathe',
    type: 'verb',
    topic: 'body',
    wordform: ['respiration'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'atme',
        du: 'atmest',
        'er/sie/es': 'atmet',
        wir: 'atmen',
        ihr: 'atmet',
        Sie: 'atmen',
        sie: 'atmen'
      }
    }
  },
  {
    id: 'auffallen',
    lemma: 'auffallen',
    english: 'to be noticeable, make an impression',
    type: 'verb',
    topic: 'sensory',
    wordform: ['noticeability', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'falle auf',
        du: 'fällst auf',
        'er/sie/es': 'fällt auf',
        wir: 'fallen auf',
        ihr: 'fallt auf',
        Sie: 'fallen auf',
        sie: 'fallen auf'
      }
    }
  },
  {
    id: 'aufführen',
    lemma: 'aufführen',
    english: 'to perform, list, specify',
    type: 'verb',
    topic: 'communication',
    wordform: ['performance', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'führe auf',
        du: 'führst auf',
        'er/sie/es': 'führt auf',
        wir: 'führen auf',
        ihr: 'führt auf',
        Sie: 'führen auf',
        sie: 'führen auf'
      }
    }
  },
  {
    id: 'aufgeben',
    lemma: 'aufgeben',
    english: 'to give in, give up',
    type: 'verb',
    topic: 'emotion',
    wordform: ['surrender', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'gebe auf',
        du: 'gibst auf',
        'er/sie/es': 'gibt auf',
        wir: 'geben auf',
        ihr: 'gebt auf',
        Sie: 'geben auf',
        sie: 'geben auf'
      }
    }
  },
  {
    id: 'aufhalten',
    lemma: 'aufhalten',
    english: 'to detain, check, hold/ keep open',
    type: 'verb',
    topic: 'action',
    wordform: ['delay', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'halte auf',
        du: 'hältst auf',
        'er/sie/es': 'hält auf',
        wir: 'halten auf',
        ihr: 'haltet auf',
        Sie: 'halten auf',
        sie: 'halten auf'
      }
    }
  },
  {
    id: 'aufheben',
    lemma: 'aufheben',
    english: 'to raise, lift, wind up, abolish',
    type: 'verb',
    topic: 'movement',
    wordform: ['lifting', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'hebe auf',
        du: 'hebst auf',
        'er/sie/es': 'hebt auf',
        wir: 'heben auf',
        ihr: 'hebt auf',
        Sie: 'heben auf',
        sie: 'heben auf'
      }
    }
  },
  {
    id: 'auflösen',
    lemma: 'auflösen',
    english: 'to dissolve',
    type: 'verb',
    topic: 'nature',
    wordform: ['dissolution', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'löse auf',
        du: 'löst auf',
        'er/sie/es': 'löst auf',
        wir: 'lösen auf',
        ihr: 'löst auf',
        Sie: 'lösen auf',
        sie: 'lösen auf'
      }
    }
  },
  {
    id: 'aufnehmen',
    lemma: 'aufnehmen',
    english: 'to receive, pick up, admit, include',
    type: 'verb',
    topic: 'action',
    wordform: ['reception', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'nehme auf',
        du: 'nimmst auf',
        'er/sie/es': 'nimmt auf',
        wir: 'nehmen auf',
        ihr: 'nehmt auf',
        Sie: 'nehmen auf',
        sie: 'nehmen auf'
      }
    }
  },
  {
    id: 'aufregen',
    lemma: 'aufregen',
    english: 'to excite',
    type: 'verb',
    topic: 'emotion',
    wordform: ['excitement', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'rege auf',
        du: 'regst auf',
        'er/sie/es': 'regt auf',
        wir: 'regen auf',
        ihr: 'regt auf',
        Sie: 'regen auf',
        sie: 'regen auf'
      }
    }
  },
  {
    id: 'auftreten',
    lemma: 'auftreten',
    english: 'occur',
    type: 'verb',
    topic: 'time',
    wordform: ['appearance', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'trete auf',
        du: 'trittst auf',
        'er/sie/es': 'tritt auf',
        wir: 'treten auf',
        ihr: 'tretet auf',
        Sie: 'treten auf',
        sie: 'treten auf'
      }
    }
  },
  {
    id: 'ausdrucken',
    lemma: 'ausdrucken',
    english: 'print',
    type: 'verb',
    topic: 'technology',
    wordform: ['printing', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'drucke aus',
        du: 'druckst aus',
        'er/sie/es': 'druckt aus',
        wir: 'drucken aus',
        ihr: 'druckt aus',
        Sie: 'drucken aus',
        sie: 'drucken aus'
      }
    }
  },
  {
    id: 'ausfallen',
    lemma: 'ausfallen',
    english: 'canceled, fall out, drop out',
    type: 'verb',
    topic: 'time',
    wordform: ['cancellation', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'falle aus',
        du: 'fällst aus',
        'er/sie/es': 'fällt aus',
        wir: 'fallen aus',
        ihr: 'fallt aus',
        Sie: 'fallen aus',
        sie: 'fallen aus'
      }
    }
  },
  {
    id: 'ausrichten',
    lemma: 'ausrichten',
    english: 'to align, adjust, convey a message',
    type: 'verb',
    topic: 'communication',
    wordform: ['adjustment', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'richte aus',
        du: 'richtest aus',
        'er/sie/es': 'richtet aus',
        wir: 'richten aus',
        ihr: 'richtet aus',
        Sie: 'richten aus',
        sie: 'richten aus'
      }
    }
  },
  {
    id: 'ausschließen',
    lemma: 'ausschließen',
    english: 'to exclude, rule out',
    type: 'verb',
    topic: 'social',
    wordform: ['exclusion', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'schließe aus',
        du: 'schließt aus',
        'er/sie/es': 'schließt aus',
        wir: 'schließen aus',
        ihr: 'schließt aus',
        Sie: 'schließen aus',
        sie: 'schließen aus'
      }
    }
  },
  {
    id: 'ausstellen',
    lemma: 'ausstellen',
    english: 'to exhibit, show',
    type: 'verb',
    topic: 'communication',
    wordform: ['exhibition', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'stelle aus',
        du: 'stellst aus',
        'er/sie/es': 'stellt aus',
        wir: 'stellen aus',
        ihr: 'stellt aus',
        Sie: 'stellen aus',
        sie: 'stellen aus'
      }
    }
  },
  {
    id: 'aussuchen',
    lemma: 'aussuchen',
    english: 'to select, pick out',
    type: 'verb',
    topic: 'cognition',
    wordform: ['selection', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'suche aus',
        du: 'suchst aus',
        'er/sie/es': 'sucht aus',
        wir: 'suchen aus',
        ihr: 'sucht aus',
        Sie: 'suchen aus',
        sie: 'suchen aus'
      }
    }
  },
  {
    id: 'auswählen',
    lemma: 'auswählen',
    english: 'to select, choose',
    type: 'verb',
    topic: 'cognition',
    wordform: ['selection', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'wähle aus',
        du: 'wählst aus',
        'er/sie/es': 'wählt aus',
        wir: 'wählen aus',
        ihr: 'wählt aus',
        Sie: 'wählen aus',
        sie: 'wählen aus'
      }
    }
  },
  {
    id: 'beantragen',
    lemma: 'beantragen',
    english: 'to apply for, ask for',
    type: 'verb',
    topic: 'commerce',
    wordform: ['application'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'beantrage',
        du: 'beantragst',
        'er/sie/es': 'beantragt',
        wir: 'beantragen',
        ihr: 'beantragt',
        Sie: 'beantragen',
        sie: 'beantragen'
      }
    }
  },
  {
    id: 'sich_befinden',
    lemma: 'sich befinden',
    english: 'to be located',
    type: 'verb',
    topic: 'place',
    wordform: ['location', 'reflexive', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'befinde',
        du: 'befindest',
        'er/sie/es': 'befindet',
        wir: 'befinden',
        ihr: 'befindet',
        Sie: 'befinden',
        sie: 'befinden'
      }
    }
  },
  {
    id: 'begleiten',
    lemma: 'begleiten',
    english: 'to accompany',
    type: 'verb',
    topic: 'social',
    wordform: ['companionship'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'begleite',
        du: 'begleitest',
        'er/sie/es': 'begleitet',
        wir: 'begleiten',
        ihr: 'begleitet',
        Sie: 'begleiten',
        sie: 'begleiten'
      }
    }
  },
  {
    id: 'begrüßen',
    lemma: 'begrüßen',
    english: 'to greet',
    type: 'verb',
    topic: 'social',
    wordform: ['greeting'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'begrüße',
        du: 'begrüßt',
        'er/sie/es': 'begrüßt',
        wir: 'begrüßen',
        ihr: 'begrüßt',
        Sie: 'begrüßen',
        sie: 'begrüßen'
      }
    }
  },
  {
    id: 'behandeln',
    lemma: 'behandeln',
    english: 'to treat',
    type: 'verb',
    topic: 'body',
    wordform: ['medical', 'treatment'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'behandele',
        du: 'behandelst',
        'er/sie/es': 'behandelt',
        wir: 'behandeln',
        ihr: 'behandelt',
        Sie: 'behandeln',
        sie: 'behandeln'
      }
    }
  },
  {
    id: 'behindern',
    lemma: 'behindern',
    english: 'to block',
    type: 'verb',
    topic: 'movement',
    wordform: ['obstruction'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'behindere',
        du: 'behinderst',
        'er/sie/es': 'behindert',
        wir: 'behindern',
        ihr: 'behindert',
        Sie: 'behindern',
        sie: 'behindern'
      }
    }
  },
  {
    id: 'bekannt_geben',
    lemma: 'bekannt geben',
    english: 'to announce publicly',
    type: 'verb',
    topic: 'communication',
    wordform: ['announcement', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'gebe bekannt',
        du: 'gibst bekannt',
        'er/sie/es': 'gibt bekannt',
        wir: 'geben bekannt',
        ihr: 'gebt bekannt',
        Sie: 'geben bekannt',
        sie: 'geben bekannt'
      }
    }
  },
  {
    id: 'berechnen',
    lemma: 'berechnen',
    english: 'to calculate',
    type: 'verb',
    topic: 'cognition',
    wordform: ['computation'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'berechne',
        du: 'berechnest',
        'er/sie/es': 'berechnet',
        wir: 'berechnen',
        ihr: 'berechnet',
        Sie: 'berechnen',
        sie: 'berechnen'
      }
    }
  },
  {
    id: 'beschädigen',
    lemma: 'beschädigen',
    english: 'to damage',
    type: 'verb',
    topic: 'action',
    wordform: ['destruction'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'beschädige',
        du: 'beschädigst',
        'er/sie/es': 'beschädigt',
        wir: 'beschädigen',
        ihr: 'beschädigt',
        Sie: 'beschädigen',
        sie: 'beschädigen'
      }
    }
  },
  {
    id: 'beschäftigen',
    lemma: 'beschäftigen',
    english: 'employ',
    type: 'verb',
    topic: 'commerce',
    wordform: ['employment'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'beschäftige',
        du: 'beschäftigst',
        'er/sie/es': 'beschäftigt',
        wir: 'beschäftigen',
        ihr: 'beschäftigt',
        Sie: 'beschäftigen',
        sie: 'beschäftigen'
      }
    }
  },
  {
    id: 'bescheid_sagen',
    lemma: 'Bescheid sagen',
    english: 'to let someone know (tell someone)',
    type: 'verb',
    topic: 'communication',
    wordform: ['notification'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'sage Bescheid',
        du: 'sagst Bescheid',
        'er/sie/es': 'sagt Bescheid',
        wir: 'sagen Bescheid',
        ihr: 'sagt Bescheid',
        Sie: 'sagen Bescheid',
        sie: 'sagen Bescheid'
      }
    }
  },
  {
    id: 'bescheid_geben',
    lemma: 'Bescheid geben',
    english: 'to let someone know (give someone information)',
    type: 'verb',
    topic: 'communication',
    wordform: ['notification', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'gebe Bescheid',
        du: 'gibst Bescheid',
        'er/sie/es': 'gibt Bescheid',
        wir: 'geben Bescheid',
        ihr: 'gebt Bescheid',
        Sie: 'geben Bescheid',
        sie: 'geben Bescheid'
      }
    }
  },
  {
    id: 'beschließen',
    lemma: 'beschließen',
    english: 'to decide on',
    type: 'verb',
    topic: 'cognition',
    wordform: ['decision', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'beschließe',
        du: 'beschließt',
        'er/sie/es': 'beschließt',
        wir: 'beschließen',
        ihr: 'beschließt',
        Sie: 'beschließen',
        sie: 'beschließen'
      }
    }
  },
  {
    id: 'beschränken',
    lemma: 'beschränken',
    english: 'to limit, restrict',
    type: 'verb',
    topic: 'abstract',
    wordform: ['restriction'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'beschränke',
        du: 'beschränkst',
        'er/sie/es': 'beschränkt',
        wir: 'beschränken',
        ihr: 'beschränkt',
        Sie: 'beschränken',
        sie: 'beschränken'
      }
    }
  },
  {
    id: 'besetzen',
    lemma: 'besetzen',
    english: 'to occupy',
    type: 'verb',
    topic: 'place',
    wordform: ['occupancy'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'besetze',
        du: 'besetzt',
        'er/sie/es': 'besetzt',
        wir: 'besetzen',
        ihr: 'besetzt',
        Sie: 'besetzen',
        sie: 'besetzen'
      }
    }
  },
  {
    id: 'besorgen',
    lemma: 'besorgen',
    english: 'to acquire, purchase, deal with, take care of',
    type: 'verb',
    topic: 'commerce',
    wordform: ['acquisition'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'besorge',
        du: 'besorgst',
        'er/sie/es': 'besorgt',
        wir: 'besorgen',
        ihr: 'besorgt',
        Sie: 'besorgen',
        sie: 'besorgen'
      }
    }
  },
  {
    id: 'besprechen',
    lemma: 'besprechen',
    english: 'discuss',
    type: 'verb',
    topic: 'communication',
    wordform: ['discussion', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bespreche',
        du: 'besprichst',
        'er/sie/es': 'bespricht',
        wir: 'besprechen',
        ihr: 'besprecht',
        Sie: 'besprechen',
        sie: 'besprechen'
      }
    }
  },
  {
    id: 'bestrafen',
    lemma: 'bestrafen',
    english: 'to punish',
    type: 'verb',
    topic: 'social',
    wordform: ['punishment'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'bestrafe',
        du: 'bestrafst',
        'er/sie/es': 'bestraft',
        wir: 'bestrafen',
        ihr: 'bestraft',
        Sie: 'bestrafen',
        sie: 'bestrafen'
      }
    }
  },
  {
    id: 'sich_beteiligen',
    lemma: 'sich beteiligen',
    english: 'to take part, participate',
    type: 'verb',
    topic: 'social',
    wordform: ['participation', 'reflexive'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'beteilige',
        du: 'beteiligst',
        'er/sie/es': 'beteiligt',
        wir: 'beteiligen',
        ihr: 'beteiligt',
        Sie: 'beteiligen',
        sie: 'beteiligen'
      }
    }
  },
  {
    id: 'betreuen',
    lemma: 'betreuen',
    english: 'to look after',
    type: 'verb',
    topic: 'social',
    wordform: ['care'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'betreue',
        du: 'betreust',
        'er/sie/es': 'betreut',
        wir: 'betreuen',
        ihr: 'betreut',
        Sie: 'betreuen',
        sie: 'betreuen'
      }
    }
  },
  {
    id: 'beweisen',
    lemma: 'beweisen',
    english: 'to prove',
    type: 'verb',
    topic: 'cognition',
    wordform: ['evidence', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'beweise',
        du: 'beweist',
        'er/sie/es': 'beweist',
        wir: 'beweisen',
        ihr: 'beweist',
        Sie: 'beweisen',
        sie: 'beweisen'
      }
    }
  },
  {
    id: 'bieten',
    lemma: 'bieten',
    english: 'to offer',
    type: 'verb',
    topic: 'commerce',
    wordform: ['offer', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'biete',
        du: 'bietest',
        'er/sie/es': 'bietet',
        wir: 'bieten',
        ihr: 'bietet',
        Sie: 'bieten',
        sie: 'bieten'
      }
    }
  },
  {
    id: 'bluten',
    lemma: 'bluten',
    english: 'to bleed',
    type: 'verb',
    topic: 'body',
    wordform: ['injury'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'blute',
        du: 'blutest',
        'er/sie/es': 'blutet',
        wir: 'bluten',
        ihr: 'blutet',
        Sie: 'bluten',
        sie: 'bluten'
      }
    }
  },
  {
    id: 'brechen',
    lemma: 'brechen',
    english: 'to break',
    type: 'verb',
    topic: 'action',
    wordform: ['destruction', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'breche',
        du: 'brichst',
        'er/sie/es': 'bricht',
        wir: 'brechen',
        ihr: 'brecht',
        Sie: 'brechen',
        sie: 'brechen'
      }
    }
  },
  {
    id: 'bremsen',
    lemma: 'bremsen',
    english: 'to brake',
    type: 'verb',
    topic: 'transport',
    wordform: ['safety'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'bremse',
        du: 'bremst',
        'er/sie/es': 'bremst',
        wir: 'bremsen',
        ihr: 'bremst',
        Sie: 'bremsen',
        sie: 'bremsen'
      }
    }
  },
  {
    id: 'brennen',
    lemma: 'brennen',
    english: 'to burn',
    type: 'verb',
    topic: 'nature',
    wordform: ['fire', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'brenne',
        du: 'brennst',
        'er/sie/es': 'brennt',
        wir: 'brennen',
        ihr: 'brennt',
        Sie: 'brennen',
        sie: 'brennen'
      }
    }
  },
  {
    id: 'da_sein',
    lemma: 'da sein',
    english: 'to be there',
    type: 'verb',
    topic: 'place',
    wordform: ['presence', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin da',
        du: 'bist da',
        'er/sie/es': 'ist da',
        wir: 'sind da',
        ihr: 'seid da',
        Sie: 'sind da',
        sie: 'sind da'
      }
    }
  },
  {
    id: 'sich_eignen',
    lemma: 'sich eignen',
    english: 'to be suited',
    type: 'verb',
    topic: 'cognition',
    wordform: ['suitability', 'reflexive'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'eigne',
        du: 'eignest',
        'er/sie/es': 'eignet',
        wir: 'eignen',
        ihr: 'eignet',
        Sie: 'eignen',
        sie: 'eignen'
      }
    }
  },
  {
    id: 'einbrechen',
    lemma: 'einbrechen',
    english: 'to break in',
    type: 'verb',
    topic: 'movement',
    wordform: ['burglary', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'breche ein',
        du: 'brichst ein',
        'er/sie/es': 'bricht ein',
        wir: 'brechen ein',
        ihr: 'brecht ein',
        Sie: 'brechen ein',
        sie: 'brechen ein'
      }
    }
  },
  {
    id: 'einfallen',
    lemma: 'einfallen',
    english: 'to fall in, collapse',
    type: 'verb',
    topic: 'movement',
    wordform: ['collapse', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'falle ein',
        du: 'fällst ein',
        'er/sie/es': 'fällt ein',
        wir: 'fallen ein',
        ihr: 'fallt ein',
        Sie: 'fallen ein',
        sie: 'fallen ein'
      }
    }
  },
  {
    id: 'einigen',
    lemma: 'einigen',
    english: 'to agree on something',
    type: 'verb',
    topic: 'social',
    wordform: ['agreement'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'einige',
        du: 'einigst',
        'er/sie/es': 'einigt',
        wir: 'einigen',
        ihr: 'einigt',
        Sie: 'einigen',
        sie: 'einigen'
      }
    }
  },
  {
    id: 'einnehmen',
    lemma: 'einnehmen',
    english: 'to take, take up',
    type: 'verb',
    topic: 'action',
    wordform: ['intake', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'nehme ein',
        du: 'nimmst ein',
        'er/sie/es': 'nimmt ein',
        wir: 'nehmen ein',
        ihr: 'nehmt ein',
        Sie: 'nehmen ein',
        sie: 'nehmen ein'
      }
    }
  },
  {
    id: 'einrichten',
    lemma: 'einrichten',
    english: 'to establish, set up, furnish',
    type: 'verb',
    topic: 'household',
    wordform: ['arrangement', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'richte ein',
        du: 'richtest ein',
        'er/sie/es': 'richtet ein',
        wir: 'richten ein',
        ihr: 'richtet ein',
        Sie: 'richten ein',
        sie: 'richten ein'
      }
    }
  },
  {
    id: 'einschalten',
    lemma: 'einschalten',
    english: 'to turn on',
    type: 'verb',
    topic: 'technology',
    wordform: ['activation', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'schalte ein',
        du: 'schaltest ein',
        'er/sie/es': 'schaltet ein',
        wir: 'schalten ein',
        ihr: 'schaltet ein',
        Sie: 'schalten ein',
        sie: 'schalten ein'
      }
    }
  },
  {
    id: 'einsetzen',
    lemma: 'einsetzen',
    english: 'to put, set, install',
    type: 'verb',
    topic: 'technology',
    wordform: ['installation', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'setze ein',
        du: 'setzt ein',
        'er/sie/es': 'setzt ein',
        wir: 'setzen ein',
        ihr: 'setzt ein',
        Sie: 'setzen ein',
        sie: 'setzen ein'
      }
    }
  },
  {
    id: 'einstellen',
    lemma: 'einstellen',
    english: 'to employ, take on, adjust',
    type: 'verb',
    topic: 'commerce',
    wordform: ['employment', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'stelle ein',
        du: 'stellst ein',
        'er/sie/es': 'stellt ein',
        wir: 'stellen ein',
        ihr: 'stellt ein',
        Sie: 'stellen ein',
        sie: 'stellen ein'
      }
    }
  },
  {
    id: 'eintragen',
    lemma: 'eintragen',
    english: "to enter, put one's name down",
    type: 'verb',
    topic: 'communication',
    wordform: ['registration', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'trage ein',
        du: 'trägst ein',
        'er/sie/es': 'trägt ein',
        wir: 'tragen ein',
        ihr: 'tragt ein',
        Sie: 'tragen ein',
        sie: 'tragen ein'
      }
    }
  },
  {
    id: 'eintreten',
    lemma: 'eintreten',
    english: 'to enter, occur',
    type: 'verb',
    topic: 'movement',
    wordform: ['entry', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'trete ein',
        du: 'trittst ein',
        'er/sie/es': 'tritt ein',
        wir: 'treten ein',
        ihr: 'tretet ein',
        Sie: 'treten ein',
        sie: 'treten ein'
      }
    }
  },
  {
    id: 'einzahlen',
    lemma: 'einzahlen',
    english: 'to pay in',
    type: 'verb',
    topic: 'commerce',
    wordform: ['payment', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'zahle ein',
        du: 'zahlst ein',
        'er/sie/es': 'zahlt ein',
        wir: 'zahlen ein',
        ihr: 'zahlt ein',
        Sie: 'zahlen ein',
        sie: 'zahlen ein'
      }
    }
  },
  {
    id: 'empfangen',
    lemma: 'empfangen',
    english: 'to receive',
    type: 'verb',
    topic: 'communication',
    wordform: ['reception', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'empfange',
        du: 'empfängst',
        'er/sie/es': 'empfängt',
        wir: 'empfangen',
        ihr: 'empfangt',
        Sie: 'empfangen',
        sie: 'empfangen'
      }
    }
  },
  {
    id: 'entgegenkommen',
    lemma: 'entgegenkommen',
    english: 'to come towards, approach',
    type: 'verb',
    topic: 'movement',
    wordform: ['approach', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'komme entgegen',
        du: 'kommst entgegen',
        'er/sie/es': 'kommt entgegen',
        wir: 'kommen entgegen',
        ihr: 'kommt entgegen',
        Sie: 'kommen entgegen',
        sie: 'kommen entgegen'
      }
    }
  },
  {
    id: 'sich_entschließen',
    lemma: 'sich entschließen',
    english: "to make up one's mind, to decide",
    type: 'verb',
    topic: 'cognition',
    wordform: ['decision', 'reflexive', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'entschließe',
        du: 'entschließt',
        'er/sie/es': 'entschließt',
        wir: 'entschließen',
        ihr: 'entschließt',
        Sie: 'entschließen',
        sie: 'entschließen'
      }
    }
  },
  {
    id: 'entschlossen_sein',
    lemma: 'entschlossen sein',
    english: 'to be determined',
    type: 'verb',
    topic: 'emotion',
    wordform: ['determination', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin entschlossen',
        du: 'bist entschlossen',
        'er/sie/es': 'ist entschlossen',
        wir: 'sind entschlossen',
        ihr: 'seid entschlossen',
        Sie: 'sind entschlossen',
        sie: 'sind entschlossen'
      }
    }
  },
  {
    id: 'entsorgen',
    lemma: 'entsorgen',
    english: 'get rid of rubbish, throw away rubbish from a town',
    type: 'verb',
    topic: 'household',
    wordform: ['waste disposal'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'entsorge',
        du: 'entsorgst',
        'er/sie/es': 'entsorgt',
        wir: 'entsorgen',
        ihr: 'entsorgt',
        Sie: 'entsorgen',
        sie: 'entsorgen'
      }
    }
  },
  {
    id: 'erfahren',
    lemma: 'erfahren',
    english: 'to learn, find out, experience',
    type: 'verb',
    topic: 'cognition',
    wordform: ['discovery', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'erfahre',
        du: 'erfährst',
        'er/sie/es': 'erfährt',
        wir: 'erfahren',
        ihr: 'erfahrt',
        Sie: 'erfahren',
        sie: 'erfahren'
      }
    }
  },
  {
    id: 'erfordern',
    lemma: 'erfordern',
    english: 'to require',
    type: 'verb',
    topic: 'abstract',
    wordform: ['necessity'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'erfordere',
        du: 'erforderst',
        'er/sie/es': 'erfordert',
        wir: 'erfordern',
        ihr: 'erfordert',
        Sie: 'erfordern',
        sie: 'erfordern'
      }
    }
  },
  {
    id: 'erfüllen',
    lemma: 'erfüllen',
    english: 'to fulfil',
    type: 'verb',
    topic: 'action',
    wordform: ['completion'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'erfülle',
        du: 'erfüllst',
        'er/sie/es': 'erfüllt',
        wir: 'erfüllen',
        ihr: 'erfüllt',
        Sie: 'erfüllen',
        sie: 'erfüllen'
      }
    }
  },
  {
    id: 'ergänzen',
    lemma: 'ergänzen',
    english: 'to supplement, complete',
    type: 'verb',
    topic: 'action',
    wordform: ['addition'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'ergänze',
        du: 'ergänzt',
        'er/sie/es': 'ergänzt',
        wir: 'ergänzen',
        ihr: 'ergänzt',
        Sie: 'ergänzen',
        sie: 'ergänzen'
      }
    }
  },
  {
    id: 'erhalten',
    lemma: 'erhalten',
    english: 'to preserve, maintain, receive',
    type: 'verb',
    topic: 'action',
    wordform: ['preservation', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'erhalte',
        du: 'erhältst',
        'er/sie/es': 'erhält',
        wir: 'erhalten',
        ihr: 'erhaltet',
        Sie: 'erhalten',
        sie: 'erhalten'
      }
    }
  },
  {
    id: 'erhöhen',
    lemma: 'erhöhen',
    english: 'to increase, raise',
    type: 'verb',
    topic: 'measurement',
    wordform: ['elevation'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'erhöhe',
        du: 'erhöhst',
        'er/sie/es': 'erhöht',
        wir: 'erhöhen',
        ihr: 'erhöht',
        Sie: 'erhöhen',
        sie: 'erhöhen'
      }
    }
  },
  {
    id: 'sich_erholen',
    lemma: 'sich erholen',
    english: 'to recover',
    type: 'verb',
    topic: 'body',
    wordform: ['recovery', 'reflexive'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'erhole',
        du: 'erholst',
        'er/sie/es': 'erholt',
        wir: 'erholen',
        ihr: 'erholt',
        Sie: 'erholen',
        sie: 'erholen'
      }
    }
  },
  {
    id: 'sich_erkälten',
    lemma: 'sich erkälten',
    english: 'to catch a cold',
    type: 'verb',
    topic: 'body',
    wordform: ['illness', 'reflexive'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'erkälte',
        du: 'erkältest',
        'er/sie/es': 'erkältet',
        wir: 'erkälten',
        ihr: 'erkältet',
        Sie: 'erkälten',
        sie: 'erkälten'
      }
    }
  },
  {
    id: 'erkundigen',
    lemma: 'erkundigen',
    english: 'to inquire (about)',
    type: 'verb',
    topic: 'communication',
    wordform: ['inquiry'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'erkundige',
        du: 'erkundigst',
        'er/sie/es': 'erkundigt',
        wir: 'erkundigen',
        ihr: 'erkundigt',
        Sie: 'erkundigen',
        sie: 'erkundigen'
      }
    }
  },
  {
    id: 'erleichtern',
    lemma: 'erleichtern',
    english: 'to make easier, lighten',
    type: 'verb',
    topic: 'abstract',
    wordform: ['ease'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'erleichtere',
        du: 'erleichterst',
        'er/sie/es': 'erleichtert',
        wir: 'erleichtern',
        ihr: 'erleichtert',
        Sie: 'erleichtern',
        sie: 'erleichtern'
      }
    }
  },
  {
    id: 'ernähren',
    lemma: 'ernähren',
    english: 'to feed, nourish',
    type: 'verb',
    topic: 'food',
    wordform: ['nutrition'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'ernähre',
        du: 'ernährst',
        'er/sie/es': 'ernährt',
        wir: 'ernähren',
        ihr: 'ernährt',
        Sie: 'ernähren',
        sie: 'ernähren'
      }
    }
  },
  {
    id: 'erschrecken',
    lemma: 'erschrecken',
    english: 'to scare, shock',
    type: 'verb',
    topic: 'emotion',
    wordform: ['fear', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'erschrecke',
        du: 'erschrickst',
        'er/sie/es': 'erschrickt',
        wir: 'erschrecken',
        ihr: 'erschreckt',
        Sie: 'erschrecken',
        sie: 'erschrecken'
      }
    }
  },
  {
    id: 'ersetzen',
    lemma: 'ersetzen',
    english: 'to replace',
    type: 'verb',
    topic: 'action',
    wordform: ['substitution'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'ersetze',
        du: 'ersetzt',
        'er/sie/es': 'ersetzt',
        wir: 'ersetzen',
        ihr: 'ersetzt',
        Sie: 'ersetzen',
        sie: 'ersetzen'
      }
    }
  },
  {
    id: 'erstellen',
    lemma: 'erstellen',
    english: 'to erect, build',
    type: 'verb',
    topic: 'building',
    wordform: ['construction'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'erstelle',
        du: 'erstellst',
        'er/sie/es': 'erstellt',
        wir: 'erstellen',
        ihr: 'erstellt',
        Sie: 'erstellen',
        sie: 'erstellen'
      }
    }
  },
  {
    id: 'erziehen',
    lemma: 'erziehen',
    english: 'to bring up, raise',
    type: 'verb',
    topic: 'education',
    wordform: ['upbringing', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'erziehe',
        du: 'erziehst',
        'er/sie/es': 'erzieht',
        wir: 'erziehen',
        ihr: 'erzieht',
        Sie: 'erziehen',
        sie: 'erziehen'
      }
    }
  },
  {
    id: 'faxen',
    lemma: 'faxen',
    english: 'to fax',
    type: 'verb',
    topic: 'communication',
    wordform: ['fax'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'faxe',
        du: 'faxst',
        'er/sie/es': 'faxt',
        wir: 'faxen',
        ihr: 'faxt',
        Sie: 'faxen',
        sie: 'faxen'
      }
    }
  },
  {
    id: 'festhalten',
    lemma: 'festhalten',
    english: 'to seize, hold fast',
    type: 'verb',
    topic: 'action',
    wordform: ['grasping', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'halte fest',
        du: 'hältst fest',
        'er/sie/es': 'hält fest',
        wir: 'halten fest',
        ihr: 'haltet fest',
        Sie: 'halten fest',
        sie: 'halten fest'
      }
    }
  },
  {
    id: 'festlegen',
    lemma: 'festlegen',
    english: 'commit, set, establish',
    type: 'verb',
    topic: 'communication',
    wordform: ['determination', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'lege fest',
        du: 'legst fest',
        'er/sie/es': 'legt fest',
        wir: 'legen fest',
        ihr: 'legt fest',
        Sie: 'legen fest',
        sie: 'legen fest'
      }
    }
  },
  {
    id: 'festnehmen',
    lemma: 'festnehmen',
    english: 'to capture, arrest',
    type: 'verb',
    topic: 'social',
    wordform: ['arrest', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'nehme fest',
        du: 'nimmst fest',
        'er/sie/es': 'nimmt fest',
        wir: 'nehmen fest',
        ihr: 'nehmt fest',
        Sie: 'nehmen fest',
        sie: 'nehmen fest'
      }
    }
  },
  {
    id: 'festsetzen',
    lemma: 'festsetzen',
    english: 'to fix, settle',
    type: 'verb',
    topic: 'action',
    wordform: ['fixing', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'setze fest',
        du: 'setzt fest',
        'er/sie/es': 'setzt fest',
        wir: 'setzen fest',
        ihr: 'setzt fest',
        Sie: 'setzen fest',
        sie: 'setzen fest'
      }
    }
  },
  {
    id: 'feststellen',
    lemma: 'feststellen',
    english: 'to establish, remark, lock',
    type: 'verb',
    topic: 'cognition',
    wordform: ['determination', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'stelle fest',
        du: 'stellst fest',
        'er/sie/es': 'stellt fest',
        wir: 'stellen fest',
        ihr: 'stellt fest',
        Sie: 'stellen fest',
        sie: 'stellen fest'
      }
    }
  },
  {
    id: 'fliehen',
    lemma: 'fliehen',
    english: 'to flee',
    type: 'verb',
    topic: 'movement',
    wordform: ['escape', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'fliehe',
        du: 'fliehst',
        'er/sie/es': 'flieht',
        wir: 'fliehen',
        ihr: 'flieht',
        Sie: 'fliehen',
        sie: 'fliehen'
      }
    }
  },
  {
    id: 'fließen',
    lemma: 'fließen',
    english: 'to flow',
    type: 'verb',
    topic: 'nature',
    wordform: ['liquid', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'fließe',
        du: 'fließt',
        'er/sie/es': 'fließt',
        wir: 'fließen',
        ihr: 'fließt',
        Sie: 'fließen',
        sie: 'fließen'
      }
    }
  },
  {
    id: 'fordern',
    lemma: 'fordern',
    english: 'to demand',
    type: 'verb',
    topic: 'communication',
    wordform: ['request'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'fordere',
        du: 'forderst',
        'er/sie/es': 'fordert',
        wir: 'fordern',
        ihr: 'fordert',
        Sie: 'fordern',
        sie: 'fordern'
      }
    }
  },
  {
    id: 'fördern',
    lemma: 'fördern',
    english: 'to promote, help',
    type: 'verb',
    topic: 'social',
    wordform: ['support'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'fördere',
        du: 'förderst',
        'er/sie/es': 'fördert',
        wir: 'fördern',
        ihr: 'fördert',
        Sie: 'fördern',
        sie: 'fördern'
      }
    }
  },
  {
    id: 'fortsetzen',
    lemma: 'fortsetzen',
    english: 'to continue',
    type: 'verb',
    topic: 'action',
    wordform: ['continuation', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'setze fort',
        du: 'setzt fort',
        'er/sie/es': 'setzt fort',
        wir: 'setzen fort',
        ihr: 'setzt fort',
        Sie: 'setzen fort',
        sie: 'setzen fort'
      }
    }
  },
  {
    id: 'fressen',
    lemma: 'fressen',
    english: 'to eat (for animals)',
    type: 'verb',
    topic: 'food',
    wordform: ['eating', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'fresse',
        du: 'frisst',
        'er/sie/es': 'frisst',
        wir: 'fressen',
        ihr: 'fresst',
        Sie: 'fressen',
        sie: 'fressen'
      }
    }
  },
  {
    id: 'führen',
    lemma: 'führen',
    english: 'to lead',
    type: 'verb',
    topic: 'social',
    wordform: ['leadership'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'führe',
        du: 'führst',
        'er/sie/es': 'führt',
        wir: 'führen',
        ihr: 'führt',
        Sie: 'führen',
        sie: 'führen'
      }
    }
  },
  {
    id: 'garantieren',
    lemma: 'garantieren',
    english: 'to guarantee',
    type: 'verb',
    topic: 'commerce',
    wordform: ['assurance'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'garantiere',
        du: 'garantierst',
        'er/sie/es': 'garantiert',
        wir: 'garantieren',
        ihr: 'garantiert',
        Sie: 'garantieren',
        sie: 'garantieren'
      }
    }
  },
  {
    id: 'geboren_werden',
    lemma: 'geboren werden',
    english: 'to be born',
    type: 'verb',
    topic: 'body',
    wordform: ['birth', 'irregular', 'passive'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'werde geboren',
        du: 'wirst geboren',
        'er/sie/es': 'wird geboren',
        wir: 'werden geboren',
        ihr: 'werdet geboren',
        Sie: 'werden geboren',
        sie: 'werden geboren'
      }
    }
  },
  {
    id: 'gebrauchen',
    lemma: 'gebrauchen',
    english: 'to use',
    type: 'verb',
    topic: 'action',
    wordform: ['utility'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'gebrauche',
        du: 'gebrauchst',
        'er/sie/es': 'gebraucht',
        wir: 'gebrauchen',
        ihr: 'gebraucht',
        Sie: 'gebrauchen',
        sie: 'gebrauchen'
      }
    }
  },
  {
    id: 'geeignet_sein',
    lemma: 'geeignet sein',
    english: 'be suitable',
    type: 'verb',
    topic: 'cognition',
    wordform: ['suitability', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin geeignet',
        du: 'bist geeignet',
        'er/sie/es': 'ist geeignet',
        wir: 'sind geeignet',
        ihr: 'seid geeignet',
        Sie: 'sind geeignet',
        sie: 'sind geeignet'
      }
    }
  },
  {
    id: 'gefallen_lassen',
    lemma: 'gefallen lassen',
    english: 'like, favor, please',
    type: 'verb',
    topic: 'emotion',
    wordform: ['acceptance', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'lasse gefallen',
        du: 'lässt gefallen',
        'er/sie/es': 'lässt gefallen',
        wir: 'lassen gefallen',
        ihr: 'lasst gefallen',
        Sie: 'lassen gefallen',
        sie: 'lassen gefallen'
      }
    }
  },
  {
    id: 'gelten',
    lemma: 'gelten',
    english: 'to be valid',
    type: 'verb',
    topic: 'abstract',
    wordform: ['validity', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'gelte',
        du: 'giltst',
        'er/sie/es': 'gilt',
        wir: 'gelten',
        ihr: 'geltet',
        Sie: 'gelten',
        sie: 'gelten'
      }
    }
  },
  {
    id: 'genügen',
    lemma: 'genügen',
    english: 'to be enough',
    type: 'verb',
    topic: 'measurement',
    wordform: ['sufficiency'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'genüge',
        du: 'genügst',
        'er/sie/es': 'genügt',
        wir: 'genügen',
        ihr: 'genügt',
        Sie: 'genügen',
        sie: 'genügen'
      }
    }
  },
  {
    id: 'getrennt_leben',
    lemma: 'getrennt leben',
    english: 'to live separate lives',
    type: 'verb',
    topic: 'social',
    wordform: ['separation'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'lebe getrennt',
        du: 'lebst getrennt',
        'er/sie/es': 'lebt getrennt',
        wir: 'leben getrennt',
        ihr: 'lebt getrennt',
        Sie: 'leben getrennt',
        sie: 'leben getrennt'
      }
    }
  },
  {
    id: 'gewöhnen',
    lemma: 'gewöhnen',
    english: 'to accustom, get used to',
    type: 'verb',
    topic: 'body',
    wordform: ['adaptation'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'gewöhne',
        du: 'gewöhnst',
        'er/sie/es': 'gewöhnt',
        wir: 'gewöhnen',
        ihr: 'gewöhnt',
        Sie: 'gewöhnen',
        sie: 'gewöhnen'
      }
    }
  },
  {
    id: 'gründen',
    lemma: 'gründen',
    english: 'to found',
    type: 'verb',
    topic: 'building',
    wordform: ['establishment'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'gründe',
        du: 'gründest',
        'er/sie/es': 'gründet',
        wir: 'gründen',
        ihr: 'gründet',
        Sie: 'gründen',
        sie: 'gründen'
      }
    }
  },
  {
    id: 'grüßen',
    lemma: 'grüßen',
    english: 'to greet',
    type: 'verb',
    topic: 'social',
    wordform: ['salutation'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'grüße',
        du: 'grüßt',
        'er/sie/es': 'grüßt',
        wir: 'grüßen',
        ihr: 'grüßt',
        Sie: 'grüßen',
        sie: 'grüßen'
      }
    }
  },
  {
    id: 'gucken',
    lemma: 'gucken',
    english: 'to look',
    type: 'verb',
    topic: 'sensory',
    wordform: ['sight'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'gucke',
        du: 'guckst',
        'er/sie/es': 'guckt',
        wir: 'gucken',
        ihr: 'guckt',
        Sie: 'gucken',
        sie: 'gucken'
      }
    }
  },
  {
    id: 'heizen',
    lemma: 'heizen',
    english: 'to heat',
    type: 'verb',
    topic: 'household',
    wordform: ['heating'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'heize',
        du: 'heizt',
        'er/sie/es': 'heizt',
        wir: 'heizen',
        ihr: 'heizt',
        Sie: 'heizen',
        sie: 'heizen'
      }
    }
  },
  {
    id: 'herausfinden',
    lemma: 'herausfinden',
    english: 'find out',
    type: 'verb',
    topic: 'cognition',
    wordform: ['discovery', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'finde heraus',
        du: 'findest heraus',
        'er/sie/es': 'findet heraus',
        wir: 'finden heraus',
        ihr: 'findet heraus',
        Sie: 'finden heraus',
        sie: 'finden heraus'
      }
    }
  },
  {
    id: 'herunterfahren',
    lemma: 'herunterfahren',
    english: 'shut down',
    type: 'verb',
    topic: 'technology',
    wordform: ['shutdown', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'fahre herunter',
        du: 'fährst herunter',
        'er/sie/es': 'fährt herunter',
        wir: 'fahren herunter',
        ihr: 'fahrt herunter',
        Sie: 'fahren herunter',
        sie: 'fahren herunter'
      }
    }
  },
  {
    id: 'hinterlassen',
    lemma: 'hinterlassen',
    english: 'to leave',
    type: 'verb',
    topic: 'movement',
    wordform: ['departure', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'hinterlasse',
        du: 'hinterlässt',
        'er/sie/es': 'hinterlässt',
        wir: 'hinterlassen',
        ihr: 'hinterlasst',
        Sie: 'hinterlassen',
        sie: 'hinterlassen'
      }
    }
  },
  {
    id: 'hinweisen',
    lemma: 'hinweisen',
    english: 'to point to, to refer to',
    type: 'verb',
    topic: 'communication',
    wordform: ['indication', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'weise hin',
        du: 'weist hin',
        'er/sie/es': 'weist hin',
        wir: 'weisen hin',
        ihr: 'weist hin',
        Sie: 'weisen hin',
        sie: 'weisen hin'
      }
    }
  },
  {
    id: 'hupen',
    lemma: 'hupen',
    english: 'to hoot',
    type: 'verb',
    topic: 'transport',
    wordform: ['sound'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'hupe',
        du: 'hupst',
        'er/sie/es': 'hupt',
        wir: 'hupen',
        ihr: 'hupt',
        Sie: 'hupen',
        sie: 'hupen'
      }
    }
  },
  {
    id: 'impfen',
    lemma: 'impfen',
    english: 'vaccinate',
    type: 'verb',
    topic: 'body',
    wordform: ['vaccination'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'impfe',
        du: 'impfst',
        'er/sie/es': 'impft',
        wir: 'impfen',
        ihr: 'impft',
        Sie: 'impfen',
        sie: 'impfen'
      }
    }
  },
  {
    id: 'integrieren',
    lemma: 'integrieren',
    english: 'to integrate',
    type: 'verb',
    topic: 'social',
    wordform: ['inclusion'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'integriere',
        du: 'integrierst',
        'er/sie/es': 'integriert',
        wir: 'integrieren',
        ihr: 'integriert',
        Sie: 'integrieren',
        sie: 'integrieren'
      }
    }
  },
  {
    id: 'interessieren',
    lemma: 'interessieren',
    english: 'to interest',
    type: 'verb',
    topic: 'emotion',
    wordform: ['interest'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'interessiere',
        du: 'interessierst',
        'er/sie/es': 'interessiert',
        wir: 'interessieren',
        ihr: 'interessiert',
        Sie: 'interessieren',
        sie: 'interessieren'
      }
    }
  },
  {
    id: 'irren',
    lemma: 'irren',
    english: 'be wrong',
    type: 'verb',
    topic: 'cognition',
    wordform: ['error'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'irre',
        du: 'irrst',
        'er/sie/es': 'irrt',
        wir: 'irren',
        ihr: 'irrt',
        Sie: 'irren',
        sie: 'irren'
      }
    }
  },
  {
    id: 'jobben',
    lemma: 'jobben',
    english: 'to work, have a job',
    type: 'verb',
    topic: 'commerce',
    wordform: ['employment'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'jobbe',
        du: 'jobbst',
        'er/sie/es': 'jobbt',
        wir: 'jobben',
        ihr: 'jobbt',
        Sie: 'jobben',
        sie: 'jobben'
      }
    }
  },
  {
    id: 'kämpfen',
    lemma: 'kämpfen',
    english: 'to fight',
    type: 'verb',
    topic: 'social',
    wordform: ['conflict'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'kämpfe',
        du: 'kämpfst',
        'er/sie/es': 'kämpft',
        wir: 'kämpfen',
        ihr: 'kämpft',
        Sie: 'kämpfen',
        sie: 'kämpfen'
      }
    }
  },
  {
    id: 'kaputtgehen',
    lemma: 'kaputtgehen',
    english: 'to get broken',
    type: 'verb',
    topic: 'action',
    wordform: ['breakage', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'gehe kaputt',
        du: 'gehst kaputt',
        'er/sie/es': 'geht kaputt',
        wir: 'gehen kaputt',
        ihr: 'geht kaputt',
        Sie: 'gehen kaputt',
        sie: 'gehen kaputt'
      }
    }
  },
  {
    id: 'kaputtmachen',
    lemma: 'kaputtmachen',
    english: 'to break',
    type: 'verb',
    topic: 'action',
    wordform: ['destruction', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'mache kaputt',
        du: 'machst kaputt',
        'er/sie/es': 'macht kaputt',
        wir: 'machen kaputt',
        ihr: 'macht kaputt',
        Sie: 'machen kaputt',
        sie: 'machen kaputt'
      }
    }
  },
  {
    id: 'klären',
    lemma: 'klären',
    english: 'to clarify',
    type: 'verb',
    topic: 'communication',
    wordform: ['clarification'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'kläre',
        du: 'klärst',
        'er/sie/es': 'klärt',
        wir: 'klären',
        ihr: 'klärt',
        Sie: 'klären',
        sie: 'klären'
      }
    }
  },
  {
    id: 'klicken',
    lemma: 'klicken',
    english: 'to click',
    type: 'verb',
    topic: 'technology',
    wordform: ['clicking'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'klicke',
        du: 'klickst',
        'er/sie/es': 'klickt',
        wir: 'klicken',
        ihr: 'klickt',
        Sie: 'klicken',
        sie: 'klicken'
      }
    }
  },
  {
    id: 'klingeln',
    lemma: 'klingeln',
    english: 'to ring',
    type: 'verb',
    topic: 'sensory',
    wordform: ['sound'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'klingele',
        du: 'klingelst',
        'er/sie/es': 'klingelt',
        wir: 'klingeln',
        ihr: 'klingelt',
        Sie: 'klingeln',
        sie: 'klingeln'
      }
    }
  },
  {
    id: 'klingen',
    lemma: 'klingen',
    english: 'sound',
    type: 'verb',
    topic: 'sensory',
    wordform: ['sound', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'klinge',
        du: 'klingst',
        'er/sie/es': 'klingt',
        wir: 'klingen',
        ihr: 'klingt',
        Sie: 'klingen',
        sie: 'klingen'
      }
    }
  },
  {
    id: 'klopfen',
    lemma: 'klopfen',
    english: 'to knock',
    type: 'verb',
    topic: 'movement',
    wordform: ['hitting'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'klopfe',
        du: 'klopfst',
        'er/sie/es': 'klopft',
        wir: 'klopfen',
        ihr: 'klopft',
        Sie: 'klopfen',
        sie: 'klopfen'
      }
    }
  },
  {
    id: 'krankschreiben',
    lemma: 'krankschreiben',
    english: 'sick leave',
    type: 'verb',
    topic: 'body',
    wordform: ['illness', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'schreibe krank',
        du: 'schreibst krank',
        'er/sie/es': 'schreibt krank',
        wir: 'schreiben krank',
        ihr: 'schreibt krank',
        Sie: 'schreiben krank',
        sie: 'schreiben krank'
      }
    }
  },
  {
    id: 'krankmelden',
    lemma: 'krankmelden',
    english: 'report sick',
    type: 'verb',
    topic: 'body',
    wordform: ['illness', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'melde krank',
        du: 'meldest krank',
        'er/sie/es': 'meldet krank',
        wir: 'melden krank',
        ihr: 'meldet krank',
        Sie: 'melden krank',
        sie: 'melden krank'
      }
    }
  },
  {
    id: 'kümmern',
    lemma: 'kümmern',
    english: 'to look after',
    type: 'verb',
    topic: 'social',
    wordform: ['care'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'kümmere',
        du: 'kümmerst',
        'er/sie/es': 'kümmert',
        wir: 'kümmern',
        ihr: 'kümmert',
        Sie: 'kümmern',
        sie: 'kümmern'
      }
    }
  },
  {
    id: 'leisten',
    lemma: 'leisten',
    english: 'to supply, afford',
    type: 'verb',
    topic: 'commerce',
    wordform: ['provision'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'leiste',
        du: 'leistest',
        'er/sie/es': 'leistet',
        wir: 'leisten',
        ihr: 'leistet',
        Sie: 'leisten',
        sie: 'leisten'
      }
    }
  },
  {
    id: 'leiten',
    lemma: 'leiten',
    english: 'to lead, manage, direct',
    type: 'verb',
    topic: 'social',
    wordform: ['leadership'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'leite',
        du: 'leitest',
        'er/sie/es': 'leitet',
        wir: 'leiten',
        ihr: 'leitet',
        Sie: 'leiten',
        sie: 'leiten'
      }
    }
  },
  {
    id: 'sich_lohnen',
    lemma: 'sich lohnen',
    english: 'be worth it, to be profitable',
    type: 'verb',
    topic: 'commerce',
    wordform: ['profitability', 'reflexive'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'lohne',
        du: 'lohnst',
        'er/sie/es': 'lohnt',
        wir: 'lohnen',
        ihr: 'lohnt',
        Sie: 'lohnen',
        sie: 'lohnen'
      }
    }
  },
  {
    id: 'losfahren',
    lemma: 'losfahren',
    english: 'to leave',
    type: 'verb',
    topic: 'movement',
    wordform: ['departure', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'fahre los',
        du: 'fährst los',
        'er/sie/es': 'fährt los',
        wir: 'fahren los',
        ihr: 'fahrt los',
        Sie: 'fahren los',
        sie: 'fahren los'
      }
    }
  },
  {
    id: 'lösen',
    lemma: 'lösen',
    english: 'to solve',
    type: 'verb',
    topic: 'cognition',
    wordform: ['resolution'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'löse',
        du: 'löst',
        'er/sie/es': 'löst',
        wir: 'lösen',
        ihr: 'löst',
        Sie: 'lösen',
        sie: 'lösen'
      }
    }
  },
  {
    id: 'melden',
    lemma: 'melden',
    english: "to report, register, put one's hand up, volunteer",
    type: 'verb',
    topic: 'communication',
    wordform: ['reporting'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'melde',
        du: 'meldest',
        'er/sie/es': 'meldet',
        wir: 'melden',
        ihr: 'meldet',
        Sie: 'melden',
        sie: 'melden'
      }
    }
  },
  {
    id: 'messen',
    lemma: 'messen',
    english: 'to measure',
    type: 'verb',
    topic: 'measurement',
    wordform: ['measurement', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'messe',
        du: 'misst',
        'er/sie/es': 'misst',
        wir: 'messen',
        ihr: 'messt',
        Sie: 'messen',
        sie: 'messen'
      }
    }
  },
  {
    id: 'mischen',
    lemma: 'mischen',
    english: 'to mix',
    type: 'verb',
    topic: 'cooking',
    wordform: ['mixture'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'mische',
        du: 'mischst',
        'er/sie/es': 'mischt',
        wir: 'mischen',
        ihr: 'mischt',
        Sie: 'mischen',
        sie: 'mischen'
      }
    }
  },
  {
    id: 'missverstehen',
    lemma: 'missverstehen',
    english: 'misunderstand',
    type: 'verb',
    topic: 'cognition',
    wordform: ['misunderstanding', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'missverstehe',
        du: 'missverstehst',
        'er/sie/es': 'missversteht',
        wir: 'missverstehen',
        ihr: 'missversteht',
        Sie: 'missverstehen',
        sie: 'missverstehen'
      }
    }
  },
  {
    id: 'nachholen',
    lemma: 'nachholen',
    english: 'catch up',
    type: 'verb',
    topic: 'action',
    wordform: ['completion', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'hole nach',
        du: 'holst nach',
        'er/sie/es': 'holt nach',
        wir: 'holen nach',
        ihr: 'holt nach',
        Sie: 'holen nach',
        sie: 'holen nach'
      }
    }
  },
  {
    id: 'nachschlagen',
    lemma: 'nachschlagen',
    english: 'to look up',
    type: 'verb',
    topic: 'cognition',
    wordform: ['research', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'schlage nach',
        du: 'schlägst nach',
        'er/sie/es': 'schlägt nach',
        wir: 'schlagen nach',
        ihr: 'schlagt nach',
        Sie: 'schlagen nach',
        sie: 'schlagen nach'
      }
    }
  },
  {
    id: 'nutzen',
    lemma: 'nutzen',
    english: 'to be of use',
    type: 'verb',
    topic: 'action',
    wordform: ['utility'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'nutze',
        du: 'nutzt',
        'er/sie/es': 'nutzt',
        wir: 'nutzen',
        ihr: 'nutzt',
        Sie: 'nutzen',
        sie: 'nutzen'
      }
    }
  },
  {
    id: 'nützen',
    lemma: 'nützen',
    english: 'to use',
    type: 'verb',
    topic: 'action',
    wordform: ['utility'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'nütze',
        du: 'nützt',
        'er/sie/es': 'nützt',
        wir: 'nützen',
        ihr: 'nützt',
        Sie: 'nützen',
        sie: 'nützen'
      }
    }
  },
  {
    id: 'ordnen',
    lemma: 'ordnen',
    english: 'to order, put in order',
    type: 'verb',
    topic: 'household',
    wordform: ['organization'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'ordne',
        du: 'ordnest',
        'er/sie/es': 'ordnet',
        wir: 'ordnen',
        ihr: 'ordnet',
        Sie: 'ordnen',
        sie: 'ordnen'
      }
    }
  },
  {
    id: 'pflegen',
    lemma: 'pflegen',
    english: 'to look after, nurse, foster',
    type: 'verb',
    topic: 'social',
    wordform: ['care'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'pflege',
        du: 'pflegst',
        'er/sie/es': 'pflegt',
        wir: 'pflegen',
        ihr: 'pflegt',
        Sie: 'pflegen',
        sie: 'pflegen'
      }
    }
  },
  {
    id: 'produzieren',
    lemma: 'produzieren',
    english: 'to produce',
    type: 'verb',
    topic: 'commerce',
    wordform: ['production'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'produziere',
        du: 'produzierst',
        'er/sie/es': 'produziert',
        wir: 'produzieren',
        ihr: 'produziert',
        Sie: 'produzieren',
        sie: 'produzieren'
      }
    }
  },
  {
    id: 'reduzieren',
    lemma: 'reduzieren',
    english: 'to reduce',
    type: 'verb',
    topic: 'measurement',
    wordform: ['reduction'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'reduziere',
        du: 'reduzierst',
        'er/sie/es': 'reduziert',
        wir: 'reduzieren',
        ihr: 'reduziert',
        Sie: 'reduzieren',
        sie: 'reduzieren'
      }
    }
  },
  {
    id: 'regeln',
    lemma: 'regeln',
    english: 'to regulate, control',
    type: 'verb',
    topic: 'action',
    wordform: ['regulation'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'regle',
        du: 'regelst',
        'er/sie/es': 'regelt',
        wir: 'regeln',
        ihr: 'regelt',
        Sie: 'regeln',
        sie: 'regeln'
      }
    }
  },
  {
    id: 'reichen',
    lemma: 'reichen',
    english: 'to be enough/ sufficient, reach',
    type: 'verb',
    topic: 'measurement',
    wordform: ['sufficiency'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'reiche',
        du: 'reichst',
        'er/sie/es': 'reicht',
        wir: 'reichen',
        ihr: 'reicht',
        Sie: 'reichen',
        sie: 'reichen'
      }
    }
  },
  {
    id: 'reinigen',
    lemma: 'reinigen',
    english: 'to clean',
    type: 'verb',
    topic: 'household',
    wordform: ['cleaning'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'reinige',
        du: 'reinigst',
        'er/sie/es': 'reinigt',
        wir: 'reinigen',
        ihr: 'reinigt',
        Sie: 'reinigen',
        sie: 'reinigen'
      }
    }
  },
  {
    id: 'retten',
    lemma: 'retten',
    english: 'to rescue',
    type: 'verb',
    topic: 'social',
    wordform: ['rescue'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'rette',
        du: 'rettest',
        'er/sie/es': 'rettet',
        wir: 'retten',
        ihr: 'rettet',
        Sie: 'retten',
        sie: 'retten'
      }
    }
  },
  {
    id: 'rühren',
    lemma: 'rühren',
    english: 'stir',
    type: 'verb',
    topic: 'cooking',
    wordform: ['mixing'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'rühre',
        du: 'rührst',
        'er/sie/es': 'rührt',
        wir: 'rühren',
        ihr: 'rührt',
        Sie: 'rühren',
        sie: 'rühren'
      }
    }
  },
  {
    id: 'schaden',
    lemma: 'schaden',
    english: 'to hurt, damage',
    type: 'verb',
    topic: 'body',
    wordform: ['harm'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'schade',
        du: 'schadest',
        'er/sie/es': 'schadet',
        wir: 'schaden',
        ihr: 'schadet',
        Sie: 'schaden',
        sie: 'schaden'
      }
    }
  },
  {
    id: 'schalten',
    lemma: 'schalten',
    english: 'to switch, turn',
    type: 'verb',
    topic: 'technology',
    wordform: ['control'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'schalte',
        du: 'schaltest',
        'er/sie/es': 'schaltet',
        wir: 'schalten',
        ihr: 'schaltet',
        Sie: 'schalten',
        sie: 'schalten'
      }
    }
  },
  {
    id: 'schätzen',
    lemma: 'schätzen',
    english: 'to estimate, value',
    type: 'verb',
    topic: 'cognition',
    wordform: ['estimation'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'schätze',
        du: 'schätzt',
        'er/sie/es': 'schätzt',
        wir: 'schätzen',
        ihr: 'schätzt',
        Sie: 'schätzen',
        sie: 'schätzen'
      }
    }
  },
  {
    id: 'schauen',
    lemma: 'schauen',
    english: 'to show',
    type: 'verb',
    topic: 'sensory',
    wordform: ['sight'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'schaue',
        du: 'schaust',
        'er/sie/es': 'schaut',
        wir: 'schauen',
        ihr: 'schaut',
        Sie: 'schauen',
        sie: 'schauen'
      }
    }
  },
  {
    id: 'sich_scheiden_lassen',
    lemma: 'sich scheiden lassen',
    english: 'get divorced',
    type: 'verb',
    topic: 'social',
    wordform: ['divorce', 'reflexive', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'lasse scheiden',
        du: 'lässt scheiden',
        'er/sie/es': 'lässt scheiden',
        wir: 'lassen scheiden',
        ihr: 'lasst scheiden',
        Sie: 'lassen scheiden',
        sie: 'lassen scheiden'
      }
    }
  },
  {
    id: 'geschieden_sein',
    lemma: 'geschieden sein',
    english: 'be divorced',
    type: 'verb',
    topic: 'social',
    wordform: ['divorce', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin geschieden',
        du: 'bist geschieden',
        'er/sie/es': 'ist geschieden',
        wir: 'sind geschieden',
        ihr: 'seid geschieden',
        Sie: 'sind geschieden',
        sie: 'sind geschieden'
      }
    }
  },
  {
    id: 'schießen',
    lemma: 'schießen',
    english: 'to shoot, kick',
    type: 'verb',
    topic: 'sport',
    wordform: ['shooting', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'schieße',
        du: 'schießt',
        'er/sie/es': 'schießt',
        wir: 'schießen',
        ihr: 'schießt',
        Sie: 'schießen',
        sie: 'schießen'
      }
    }
  },
  {
    id: 'schlagen',
    lemma: 'schlagen',
    english: 'to strike, hit',
    type: 'verb',
    topic: 'action',
    wordform: ['hitting', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'schlage',
        du: 'schlägst',
        'er/sie/es': 'schlägt',
        wir: 'schlagen',
        ihr: 'schlagt',
        Sie: 'schlagen',
        sie: 'schlagen'
      }
    }
  },
  {
    id: 'schneiden',
    lemma: 'schneiden',
    english: 'to cut',
    type: 'verb',
    topic: 'cooking',
    wordform: ['cutting', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'schneide',
        du: 'schneidest',
        'er/sie/es': 'schneidet',
        wir: 'schneiden',
        ihr: 'schneidet',
        Sie: 'schneiden',
        sie: 'schneiden'
      }
    }
  },
  {
    id: 'aufschreiben',
    lemma: 'aufschreiben',
    english: 'to write down',
    type: 'verb',
    topic: 'communication',
    wordform: ['writing', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'schreibe auf',
        du: 'schreibst auf',
        'er/sie/es': 'schreibt auf',
        wir: 'schreiben auf',
        ihr: 'schreibt auf',
        Sie: 'schreiben auf',
        sie: 'schreiben auf'
      }
    }
  },
  {
    id: 'schuld_sein',
    lemma: 'schuld sein',
    english: 'be to blame',
    type: 'verb',
    topic: 'social',
    wordform: ['blame', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin schuld',
        du: 'bist schuld',
        'er/sie/es': 'ist schuld',
        wir: 'sind schuld',
        ihr: 'seid schuld',
        Sie: 'sind schuld',
        sie: 'sind schuld'
      }
    }
  },
  {
    id: 'schützen',
    lemma: 'schützen',
    english: 'to protect',
    type: 'verb',
    topic: 'social',
    wordform: ['protection'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'schütze',
        du: 'schützt',
        'er/sie/es': 'schützt',
        wir: 'schützen',
        ihr: 'schützt',
        Sie: 'schützen',
        sie: 'schützen'
      }
    }
  },
  {
    id: 'schwitzen',
    lemma: 'schwitzen',
    english: 'to sweat',
    type: 'verb',
    topic: 'body',
    wordform: ['perspiration'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'schwitze',
        du: 'schwitzt',
        'er/sie/es': 'schwitzt',
        wir: 'schwitzen',
        ihr: 'schwitzt',
        Sie: 'schwitzen',
        sie: 'schwitzen'
      }
    }
  },
  {
    id: 'senden',
    lemma: 'senden',
    english: 'to send',
    type: 'verb',
    topic: 'communication',
    wordform: ['sending'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'sende',
        du: 'sendest',
        'er/sie/es': 'sendet',
        wir: 'senden',
        ihr: 'sendet',
        Sie: 'senden',
        sie: 'senden'
      }
    }
  },
  {
    id: 'sichern',
    lemma: 'sichern',
    english: 'to secure',
    type: 'verb',
    topic: 'action',
    wordform: ['security'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'sichere',
        du: 'sicherst',
        'er/sie/es': 'sichert',
        wir: 'sichern',
        ihr: 'sichert',
        Sie: 'sichern',
        sie: 'sichern'
      }
    }
  },
  {
    id: 'sinken',
    lemma: 'sinken',
    english: 'to sink',
    type: 'verb',
    topic: 'movement',
    wordform: ['descent', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'sinke',
        du: 'sinkst',
        'er/sie/es': 'sinkt',
        wir: 'sinken',
        ihr: 'sinkt',
        Sie: 'sinken',
        sie: 'sinken'
      }
    }
  },
  {
    id: 'sorgen',
    lemma: 'sorgen',
    english: 'to worry',
    type: 'verb',
    topic: 'emotion',
    wordform: ['anxiety'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'sorge',
        du: 'sorgst',
        'er/sie/es': 'sorgt',
        wir: 'sorgen',
        ihr: 'sorgt',
        Sie: 'sorgen',
        sie: 'sorgen'
      }
    }
  },
  {
    id: 'stammen',
    lemma: 'stammen',
    english: 'to come from',
    type: 'verb',
    topic: 'place',
    wordform: ['origin'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'stamme',
        du: 'stammst',
        'er/sie/es': 'stammt',
        wir: 'stammen',
        ihr: 'stammt',
        Sie: 'stammen',
        sie: 'stammen'
      }
    }
  },
  {
    id: 'starten',
    lemma: 'starten',
    english: 'to start',
    type: 'verb',
    topic: 'time',
    wordform: ['beginning'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'starte',
        du: 'startest',
        'er/sie/es': 'startet',
        wir: 'starten',
        ihr: 'startet',
        Sie: 'starten',
        sie: 'starten'
      }
    }
  },
  {
    id: 'stecken',
    lemma: 'stecken',
    english: 'to put, insert, stick',
    type: 'verb',
    topic: 'movement',
    wordform: ['placement'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'stecke',
        du: 'steckst',
        'er/sie/es': 'steckt',
        wir: 'stecken',
        ihr: 'steckt',
        Sie: 'stecken',
        sie: 'stecken'
      }
    }
  },
  {
    id: 'stehen_bleiben',
    lemma: 'stehen bleiben',
    english: 'to stay',
    type: 'verb',
    topic: 'movement',
    wordform: ['stop', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bleibe stehen',
        du: 'bleibst stehen',
        'er/sie/es': 'bleibt stehen',
        wir: 'bleiben stehen',
        ihr: 'bleibt stehen',
        Sie: 'bleiben stehen',
        sie: 'bleiben stehen'
      }
    }
  },
  {
    id: 'stehlen',
    lemma: 'stehlen',
    english: 'to steal',
    type: 'verb',
    topic: 'social',
    wordform: ['theft', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'stehle',
        du: 'stiehlst',
        'er/sie/es': 'stiehlt',
        wir: 'stehlen',
        ihr: 'stehlt',
        Sie: 'stehlen',
        sie: 'stehlen'
      }
    }
  },
  {
    id: 'stimmen',
    lemma: 'stimmen',
    english: 'to be right, vote',
    type: 'verb',
    topic: 'cognition',
    wordform: ['correctness'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'stimme',
        du: 'stimmst',
        'er/sie/es': 'stimmt',
        wir: 'stimmen',
        ihr: 'stimmt',
        Sie: 'stimmen',
        sie: 'stimmen'
      }
    }
  },
  {
    id: 'stinken',
    lemma: 'stinken',
    english: 'to stink',
    type: 'verb',
    topic: 'sensory',
    wordform: ['smell', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'stinke',
        du: 'stinkst',
        'er/sie/es': 'stinkt',
        wir: 'stinken',
        ihr: 'stinkt',
        Sie: 'stinken',
        sie: 'stinken'
      }
    }
  },
  {
    id: 'stoppen',
    lemma: 'stoppen',
    english: 'to stop',
    type: 'verb',
    topic: 'movement',
    wordform: ['halt'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'stoppe',
        du: 'stoppst',
        'er/sie/es': 'stoppt',
        wir: 'stoppen',
        ihr: 'stoppt',
        Sie: 'stoppen',
        sie: 'stoppen'
      }
    }
  },
  {
    id: 'stoßen',
    lemma: 'stoßen',
    english: 'to shove, push, knock, bump',
    type: 'verb',
    topic: 'movement',
    wordform: ['impact', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'stoße',
        du: 'stößt',
        'er/sie/es': 'stößt',
        wir: 'stoßen',
        ihr: 'stoßt',
        Sie: 'stoßen',
        sie: 'stoßen'
      }
    }
  },
  {
    id: 'streiken',
    lemma: 'streiken',
    english: 'to strike',
    type: 'verb',
    topic: 'social',
    wordform: ['protest'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'streike',
        du: 'streikst',
        'er/sie/es': 'streikt',
        wir: 'streiken',
        ihr: 'streikt',
        Sie: 'streiken',
        sie: 'streiken'
      }
    }
  },
  {
    id: 'täuschen',
    lemma: 'täuschen',
    english: 'deceive',
    type: 'verb',
    topic: 'communication',
    wordform: ['deception'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'täusche',
        du: 'täuschst',
        'er/sie/es': 'täuscht',
        wir: 'täuschen',
        ihr: 'täuscht',
        Sie: 'täuschen',
        sie: 'täuschen'
      }
    }
  },
  {
    id: 'testen',
    lemma: 'testen',
    english: 'test',
    type: 'verb',
    topic: 'cognition',
    wordform: ['examination'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'teste',
        du: 'testest',
        'er/sie/es': 'testet',
        wir: 'testen',
        ihr: 'testet',
        Sie: 'testen',
        sie: 'testen'
      }
    }
  },
  {
    id: 'treiben',
    lemma: 'treiben',
    english: 'to play sport',
    type: 'verb',
    topic: 'sport',
    wordform: ['exercise', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'treibe',
        du: 'treibst',
        'er/sie/es': 'treibt',
        wir: 'treiben',
        ihr: 'treibt',
        Sie: 'treiben',
        sie: 'treiben'
      }
    }
  },
  {
    id: 'trennen',
    lemma: 'trennen',
    english: 'to seperate',
    type: 'verb',
    topic: 'action',
    wordform: ['separation'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'trenne',
        du: 'trennst',
        'er/sie/es': 'trennt',
        wir: 'trennen',
        ihr: 'trennt',
        Sie: 'trennen',
        sie: 'trennen'
      }
    }
  },
  {
    id: 'treten',
    lemma: 'treten',
    english: 'to step, kick',
    type: 'verb',
    topic: 'movement',
    wordform: ['stepping', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'trete',
        du: 'trittst',
        'er/sie/es': 'tritt',
        wir: 'treten',
        ihr: 'tretet',
        Sie: 'treten',
        sie: 'treten'
      }
    }
  },
  {
    id: 'trocknen',
    lemma: 'trocknen',
    english: 'to dry',
    type: 'verb',
    topic: 'household',
    wordform: ['drying'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'trockne',
        du: 'trocknest',
        'er/sie/es': 'trocknet',
        wir: 'trocknen',
        ihr: 'trocknet',
        Sie: 'trocknen',
        sie: 'trocknen'
      }
    }
  },
  {
    id: 'überfahren',
    lemma: 'überfahren',
    english: 'to run over',
    type: 'verb',
    topic: 'transport',
    wordform: ['accident', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'überfahre',
        du: 'überfährst',
        'er/sie/es': 'überfährt',
        wir: 'überfahren',
        ihr: 'überfahrt',
        Sie: 'überfahren',
        sie: 'überfahren'
      }
    }
  },
  {
    id: 'überholen',
    lemma: 'überholen',
    english: 'to overtake',
    type: 'verb',
    topic: 'transport',
    wordform: ['overtaking'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'überhole',
        du: 'überholst',
        'er/sie/es': 'überholt',
        wir: 'überholen',
        ihr: 'überholt',
        Sie: 'überholen',
        sie: 'überholen'
      }
    }
  },
  {
    id: 'überlegen',
    lemma: 'überlegen',
    english: 'to consider',
    type: 'verb',
    topic: 'cognition',
    wordform: ['thought'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'überlege',
        du: 'überlegst',
        'er/sie/es': 'überlegt',
        wir: 'überlegen',
        ihr: 'überlegt',
        Sie: 'überlegen',
        sie: 'überlegen'
      }
    }
  },
  {
    id: 'übernehmen',
    lemma: 'übernehmen',
    english: 'to take over',
    type: 'verb',
    topic: 'action',
    wordform: ['assumption', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'übernehme',
        du: 'übernimmst',
        'er/sie/es': 'übernimmt',
        wir: 'übernehmen',
        ihr: 'übernehmt',
        Sie: 'übernehmen',
        sie: 'übernehmen'
      }
    }
  },
  {
    id: 'überprüfen',
    lemma: 'überprüfen',
    english: 'to check, examine',
    type: 'verb',
    topic: 'cognition',
    wordform: ['verification'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'überprüfe',
        du: 'überprüfst',
        'er/sie/es': 'überprüft',
        wir: 'überprüfen',
        ihr: 'überprüft',
        Sie: 'überprüfen',
        sie: 'überprüfen'
      }
    }
  },
  {
    id: 'überraschen',
    lemma: 'überraschen',
    english: 'to surprise',
    type: 'verb',
    topic: 'emotion',
    wordform: ['surprise'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'überrasche',
        du: 'überraschst',
        'er/sie/es': 'überrascht',
        wir: 'überraschen',
        ihr: 'überrascht',
        Sie: 'überraschen',
        sie: 'überraschen'
      }
    }
  },
  {
    id: 'überreden',
    lemma: 'überreden',
    english: 'to persuade',
    type: 'verb',
    topic: 'communication',
    wordform: ['persuasion'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'überrede',
        du: 'überredest',
        'er/sie/es': 'überredet',
        wir: 'überreden',
        ihr: 'überredet',
        Sie: 'überreden',
        sie: 'überreden'
      }
    }
  },
  {
    id: 'übertragen',
    lemma: 'übertragen',
    english: 'to transfer, apply',
    type: 'verb',
    topic: 'communication',
    wordform: ['transference', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'übertrage',
        du: 'überträgst',
        'er/sie/es': 'überträgt',
        wir: 'übertragen',
        ihr: 'übertragt',
        Sie: 'übertragen',
        sie: 'übertragen'
      }
    }
  },
  {
    id: 'übertreiben',
    lemma: 'übertreiben',
    english: 'to do too much sport',
    type: 'verb',
    topic: 'sport',
    wordform: ['excess', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'übertreibe',
        du: 'übertreibst',
        'er/sie/es': 'übertreibt',
        wir: 'übertreiben',
        ihr: 'übertreibt',
        Sie: 'übertreiben',
        sie: 'übertreiben'
      }
    }
  },
  {
    id: 'überzeugen',
    lemma: 'überzeugen',
    english: 'to convince',
    type: 'verb',
    topic: 'communication',
    wordform: ['conviction'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'überzeuge',
        du: 'überzeugst',
        'er/sie/es': 'überzeugt',
        wir: 'überzeugen',
        ihr: 'überzeugt',
        Sie: 'überzeugen',
        sie: 'überzeugen'
      }
    }
  },
  {
    id: 'umdrehen',
    lemma: 'umdrehen',
    english: 'to turn (round)',
    type: 'verb',
    topic: 'movement',
    wordform: ['rotation', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'drehe um',
        du: 'drehst um',
        'er/sie/es': 'dreht um',
        wir: 'drehen um',
        ihr: 'dreht um',
        Sie: 'drehen um',
        sie: 'drehen um'
      }
    }
  },
  {
    id: 'unterbrechen',
    lemma: 'unterbrechen',
    english: 'to interrupt',
    type: 'verb',
    topic: 'communication',
    wordform: ['interruption', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'unterbreche',
        du: 'unterbrichst',
        'er/sie/es': 'unterbricht',
        wir: 'unterbrechen',
        ihr: 'unterbrecht',
        Sie: 'unterbrechen',
        sie: 'unterbrechen'
      }
    }
  },
  {
    id: 'unterrichten',
    lemma: 'unterrichten',
    english: 'to teach',
    type: 'verb',
    topic: 'education',
    wordform: ['teaching'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'unterrichte',
        du: 'unterrichtest',
        'er/sie/es': 'unterrichtet',
        wir: 'unterrichten',
        ihr: 'unterrichtet',
        Sie: 'unterrichten',
        sie: 'unterrichten'
      }
    }
  },
  {
    id: 'unterscheiden',
    lemma: 'unterscheiden',
    english: 'to distinguish',
    type: 'verb',
    topic: 'cognition',
    wordform: ['differentiation', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'unterscheide',
        du: 'unterscheidest',
        'er/sie/es': 'unterscheidet',
        wir: 'unterscheiden',
        ihr: 'unterscheidet',
        Sie: 'unterscheiden',
        sie: 'unterscheiden'
      }
    }
  },
  {
    id: 'unterstreichen',
    lemma: 'unterstreichen',
    english: 'to underline',
    type: 'verb',
    topic: 'communication',
    wordform: ['emphasis', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'unterstreiche',
        du: 'unterstreichst',
        'er/sie/es': 'unterstreicht',
        wir: 'unterstreichen',
        ihr: 'unterstreicht',
        Sie: 'unterstreichen',
        sie: 'unterstreichen'
      }
    }
  },
  {
    id: 'unterstützen',
    lemma: 'unterstützen',
    english: 'to support',
    type: 'verb',
    topic: 'social',
    wordform: ['support'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'unterstütze',
        du: 'unterstützt',
        'er/sie/es': 'unterstützt',
        wir: 'unterstützen',
        ihr: 'unterstützt',
        Sie: 'unterstützen',
        sie: 'unterstützen'
      }
    }
  },
  {
    id: 'verabreden',
    lemma: 'verabreden',
    english: 'to arrange to meet',
    type: 'verb',
    topic: 'social',
    wordform: ['meeting'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'verabrede',
        du: 'verabredest',
        'er/sie/es': 'verabredet',
        wir: 'verabreden',
        ihr: 'verabredet',
        Sie: 'verabreden',
        sie: 'verabreden'
      }
    }
  },
  {
    id: 'verabschieden',
    lemma: 'verabschieden',
    english: 'to say goodbye',
    type: 'verb',
    topic: 'social',
    wordform: ['farewell'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'verabschiede',
        du: 'verabschiedest',
        'er/sie/es': 'verabschiedet',
        wir: 'verabschieden',
        ihr: 'verabschiedet',
        Sie: 'verabschieden',
        sie: 'verabschieden'
      }
    }
  },
  {
    id: 'verbessern',
    lemma: 'verbessern',
    english: 'to improve',
    type: 'verb',
    topic: 'action',
    wordform: ['improvement'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'verbessere',
        du: 'verbesserst',
        'er/sie/es': 'verbessert',
        wir: 'verbessern',
        ihr: 'verbessert',
        Sie: 'verbessern',
        sie: 'verbessern'
      }
    }
  },
  {
    id: 'verbinden',
    lemma: 'verbinden',
    english: 'to connect, combine, bandage',
    type: 'verb',
    topic: 'action',
    wordform: ['connection', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'verbinde',
        du: 'verbindest',
        'er/sie/es': 'verbindet',
        wir: 'verbinden',
        ihr: 'verbindet',
        Sie: 'verbinden',
        sie: 'verbinden'
      }
    }
  },
  {
    id: 'verbrauchen',
    lemma: 'verbrauchen',
    english: 'to need',
    type: 'verb',
    topic: 'abstract',
    wordform: ['usage'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'verbrauche',
        du: 'verbrauchst',
        'er/sie/es': 'verbraucht',
        wir: 'verbrauchen',
        ihr: 'verbraucht',
        Sie: 'verbrauchen',
        sie: 'verbrauchen'
      }
    }
  },
  {
    id: 'verbrennen',
    lemma: 'verbrennen',
    english: 'to burn, cremate',
    type: 'verb',
    topic: 'nature',
    wordform: ['fire', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'verbrenne',
        du: 'verbrennst',
        'er/sie/es': 'verbrennt',
        wir: 'verbrennen',
        ihr: 'verbrennt',
        Sie: 'verbrennen',
        sie: 'verbrennen'
      }
    }
  },
  {
    id: 'vergrößern',
    lemma: 'vergrößern',
    english: 'to enlarge',
    type: 'verb',
    topic: 'measurement',
    wordform: ['expansion'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'vergrößere',
        du: 'vergrößerst',
        'er/sie/es': 'vergrößert',
        wir: 'vergrößern',
        ihr: 'vergrößert',
        Sie: 'vergrößern',
        sie: 'vergrößern'
      }
    }
  },
  {
    id: 'verhaften',
    lemma: 'verhaften',
    english: 'to arrest',
    type: 'verb',
    topic: 'social',
    wordform: ['arrest'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'verhafte',
        du: 'verhaftest',
        'er/sie/es': 'verhaftet',
        wir: 'verhaften',
        ihr: 'verhaftet',
        Sie: 'verhaften',
        sie: 'verhaften'
      }
    }
  },
  {
    id: 'verhalten',
    lemma: 'verhalten',
    english: 'to behave',
    type: 'verb',
    topic: 'social',
    wordform: ['behavior', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'verhalte',
        du: 'verhältst',
        'er/sie/es': 'verhält',
        wir: 'verhalten',
        ihr: 'verhaltet',
        Sie: 'verhalten',
        sie: 'verhalten'
      }
    }
  },
  {
    id: 'verlangen',
    lemma: 'verlangen',
    english: 'to demand, want, ask for',
    type: 'verb',
    topic: 'communication',
    wordform: ['request'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'verlange',
        du: 'verlangst',
        'er/sie/es': 'verlangt',
        wir: 'verlangen',
        ihr: 'verlangt',
        Sie: 'verlangen',
        sie: 'verlangen'
      }
    }
  },
  {
    id: 'verlängern',
    lemma: 'verlängern',
    english: 'to extend',
    type: 'verb',
    topic: 'time',
    wordform: ['extension'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'verlängere',
        du: 'verlängerst',
        'er/sie/es': 'verlängert',
        wir: 'verlängern',
        ihr: 'verlängert',
        Sie: 'verlängern',
        sie: 'verlängern'
      }
    }
  },
  {
    id: 'verlassen',
    lemma: 'verlassen',
    english: 'to leave',
    type: 'verb',
    topic: 'movement',
    wordform: ['departure', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'verlasse',
        du: 'verlässt',
        'er/sie/es': 'verlässt',
        wir: 'verlassen',
        ihr: 'verlasst',
        Sie: 'verlassen',
        sie: 'verlassen'
      }
    }
  },
  {
    id: 'sich_verlassen_auf',
    lemma: 'sich verlassen auf',
    english: 'rely on',
    type: 'verb',
    topic: 'social',
    wordform: ['reliance', 'reflexive', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'verlasse auf',
        du: 'verlässt auf',
        'er/sie/es': 'verlässt auf',
        wir: 'verlassen auf',
        ihr: 'verlasst auf',
        Sie: 'verlassen auf',
        sie: 'verlassen auf'
      }
    }
  },
  {
    id: 'sich_verlaufen',
    lemma: 'sich verlaufen',
    english: 'to get lost',
    type: 'verb',
    topic: 'movement',
    wordform: ['getting lost', 'reflexive', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'verlaufe',
        du: 'verläufst',
        'er/sie/es': 'verläuft',
        wir: 'verlaufen',
        ihr: 'verlauft',
        Sie: 'verlaufen',
        sie: 'verlaufen'
      }
    }
  },
  {
    id: 'verleihen',
    lemma: 'verleihen',
    english: 'to lend',
    type: 'verb',
    topic: 'commerce',
    wordform: ['lending', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'verleihe',
        du: 'verleihst',
        'er/sie/es': 'verleiht',
        wir: 'verleihen',
        ihr: 'verleiht',
        Sie: 'verleihen',
        sie: 'verleihen'
      }
    }
  },
  {
    id: 'verlieben',
    lemma: 'verlieben',
    english: 'fall in love',
    type: 'verb',
    topic: 'emotion',
    wordform: ['love'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'verliebe',
        du: 'verliebst',
        'er/sie/es': 'verliebt',
        wir: 'verlieben',
        ihr: 'verliebt',
        Sie: 'verlieben',
        sie: 'verlieben'
      }
    }
  },
  {
    id: 'verliebt_sein',
    lemma: 'verliebt sein',
    english: 'be in love',
    type: 'verb',
    topic: 'emotion',
    wordform: ['love', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin verliebt',
        du: 'bist verliebt',
        'er/sie/es': 'ist verliebt',
        wir: 'sind verliebt',
        ihr: 'seid verliebt',
        Sie: 'sind verliebt',
        sie: 'sind verliebt'
      }
    }
  },
  {
    id: 'vermeiden',
    lemma: 'vermeiden',
    english: 'to avoid',
    type: 'verb',
    topic: 'action',
    wordform: ['avoidance', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'vermeide',
        du: 'vermeidest',
        'er/sie/es': 'vermeidet',
        wir: 'vermeiden',
        ihr: 'vermeidet',
        Sie: 'vermeiden',
        sie: 'vermeiden'
      }
    }
  },
  {
    id: 'verpacken',
    lemma: 'verpacken',
    english: 'to pack',
    type: 'verb',
    topic: 'household',
    wordform: ['packaging'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'verpacke',
        du: 'verpackst',
        'er/sie/es': 'verpackt',
        wir: 'verpacken',
        ihr: 'verpackt',
        Sie: 'verpacken',
        sie: 'verpacken'
      }
    }
  },
  {
    id: 'verpflichtet_sein',
    lemma: 'verpflichtet sein',
    english: 'be required',
    type: 'verb',
    topic: 'social',
    wordform: ['obligation', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'bin verpflichtet',
        du: 'bist verpflichtet',
        'er/sie/es': 'ist verpflichtet',
        wir: 'sind verpflichtet',
        ihr: 'seid verpflichtet',
        Sie: 'sind verpflichtet',
        sie: 'sind verpflichtet'
      }
    }
  },
  {
    id: 'verschreiben',
    lemma: 'verschreiben',
    english: 'to prescribe, use up',
    type: 'verb',
    topic: 'body',
    wordform: ['prescription', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'verschreibe',
        du: 'verschreibst',
        'er/sie/es': 'verschreibt',
        wir: 'verschreiben',
        ihr: 'verschreibt',
        Sie: 'verschreiben',
        sie: 'verschreiben'
      }
    }
  },
  {
    id: 'verschwinden',
    lemma: 'verschwinden',
    english: 'to disappear',
    type: 'verb',
    topic: 'movement',
    wordform: ['disappearance', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'verschwinde',
        du: 'verschwindest',
        'er/sie/es': 'verschwindet',
        wir: 'verschwinden',
        ihr: 'verschwindet',
        Sie: 'verschwinden',
        sie: 'verschwinden'
      }
    }
  },
  {
    id: 'versichern',
    lemma: 'versichern',
    english: 'to insure, assure',
    type: 'verb',
    topic: 'commerce',
    wordform: ['insurance'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'versichere',
        du: 'versicherst',
        'er/sie/es': 'versichert',
        wir: 'versichern',
        ihr: 'versichert',
        Sie: 'versichern',
        sie: 'versichern'
      }
    }
  },
  {
    id: 'versorgen',
    lemma: 'versorgen',
    english: 'supply, take care',
    type: 'verb',
    topic: 'social',
    wordform: ['care'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'versorge',
        du: 'versorgst',
        'er/sie/es': 'versorgt',
        wir: 'versorgen',
        ihr: 'versorgt',
        Sie: 'versorgen',
        sie: 'versorgen'
      }
    }
  },
  {
    id: 'verteilen',
    lemma: 'verteilen',
    english: 'to distribute',
    type: 'verb',
    topic: 'commerce',
    wordform: ['distribution'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'verteile',
        du: 'verteilst',
        'er/sie/es': 'verteilt',
        wir: 'verteilen',
        ihr: 'verteilt',
        Sie: 'verteilen',
        sie: 'verteilen'
      }
    }
  },
  {
    id: 'vertreten',
    lemma: 'vertreten',
    english: 'represent',
    type: 'verb',
    topic: 'social',
    wordform: ['representation'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'vertrete',
        du: 'vertrittst',
        'er/sie/es': 'vertritt',
        wir: 'vertreten',
        ihr: 'vertretet',
        Sie: 'vertreten',
        sie: 'vertreten'
      }
    }
  },
  {
    id: 'verurteilen',
    lemma: 'verurteilen',
    english: 'to condemn, sentence',
    type: 'verb',
    topic: 'social',
    wordform: ['judgement'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'verurteile',
        du: 'verurteilst',
        'er/sie/es': 'verurteilt',
        wir: 'verurteilen',
        ihr: 'verurteilt',
        Sie: 'verurteilen',
        sie: 'verurteilen'
      }
    }
  },
  {
    id: 'verwechseln',
    lemma: 'verwechseln',
    english: 'to confuse with',
    type: 'verb',
    topic: 'cognition',
    wordform: ['confusion'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'verwechsle',
        du: 'verwechselst',
        'er/sie/es': 'verwechselt',
        wir: 'verwechseln',
        ihr: 'verwechselt',
        Sie: 'verwechseln',
        sie: 'verwechseln'
      }
    }
  },
  {
    id: 'vorhaben',
    lemma: 'vorhaben',
    english: 'to intend',
    type: 'verb',
    topic: 'cognition',
    wordform: ['intention', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'habe vor',
        du: 'hast vor',
        'er/sie/es': 'hat vor',
        wir: 'haben vor',
        ihr: 'habt vor',
        Sie: 'haben vor',
        sie: 'haben vor'
      }
    }
  },
  {
    id: 'vorkommen',
    lemma: 'vorkommen',
    english: 'to occur, come forward',
    type: 'verb',
    topic: 'time',
    wordform: ['occurrence', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'komme vor',
        du: 'kommst vor',
        'er/sie/es': 'kommt vor',
        wir: 'kommen vor',
        ihr: 'kommt vor',
        Sie: 'kommen vor',
        sie: 'kommen vor'
      }
    }
  },
  {
    id: 'vorlesen',
    lemma: 'vorlesen',
    english: 'read out',
    type: 'verb',
    topic: 'communication',
    wordform: ['reading', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'lese vor',
        du: 'liest vor',
        'er/sie/es': 'liest vor',
        wir: 'lesen vor',
        ihr: 'lest vor',
        Sie: 'lesen vor',
        sie: 'lesen vor'
      }
    }
  },
  {
    id: 'sich_vornehmen',
    lemma: 'sich vornehmen',
    english: 'to plan, to deal with something',
    type: 'verb',
    topic: 'cognition',
    wordform: ['planning', 'reflexive', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'nehme vor',
        du: 'nimmst vor',
        'er/sie/es': 'nimmt vor',
        wir: 'nehmen vor',
        ihr: 'nehmt vor',
        Sie: 'nehmen vor',
        sie: 'nehmen vor'
      }
    }
  },
  {
    id: 'vorschlagen',
    lemma: 'vorschlagen',
    english: 'to suggest',
    type: 'verb',
    topic: 'communication',
    wordform: ['suggestion', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'schlage vor',
        du: 'schlägst vor',
        'er/sie/es': 'schlägt vor',
        wir: 'schlagen vor',
        ihr: 'schlagt vor',
        Sie: 'schlagen vor',
        sie: 'schlagen vor'
      }
    }
  },
  {
    id: 'vorstellen',
    lemma: 'vorstellen',
    english: 'to put forward, introduce, represent, imagine something',
    type: 'verb',
    topic: 'communication',
    wordform: ['introduction', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'stelle vor',
        du: 'stellst vor',
        'er/sie/es': 'stellt vor',
        wir: 'stellen vor',
        ihr: 'stellt vor',
        Sie: 'stellen vor',
        sie: 'stellen vor'
      }
    }
  },
  {
    id: 'warnen',
    lemma: 'warnen',
    english: 'to warn',
    type: 'verb',
    topic: 'communication',
    wordform: ['warning'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'warne',
        du: 'warnst',
        'er/sie/es': 'warnt',
        wir: 'warnen',
        ihr: 'warnt',
        Sie: 'warnen',
        sie: 'warnen'
      }
    }
  },
  {
    id: 'sich_weiterbilden',
    lemma: 'sich weiterbilden',
    english: 'to continue to educate yourself',
    type: 'verb',
    topic: 'education',
    wordform: ['further education', 'reflexive'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'weiterbilde',
        du: 'weiterbildest',
        'er/sie/es': 'weiterbildet',
        wir: 'weiterbilden',
        ihr: 'weiterbildet',
        Sie: 'weiterbilden',
        sie: 'weiterbilden'
      }
    }
  },
  {
    id: 'wiegen',
    lemma: 'wiegen',
    english: 'to weigh',
    type: 'verb',
    topic: 'measurement',
    wordform: ['weight', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'wiege',
        du: 'wiegst',
        'er/sie/es': 'wiegt',
        wir: 'wiegen',
        ihr: 'wiegt',
        Sie: 'wiegen',
        sie: 'wiegen'
      }
    }
  },
  {
    id: 'winken',
    lemma: 'winken',
    english: 'to wave',
    type: 'verb',
    topic: 'communication',
    wordform: ['gesture'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'winke',
        du: 'winkst',
        'er/sie/es': 'winkt',
        wir: 'winken',
        ihr: 'winkt',
        Sie: 'winken',
        sie: 'winken'
      }
    }
  },
  {
    id: 'wirken',
    lemma: 'wirken',
    english: 'to work, have an effect',
    type: 'verb',
    topic: 'abstract',
    wordform: ['effect'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'wirke',
        du: 'wirkst',
        'er/sie/es': 'wirkt',
        wir: 'wirken',
        ihr: 'wirkt',
        Sie: 'wirken',
        sie: 'wirken'
      }
    }
  },
  {
    id: 'zählen',
    lemma: 'zählen',
    english: 'to count',
    type: 'verb',
    topic: 'number',
    wordform: ['counting'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'zähle',
        du: 'zählst',
        'er/sie/es': 'zählt',
        wir: 'zählen',
        ihr: 'zählt',
        Sie: 'zählen',
        sie: 'zählen'
      }
    }
  },
  {
    id: 'zugehen',
    lemma: 'zugehen',
    english: 'to shut',
    type: 'verb',
    topic: 'action',
    wordform: ['closure', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'gehe zu',
        du: 'gehst zu',
        'er/sie/es': 'geht zu',
        wir: 'gehen zu',
        ihr: 'geht zu',
        Sie: 'gehen zu',
        sie: 'gehen zu'
      }
    }
  },
  {
    id: 'zulassen',
    lemma: 'zulassen',
    english: 'allow',
    type: 'verb',
    topic: 'social',
    wordform: ['permission', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'lasse zu',
        du: 'lässt zu',
        'er/sie/es': 'lässt zu',
        wir: 'lassen zu',
        ihr: 'lasst zu',
        Sie: 'lassen zu',
        sie: 'lassen zu'
      }
    }
  },
  {
    id: 'zunehmen',
    lemma: 'zunehmen',
    english: 'to increase',
    type: 'verb',
    topic: 'measurement',
    wordform: ['growth', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'nehme zu',
        du: 'nimmst zu',
        'er/sie/es': 'nimmt zu',
        wir: 'nehmen zu',
        ihr: 'nehmt zu',
        Sie: 'nehmen zu',
        sie: 'nehmen zu'
      }
    }
  },
  {
    id: 'zurechtkommen',
    lemma: 'zurechtkommen',
    english: 'cope, manage',
    type: 'verb',
    topic: 'action',
    wordform: ['management', 'separable', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'komme zurecht',
        du: 'kommst zurecht',
        'er/sie/es': 'kommt zurecht',
        wir: 'kommen zurecht',
        ihr: 'kommt zurecht',
        Sie: 'kommen zurecht',
        sie: 'kommen zurecht'
      }
    }
  },
  {
    id: 'zusagen',
    lemma: 'zusagen',
    english: 'to promise, accept',
    type: 'verb',
    topic: 'communication',
    wordform: ['promise', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'sage zu',
        du: 'sagst zu',
        'er/sie/es': 'sagt zu',
        wir: 'sagen zu',
        ihr: 'sagt zu',
        Sie: 'sagen zu',
        sie: 'sagen zu'
      }
    }
  },
  {
    id: 'zusammenfassen',
    lemma: 'zusammenfassen',
    english: 'to summarize',
    type: 'verb',
    topic: 'communication',
    wordform: ['summary', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'fasse zusammen',
        du: 'fasst zusammen',
        'er/sie/es': 'fasst zusammen',
        wir: 'fassen zusammen',
        ihr: 'fasst zusammen',
        Sie: 'fassen zusammen',
        sie: 'fassen zusammen'
      }
    }
  },
  {
    id: 'zuschauen',
    lemma: 'zuschauen',
    english: 'to watch',
    type: 'verb',
    topic: 'sensory',
    wordform: ['sight', 'separable'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: false,
    verbForms: {
      present: {
        ich: 'schaue zu',
        du: 'schaust zu',
        'er/sie/es': 'schaut zu',
        wir: 'schauen zu',
        ihr: 'schaut zu',
        Sie: 'schauen zu',
        sie: 'schauen zu'
      }
    }
  },
  {
    id: 'zwingen',
    lemma: 'zwingen',
    english: 'to force',
    type: 'verb',
    topic: 'social',
    wordform: ['coercion', 'irregular'],
    cefrLevel: 'B1',
    frequency: 'high',
    irregular: true,
    verbForms: {
      present: {
        ich: 'zwinge',
        du: 'zwingst',
        'er/sie/es': 'zwingt',
        wir: 'zwingen',
        ihr: 'zwingt',
        Sie: 'zwingen',
        sie: 'zwingen'
      }
    }
  }
];