import type { Test } from '../../../types';

export const test1aNomAkk: Test = {
  id: 'test-1a',
  title: 'Test 1A: Nominative & Accusative',
  lessonId: 'german-cases',
  description: 'Identify subjects and direct objects, choose the correct definite and indefinite articles in nominative and accusative.',
  pages: [
    // ----- A: Subjects & Objects -----
    { id: 'a1', questions: [
      { id: 'a1a', type:'multiple-choice', prompt:'1a. Paul built a house.\nFind the subject:', correctAnswer:'Paul', options:['Paul','house','built'], language: 'en'  },
      { id: 'a1b', type:'multiple-choice', prompt:'1b. Paul built a house.\nFind the direct object:', correctAnswer:'house', options:['Paul','house','built'], language: 'en'  },
      { id: 'a2a', type:'multiple-choice', prompt:'2a. You are studying the accusative case.\nFind the subject:', correctAnswer:'You', options:['You','are studying','the accusative case'], language: 'en' }
    ]},
    { id: 'a2', questions: [
      { id: 'a2b', type:'multiple-choice', prompt:'2b. You are studying the accusative case.\nFind the direct object:', correctAnswer:'the accusative case', options:['You','the accusative case','are studying'], language: 'en'  },
      { id: 'a3a', type:'multiple-choice', prompt:'3a. The hungry man ate cake, pie and rolls.\nFind the subject:', correctAnswer:'The hungry man', options:['The hungry man','ate','cake, pie and rolls'], language: 'en'  },
      { id: 'a3b', type:'multiple-choice', prompt:'3b. The hungry man ate cake, pie and rolls.\nFind the direct object(s):', correctAnswer:'cake, pie and rolls', options:['The hungry man','cake, pie and rolls','ate'], language: 'en'  }
    ]},
    { id: 'a3', questions: [
      { id: 'a4a', type:'multiple-choice', prompt:'4a. Mike wrapped and sent the package.\nFind the subject:', correctAnswer:'Mike', options:['Mike','wrapped and sent','the package'], language: 'en'  },
      { id: 'a4b', type:'multiple-choice', prompt:'4b. Mike wrapped and sent the package.\nFind the direct object:', correctAnswer:'the package', options:['Mike','the package','wrapped and sent'], language: 'en'  },
      { id: 'a5a', type:'multiple-choice', prompt:'5a. Jeff and Carl speak the same language.\nFind the subject:', correctAnswer:'Jeff and Carl', options:['Jeff and Carl','speak','the same language'], language: 'en' }
    ]},
    { id: 'a4', questions: [
      { id: 'a5b', type:'multiple-choice', prompt:'5b. Jeff and Carl speak the same language.\nFind the direct object:', correctAnswer:'the same language', options:['Jeff and Carl','the same language','speak'], language: 'en'  },
      { id: 'a6a', type:'multiple-choice', prompt:'6a. Did you do your lessons correctly?\nFind the subject:', correctAnswer:'you', options:['you','did do','your lessons'], language: 'en'  },
      { id: 'a6b', type:'multiple-choice', prompt:'6b. Did you do your lessons correctly?\nFind the direct object:', correctAnswer:'your lessons', options:['you','your lessons','correctly'], language: 'en' }
    ]},
    // ----- B: Definite articles -----
    { id: 'b1', questions: [
      { id:'b1', type:'fill-blank', prompt:'**B. Der-die-das-den?**\n1. Hörst du ___ Musik gern?', correctAnswer:'die', caseHint:'accusative feminine' },
      { id:'b2', type:'fill-blank', prompt:'2. ___ Studenten (pl) spielen gern Tischfußball.', correctAnswer:'Die', caseHint:'nominative plural' },
      { id:'b3', type:'fill-blank', prompt:'3. Ich sehe ___ Overheadprojektor nicht.', correctAnswer:'den', caseHint:'accusative masculine' }
    ]},
    { id: 'b2', questions: [
      { id:'b4', type:'fill-blank', prompt:'4. ___ Tisch ist grau.', correctAnswer:'Der', caseHint:'nominative masculine' },
      { id:'b5', type:'fill-blank', prompt:'5. Findest du ___ Tür nicht?', correctAnswer:'die', caseHint:'accusative feminine' },
      { id:'b6', type:'fill-blank', prompt:'6. ___ Vater versteht das Kind nicht. (article for Vater)', correctAnswer:'Der', caseHint:'nominative masculine' }
    ]},
    { id: 'b3', questions: [
      { id:'b7', type:'fill-blank', prompt:'7. Der Vater versteht ___ Kind nicht. (article for Kind)', correctAnswer:'das', caseHint:'accusative neuter' },
      { id:'b8', type:'fill-blank', prompt:'8. ___ Kind versteht den Vater nicht. (article for Kind)', correctAnswer:'Das', caseHint:'nominative neuter' }
    ]},
    // ----- C: Indefinite articles -----
    { id: 'c1', questions: [
      { id:'c1', type:'fill-blank', prompt:'**C. Ein-eine-einen?**\n1. Steven King schreibt ___ Buch.', correctAnswer:'ein', caseHint:'accusative neuter' },
      { id:'c2', type:'fill-blank', prompt:'2. Hast du ___ Stift?', correctAnswer:'einen', caseHint:'accusative masculine' },
      { id:'c3', type:'fill-blank', prompt:'3. Wir besuchen ___ Freund.', correctAnswer:'einen', caseHint:'accusative masculine' }
    ]},
    { id: 'c2', questions: [
      { id:'c4', type:'fill-blank', prompt:'4. ___ Freund besucht uns.', correctAnswer:'Ein', caseHint:'nominative masculine' },
      { id:'c5a', type:'fill-blank', prompt:'5. Ich habe ___ Bruder und eine Schwester. (article for Bruder)', correctAnswer:'einen', caseHint:'accusative masculine' },
      { id:'c5b', type:'fill-blank', prompt:'5. Ich habe einen Bruder und ___ Schwester. (article for Schwester)', correctAnswer:'eine', caseHint:'accusative feminine' }
    ]},
    { id: 'c3', questions: [
      { id:'c6', type:'fill-blank', prompt:'6. Lars kauft ___ CD (f).', correctAnswer:'eine', caseHint:'accusative feminine' },
      { id:'c7', type:'fill-blank', prompt:'7. ___ Student kommt ins Klassenzimmer.', correctAnswer:'Ein', caseHint:'nominative masculine' },
      { id:'c8', type:'fill-blank', prompt:'8. Heute Abend sehe ich ___ Film (m).', correctAnswer:'einen', caseHint:'accusative masculine' }
    ]},
    // ----- D: Mixed articles -----
    { id: 'd1', questions: [
      { id:'d1', type:'fill-blank', prompt:'**D. Alles zusammen. (Articles only)**\nIch habe ___ Bruder.', correctAnswer:'einen', caseHint:'accusative masculine' },
      { id:'d2', type:'fill-blank', prompt:'Wir haben auch ___ Schwester, Annette.', correctAnswer:'eine', caseHint:'accusative feminine' },
      { id:'d3', type:'fill-blank', prompt:'Annette hat ___ Hund (m).', correctAnswer:'einen', caseHint:'accusative masculine' }
    ]},
    { id: 'd2', questions: [
      { id:'d4', type:'fill-blank', prompt:'Meine Eltern haben ___ Katze (f).', correctAnswer:'eine', caseHint:'accusative feminine' }
    ]},
    // ----- E: School subjects -----
    { id: 'e1', questions: [
      { id:'e1', type:'fill-blank', prompt:'**E. Studienfächer.**\n1. Ich lese Tolstoy und Dostoyevsky. Was studiere ich?\nDu studierst ___.', correctAnswer:'Russisch' },
      { id:'e2', type:'fill-blank', prompt:'2. Julia arbeitet im Krankenhaus. Was studiert sie?\nSie studiert ___.', correctAnswer:'Medizin' },
      { id:'e3', type:'fill-blank', prompt:'3. Thomas arbeitet am Computer. Was studiert er?\nEr studiert ___.', correctAnswer:'Informatik' }
    ]},
    { id: 'e2', questions: [
      { id:'e4', type:'fill-blank', prompt:'4. Maria und Lisa haben Van Gogh gern. Was studieren sie?\nSie studieren ___.', correctAnswer:'Kunst' },
      { id:'e5', type:'fill-blank', prompt:'5. Ich lerne über Napoleon und Cromwell. Was studiere ich?\nDu studierst ___.', correctAnswer:'Geschichte' },
      { id:'e6', type:'fill-blank', prompt:'6. Was studierst du (in der Realität)?', correctAnswer:'Deutsch' }
    ]}
  ]
};