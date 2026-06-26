// flowchart symbol data

export const targets = [
  {
    id: 'terminator',
    name: 'Terminator',
    desc: 'Start / End block — Titik mulai dan selesainya sebuah program.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="6"/></svg>',
    code: `int main() {
    // ... isi program berjalan di sini ...
    return 0;
}`
  },
  {
    id: 'data',
    name: 'Data',
    desc: 'Input / Output — Deklarasi variabel, membaca data masuk, dan mencetak hasil.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 4h15l-5 16H2z"/></svg>',
    code: `// 1. Deklarasi Data (Membuat variabel)
int attack;
int defense;
int monsterHp = 100;

// 2. Input Data
cin >> attack >> defense;

// ... proses & kondisi terjadi di sini ...

// 3. Output hasil ke layar
cout << "Sisa HP Monster: " << monsterHp << endl;`
  },
  {
    id: 'process',
    name: 'Process',
    desc: 'Processing step — Melakukan operasi matematika atau pengolahan data.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14"/></svg>',
    code: `// 2. Kalkulasi jumlah damage (serangan dikurangi pertahanan)
int damage = attack - defense;`
  },
  {
    id: 'decision',
    name: 'Decision',
    desc: 'Conditional branch — Program memilih jalur bercabang berdasarkan kondisi (If/Else).',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l10 10-10 10L2 12z"/></svg>',
    code: `// 3. Pengecekan kondisi: apakah serangan menembus pertahanan?
if (damage > 0) {
    monsterHp = monsterHp - damage; // Serangan berhasil!
} else {
    monsterHp = monsterHp - 1; // Serangan terblokir, damage minimal 1
}`
  },
  {
    id: 'fullcode',
    name: 'Full Code',
    desc: 'Gabungan seluruh kode program yang utuh.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/></svg>',
    code: `#include <iostream>
using namespace std;

int main() {
    // [INPUT]
    int monsterHp = 100;
    int attack, defense;
    
    cin >> attack >> defense;
    
    // [PROCESS]
    int damage = attack - defense;
    
    // [DECISION]
    if (damage > 0) {
        monsterHp = monsterHp - damage;
    } else {
        monsterHp = monsterHp - 1; 
    }
    
    // [OUTPUT]
    cout << "Sisa HP: " << monsterHp << endl;
    
    return 0;
}`
  }
];
