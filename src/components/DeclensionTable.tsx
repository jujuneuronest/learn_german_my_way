import React, { useState } from 'react';

// Data structure matching the all‑in‑one chart
// Each entry: [article (strong/weak/no), other Det (strong/weak/no), adjective (strong/weak/no)]
// "—" means no declension, single letters represent endings (e.g. "r" for "-er")
type Endings = [string, string, string];

const data: Record<string, Record<string, Endings>> = {
  Nominative: {
    masculine:  ['—', 'r', 'e'],
    feminine:   [' ', 'e', 'e'],
    neuter:     ['—', 's', 'e'],
    plural:     [' ', 'e', 'n'],
  },
  Accusative: {
    masculine:  [' ', 'n', 'n'],
    feminine:   [' ', 'e', 'e'],
    neuter:     ['—', 's', 'e'],
    plural:     [' ', 'e', 'n'],
  },
  Dative: {
    masculine:  [' ', 'm', 'n'],
    feminine:   [' ', 'r', 'n'],
    neuter:     [' ', 'm', 'n'],
    plural:     [' ', 'n', 'n'],
  },
  Genitive: {
    masculine:  [' ', 's', 'n'],
    feminine:   [' ', 'r', 'n'],
    neuter:     [' ', 's', 'n'],
    plural:     [' ', 'r', 'n'],
  },
};

const caseNames = Object.keys(data);
const genders = ['masculine', 'feminine', 'neuter', 'plural'];
const genderLabels: Record<string, string> = {
  masculine: 'Masculine',
  feminine: 'Feminine',
  neuter: 'Neuter',
  plural: 'Plural',
};

const DeclensionTable: React.FC = () => {
  const [highlight, setHighlight] = useState<{ caseName: string; gender: string } | null>(null);

  // Determine the class for each ending based on type (article / other det / adj)
  const getClass = (type: 'article' | 'otherDet' | 'adj', value: string) => {
    if (value === '—') return 'no-ending';
    // Strong vs weak logic: for simplicity, we treat article endings as strong when present,
    // other det can be strong or no ending, adjective endings: "er", "es" etc. are strong, "e", "en" are weak.
    if (type === 'adj') {
      if (value === 'e' || value === 'n') return 'weak';
      return 'strong';
    }
    // For article and other det, if not "—", it's strong
    return 'strong';
  };

  return (
    <div className="declension-table-wrapper">
      <h4>All‑In‑One Declensions Chart</h4>
      <p className="table-hint">Articles • Other Determiners • Adjective Endings</p>
      <div className="table-scroll">
        <table className="declension-table">
          <thead>
            <tr>
              <th></th>
              {genders.map(g => (
                <th key={g}>{genderLabels[g]}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {caseNames.map(c => (
              <tr key={c}>
                <td className="case-label">{c}</td>
                {genders.map(g => {
                  const endings = data[c][g];
                  const isHighlighted = highlight?.caseName === c && highlight?.gender === g;
                  return (
                    <td
                      key={g}
                      className={`endings-cell ${isHighlighted ? 'highlight' : ''}`}
                      onMouseEnter={() => setHighlight({ caseName: c, gender: g })}
                      onMouseLeave={() => setHighlight(null)}
                    >
                      <span className={`ending ${getClass('article', endings[0])}`}>{endings[0]}</span>
                      <span className={`ending ${getClass('otherDet', endings[1])}`}>{endings[1]}</span>
                      <span className={`ending ${getClass('adj', endings[2])}`}>{endings[2]}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="legend">
        <span className="legend-item"><span className="ending strong">strong</span> strong declension</span>
        <span className="legend-item"><span className="ending weak">weak</span> weak declension</span>
        <span className="legend-item"><span className="ending no-ending">—</span> no declension</span>
      </div>
    </div>
  );
};

export default DeclensionTable;