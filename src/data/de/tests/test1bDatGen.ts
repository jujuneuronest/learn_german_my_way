import type { Test } from '../../../types';

export const test1bDatGen: Test = {
  id: 'test-1b',
  title: 'Test 1B: Dative & Genitive',
  lessonId: 'german-cases',
  description: 'Practice the dative (indirect objects, dative prepositions) and genitive (possession) cases.',
  pages: [
    { id: 'db1', questions: [
      { id:'db1', type:'multiple-choice', prompt:'1. Ich helfe ___ Mann.\nChoose the correct form.', correctAnswer:'dem', options:['der','den','dem','des'] },
      { id:'db2', type:'fill-blank', prompt:'2. Ich gebe ___ Frau ein Buch.', correctAnswer:'der', caseHint:'dative feminine' },
      { id:'db3', type:'fill-blank', prompt:'3. Er fährt mit ___ Auto.', correctAnswer:'dem', caseHint:'dative neuter' }
    ]},
    { id: 'db2', questions: [
      { id:'db4', type:'fill-blank', prompt:'4. Sie kommt von ___ Arbeit.', correctAnswer:'der', caseHint:'dative feminine' },
      { id:'db5', type:'fill-blank', prompt:'5. Das Geschenk ist von ___ Vater.', correctAnswer:'dem', caseHint:'dative masculine' },
      { id:'db6', type:'fill-blank', prompt:'6. Das ist das Auto ___ Mannes.', correctAnswer:'des', caseHint:'genitive masculine' }
    ]},
    { id: 'db3', questions: [
      { id:'db7', type:'fill-blank', prompt:'7. Die Tasche ___ Frau ist neu.', correctAnswer:'der', caseHint:'genitive feminine' },
      { id:'db8', type:'fill-blank', prompt:'8. Die Farbe ___ Himmels ist blau.', correctAnswer:'des', caseHint:'genitive masculine' },
      { id:'db9', type:'fill-blank', prompt:'9. Ich träume von ___ Urlaub.', correctAnswer:'einem', caseHint:'dative masculine' }
    ]},
    { id: 'db4', questions: [
      { id:'db10', type:'multiple-choice', prompt:'10. Wegen ___ Wetters bleiben wir zu Hause.\nChoose the correct form.', correctAnswer:'des', options:['der','das','des','dem'] },
      { id:'db11', type:'fill-blank', prompt:'11. Er dankt ___ Lehrer.', correctAnswer:'dem', caseHint:'dative masculine' },
      { id:'db12', type:'fill-blank', prompt:'12. Das Buch liegt auf ___ Tisch.', correctAnswer:'dem', caseHint:'dative location (auf + dative)' }
    ]},
    { id: 'db5', questions: [
      { id:'db13', type:'fill-blank', prompt:'13. Sie geht mit ___ Freundin ins Kino.', correctAnswer:'der', caseHint:'dative feminine' },
      { id:'db14', type:'multiple-choice', prompt:'14. Die Kinder ___ Nachbarn sind laut.\nChoose the correct form.', correctAnswer:'der', options:['der','die','das','den'] },
      { id:'db15', type:'fill-blank', prompt:'15. Ich erinnere mich ___ Vorfalls.', correctAnswer:'des', caseHint:'genitive (sich erinnern + genitive)' }
    ]},
    { id: 'db6', questions: [
      { id:'db16', type:'multiple-choice', prompt:'16. Du fehlst ___.\nChoose the correct pronoun.', correctAnswer:'mir', options:['mich','mir','dir','dich'] },
      { id:'db17', type:'fill-blank', prompt:'17. Trotz ___ Regens gehen wir spazieren.', correctAnswer:'des', caseHint:'genitive (trotz + genitive)' },
      { id:'db18', type:'fill-blank', prompt:'18. Er gibt ___ Kind ein Eis.', correctAnswer:'dem', caseHint:'dative neuter' }
    ]},
    { id: 'db7', questions: [
      { id:'db19', type:'fill-blank', prompt:'19. Das ist die Meinung ___ Experten.', correctAnswer:'des', caseHint:'genitive masculine' },
      { id:'db20', type:'multiple-choice', prompt:'20. Wir wohnen bei ___ Großeltern.\nChoose the correct form.', correctAnswer:'den', options:['den','dem','die','der'] }
    ]}
  ]
};