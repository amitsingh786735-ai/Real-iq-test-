import { Question, Difficulty } from '../types';

const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const shuffle = <T>(array: T[]): T[] => {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

let globalId = 1;

function getNumberSeries(): Question[] {
  const q: Question[] = [];
  
  // Easy: +N or -N (15 questions)
  for (let i = 0; i < 15; i++) {
    const start = randInt(2, 20);
    const step = randInt(2, 10);
    const sign = Math.random() > 0.5 ? 1 : -1;
    const seq = [start, start + sign*step, start + sign*step*2, start + sign*step*3, start + sign*step*4];
    const ans = (start + sign*step*5);
    const opts = shuffle([ans, ans + step, ans - step, ans + step*2]);
    q.push({
      id: globalId++, category: 'Number Series', difficulty: 'Easy', points: 1,
      content: {
        en: { text: "What comes next in the sequence?", visual: `${seq.join(', ')}, ?`, options: opts.map(String) },
        hi: { text: "श्रृंखला में अगला क्या आएगा?", visual: `${seq.join(', ')}, ?`, options: opts.map(String) }
      },
      correctAnswerIndex: opts.indexOf(ans)
    });
  }

  // Medium: *N or alternating (20 questions)
  for (let i = 0; i < 20; i++) {
    const start = randInt(2, 10);
    const isMul = Math.random() > 0.5;
    let seq = [];
    let ans = 0;
    let opts = [];
    if (isMul) {
      const mul = randInt(2, 4);
      seq = [start, start*mul, start*mul*mul, start*mul*mul*mul];
      ans = seq[3] * mul;
      opts = shuffle([ans, ans + start, ans*mul, ans - start]);
    } else {
      const step1 = randInt(2, 5);
      const step2 = randInt(1, 4);
      seq = [start, start+step1, start+step1-step2, start+step1*2-step2, start+step1*2-step2*2];
      ans = seq[4] + step1;
      opts = shuffle([ans, ans + 1, ans - 1, ans + step1]);
    }
    q.push({
      id: globalId++, category: 'Number Series', difficulty: 'Medium', points: 2,
      content: {
        en: { text: "Find the next number:", visual: `${seq.join(', ')}, ?`, options: opts.map(String) },
        hi: { text: "अगली संख्या ज्ञात करें:", visual: `${seq.join(', ')}, ?`, options: opts.map(String) }
      },
      correctAnswerIndex: opts.indexOf(ans)
    });
  }

  // Hard: Squares, n^n, Fibonacci-like (15 questions)
  for (let i = 0; i < 15; i++) {
    const type = randInt(1, 3);
    let seq: number[] = [];
    let ans = 0;
    let opts: number[] = [];
    if (type === 1) { // Squares/Cubes + offset
      const offset = randInt(-2, 2);
      const power = randInt(2, 3);
      seq = [1**power+offset, 2**power+offset, 3**power+offset, 4**power+offset];
      ans = 5**power+offset;
      opts = shuffle([ans, ans+1, ans-1, 6**power+offset]);
    } else if (type === 2) { // Fibonacci like
      const a = randInt(1, 5);
      const b = randInt(1, 5);
      seq = [a, b, a+b, a+2*b, 2*a+3*b];
      ans = 3*a+5*b;
      opts = shuffle([ans, ans+a, ans+b, ans-a]);
    } else { // *N + Y
      const mul = randInt(2, 3);
      const add = randInt(1, 3);
      let curr = randInt(1, 3);
      seq.push(curr);
      for(let j=0; j<4; j++) { curr = curr*mul+add; seq.push(curr); }
      ans = curr*mul+add;
      opts = shuffle([ans, ans+add, ans*mul, ans-add]);
    }
    q.push({
      id: globalId++, category: 'Number Series', difficulty: 'Hard', points: 3,
      content: {
        en: { text: "What is the next number?", visual: `${seq.join(', ')}, ?`, options: opts.map(String) },
        hi: { text: "अगली संख्या क्या है?", visual: `${seq.join(', ')}, ?`, options: opts.map(String) }
      },
      correctAnswerIndex: opts.indexOf(ans)
    });
  }
  
  return q;
}

function getOddOneOut(): Question[] {
  const q: Question[] = [];
  
  const categories = {
    fruits: { en: ['Apple', 'Banana', 'Orange', 'Mango', 'Grape', 'Peach'], hi: ['सेब', 'केला', 'संतरा', 'आम', 'अंगूर', 'आड़ू'] },
    colors: { en: ['Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Purple'], hi: ['लाल', 'नीला', 'हरा', 'पीला', 'गुलाबी', 'बैंगनी'] },
    animals: { en: ['Dog', 'Cat', 'Lion', 'Tiger', 'Elephant', 'Horse'], hi: ['कुत्ता', 'बिल्ली', 'शेर', 'बाघ', 'हाथी', 'घोड़ा'] },
    vehicles: { en: ['Car', 'Bus', 'Train', 'Airplane', 'Bicycle', 'Boat'], hi: ['कार', 'बस', 'ट्रेन', 'हवाई जहाज', 'साइकिल', 'नाव'] },
    instruments: { en: ['Guitar', 'Piano', 'Flute', 'Violin', 'Drum', 'Trumpet'], hi: ['गिटार', 'पियानो', 'बांसुरी', 'वायलिन', 'ड्रम', 'तुरही'] }
  };
  const catKeys = Object.keys(categories) as (keyof typeof categories)[];

  for(let i = 0; i < 50; i++) {
    const diff = i < 15 ? 'Easy' : i < 35 ? 'Medium' : 'Hard';
    const points = diff === 'Easy' ? 1 : diff === 'Medium' ? 2 : 3;
    
    let isMath = diff === 'Hard' && Math.random() > 0.5;

    if (isMath) {
      // Math based odd one out
      const isPrime = Math.random() > 0.5;
      if (isPrime) {
        const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
        const composites = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18];
        const pList = shuffle(primes).slice(0, 3);
        const cVal = composites[randInt(0, composites.length-1)];
        const opts = shuffle([...pList, cVal]);
        q.push({
          id: globalId++, category: 'Odd One Out', difficulty: diff, points,
          content: {
            en: { text: "Which number does not belong?", options: opts.map(String) },
            hi: { text: "कौन सी संख्या समूह से संबंधित नहीं है?", options: opts.map(String) }
          },
          correctAnswerIndex: opts.indexOf(cVal)
        });
      } else {
        const evens = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20];
        const odds = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
        const eList = shuffle(evens).slice(0, 3);
        const oVal = odds[randInt(0, odds.length-1)];
        const opts = shuffle([...eList, oVal]);
        q.push({
          id: globalId++, category: 'Odd One Out', difficulty: diff, points,
          content: {
            en: { text: "Which number does not belong?", options: opts.map(String) },
            hi: { text: "कौन सी संख्या समूह से संबंधित नहीं है?", options: opts.map(String) }
          },
          correctAnswerIndex: opts.indexOf(oVal)
        });
      }
    } else {
      // Word based
      const c1 = catKeys[randInt(0, catKeys.length - 1)];
      let c2 = catKeys[randInt(0, catKeys.length - 1)];
      while(c1 === c2) c2 = catKeys[randInt(0, catKeys.length - 1)];

      const itemsC1_en = shuffle([...categories[c1].en]).slice(0, 3);
      const itemC2_en = categories[c2].en[randInt(0, categories[c2].en.length - 1)];
      
      const i1 = categories[c1].en.indexOf(itemsC1_en[0]);
      const i2 = categories[c1].en.indexOf(itemsC1_en[1]);
      const i3 = categories[c1].en.indexOf(itemsC1_en[2]);
      const i4 = categories[c2].en.indexOf(itemC2_en);

      const itemsC1_hi = [categories[c1].hi[i1], categories[c1].hi[i2], categories[c1].hi[i3]];
      const itemC2_hi = categories[c2].hi[i4];

      const optsEn = shuffle([...itemsC1_en, itemC2_en]);
      const ansIdx = optsEn.indexOf(itemC2_en);
      
      const optsHi = optsEn.map(enWord => {
        if(enWord === itemC2_en) return itemC2_hi;
        return itemsC1_hi[itemsC1_en.indexOf(enWord)];
      });

      q.push({
        id: globalId++, category: 'Odd One Out', difficulty: diff, points,
        content: {
          en: { text: "Which word does not belong to the group?", options: optsEn },
          hi: { text: "इनमें से कौन सा शब्द समूह से संबंधित नहीं है?", options: optsHi }
        },
        correctAnswerIndex: ansIdx
      });
    }
  }
  return q;
}

function getVerbalAnalogies(): Question[] {
  const q: Question[] = [];
  
  const rels = [
    { pairs: [{en:['Doctor','Hospital'], hi:['डॉक्टर','अस्पताल']}, {en:['Teacher','School'], hi:['शिक्षक','स्कूल']}, {en:['Chef','Restaurant'], hi:['शेफ','रेस्तरां']}, {en:['Farmer','Field'], hi:['किसान','खेत']}] },
    { pairs: [{en:['Hot','Cold'], hi:['गर्म','ठंडा']}, {en:['Day','Night'], hi:['दिन','रात']}, {en:['Fast','Slow'], hi:['तेज़','धीमा']}, {en:['Happy','Sad'], hi:['खुश','उदास']}] },
    { pairs: [{en:['Bird','Fly'], hi:['पक्षी','उड़ना']}, {en:['Fish','Swim'], hi:['मछली','तैरना']}, {en:['Kangaroo','Jump'], hi:['कंगारू','कूदना']}, {en:['Snake','Slither'], hi:['सांप','रेंगना']}] },
    { pairs: [{en:['Pen','Write'], hi:['कलम','लिखना']}, {en:['Knife','Cut'], hi:['चाकू','काटना']}, {en:['Broom','Sweep'], hi:['झाड़ू','बुहारना']}, {en:['Shovel','Dig'], hi:['फावड़ा','खोदना']}] },
    { pairs: [{en:['Tree','Forest'], hi:['पेड़','जंगल']}, {en:['Sand','Desert'], hi:['रेत','रेगिस्तान']}, {en:['Star','Galaxy'], hi:['तारा','आकाशगंगा']}, {en:['Water','Ocean'], hi:['पानी','महासागर']}] }
  ];

  for(let i=0; i<50; i++) {
    const diff = i < 15 ? 'Easy' : i < 35 ? 'Medium' : 'Hard';
    const points = diff === 'Easy' ? 1 : diff === 'Medium' ? 2 : 3;
    
    const r = rels[randInt(0, rels.length-1)];
    const p1Idx = randInt(0, r.pairs.length-1);
    let p2Idx = randInt(0, r.pairs.length-1);
    while(p1Idx === p2Idx) p2Idx = randInt(0, r.pairs.length-1);

    const p1 = r.pairs[p1Idx];
    const p2 = r.pairs[p2Idx];

    const wrongOptsEn = r.pairs.filter((_, idx) => idx !== p2Idx).map(p => p.en[1]);
    const wrongOptsHi = r.pairs.filter((_, idx) => idx !== p2Idx).map(p => p.hi[1]);
    
    const rawOptsEn = [p2.en[1], wrongOptsEn[0], wrongOptsEn[1], wrongOptsEn[2] || 'Random'].slice(0, 4);
    const rawOptsHi = [p2.hi[1], wrongOptsHi[0], wrongOptsHi[1], wrongOptsHi[2] || 'यादृच्छिक'].slice(0, 4);

    const shuffledIndices = shuffle([0, 1, 2, 3]);
    const optsEn = shuffledIndices.map(idx => rawOptsEn[idx]);
    const optsHi = shuffledIndices.map(idx => rawOptsHi[idx]);
    const ansIdx = shuffledIndices.indexOf(0);

    q.push({
      id: globalId++, category: 'Verbal Analogies', difficulty: diff, points,
      content: {
        en: { text: `${p1.en[0]} : ${p1.en[1]} :: ${p2.en[0]} : ?`, options: optsEn },
        hi: { text: `${p1.hi[0]} : ${p1.hi[1]} :: ${p2.hi[0]} : ?`, options: optsHi }
      },
      correctAnswerIndex: ansIdx
    });
  }
  return q;
}

function getLogicalReasoning(): Question[] {
  const q: Question[] = [];
  
  const namesEn = ['Alice', 'Bob', 'Charlie', 'David'];
  const namesHi = ['अमित', 'रवि', 'सुमित', 'रोहित'];

  for(let i=0; i<50; i++) {
    const diff = i < 15 ? 'Easy' : i < 35 ? 'Medium' : 'Hard';
    const points = diff === 'Easy' ? 1 : diff === 'Medium' ? 2 : 3;

    let type = randInt(1, 3);
    
    if (type === 1) {
       const n1Idx = 0, n2Idx = 1, n3Idx = 2;
       const qEn = `If ${namesEn[n1Idx]} is taller than ${namesEn[n2Idx]}, and ${namesEn[n2Idx]} is taller than ${namesEn[n3Idx]}, who is the tallest?`;
       const qHi = `यदि ${namesHi[n1Idx]}, ${namesHi[n2Idx]} से लंबा है, और ${namesHi[n2Idx]}, ${namesHi[n3Idx]} से लंबा है, तो सबसे लंबा कौन है?`;
       
       const optsEn = shuffle([namesEn[n1Idx], namesEn[n2Idx], namesEn[n3Idx], 'Cannot be determined']);
       const ansIdx = optsEn.indexOf(namesEn[n1Idx]);
       const optsHi = optsEn.map(opt => {
           if(opt === 'Cannot be determined') return 'तय नहीं किया जा सकता';
           return namesHi[namesEn.indexOf(opt)];
       });
       q.push({
         id: globalId++, category: 'Logical Reasoning', difficulty: diff, points,
         content: { en: { text: qEn, options: optsEn }, hi: { text: qHi, options: optsHi } },
         correctAnswerIndex: ansIdx
       });
    } else if (type === 2) {
       const x = randInt(3, 10);
       const y = randInt(20, 100);
       const qEn = `If ${x} machines make ${x} widgets in ${x} minutes, how long does it take ${y} machines to make ${y} widgets?`;
       const qHi = `यदि ${x} मशीनें ${x} मिनट में ${x} विजेट बनाती हैं, तो ${y} मशीनों को ${y} विजेट बनाने में कितना समय लगेगा?`;
       
       const ans = x.toString();
       const optsEn = shuffle([ans, y.toString(), '1', (x*y).toString()]).map(s => s + ' min');
       const ansIdx = optsEn.indexOf(ans + ' min');
       const optsHi = optsEn.map(s => s.replace(' min', ' मिनट'));
       
       q.push({
         id: globalId++, category: 'Logical Reasoning', difficulty: diff, points,
         content: { en: { text: qEn, options: optsEn }, hi: { text: qHi, options: optsHi } },
         correctAnswerIndex: ansIdx
       });
    } else {
       const ball = randInt(5, 20) * 10;
       const diffPrice = randInt(5, 15) * 10;
       const bat = ball + diffPrice;
       const total = bat + ball;
       
       const qEn = `A bat and a ball cost $${(total/100).toFixed(2)} in total. The bat costs $${(diffPrice/100).toFixed(2)} more than the ball. How much does the ball cost?`;
       const qHi = `एक बैट और एक गेंद की कुल कीमत $${(total/100).toFixed(2)} है। बैट की कीमत गेंद से $${(diffPrice/100).toFixed(2)} अधिक है। गेंद की कीमत कितनी है?`;

       const ansStr = `$${(ball/100).toFixed(2)}`;
       const trapStr = `$${((total-diffPrice)/100).toFixed(2)}`;
       const optsEn = shuffle([ansStr, trapStr, `$${(bat/100).toFixed(2)}`, `$0.05`]);
       const ansIdx = optsEn.indexOf(ansStr);

       q.push({
         id: globalId++, category: 'Logical Reasoning', difficulty: diff, points,
         content: { en: { text: qEn, options: [...optsEn] }, hi: { text: qHi, options: [...optsEn] } },
         correctAnswerIndex: ansIdx
       });
    }
  }
  return q;
}

function getSpatialReasoning(): Question[] {
  const q: Question[] = [];
  
  for(let i=0; i<50; i++) {
    const diff = i < 15 ? 'Easy' : i < 35 ? 'Medium' : 'Hard';
    const points = diff === 'Easy' ? 1 : diff === 'Medium' ? 2 : 3;

    let type = randInt(1, 3);
    
    if (type === 1) { // Rotation
       const chars = ['p', 'b', 'd', 'q', 'M', 'W'];
       const pairs = {'p':'d', 'b':'q', 'd':'p', 'q':'b', 'M':'W', 'W':'M'};
       const char = chars[randInt(0, chars.length-1)];
       const ans = pairs[char as keyof typeof pairs];
       
       const optsEn = shuffle([ans, char, char==='p'?'q':'p', char==='M'?'N':'M']);
       q.push({
         id: globalId++, category: 'Spatial Reasoning', difficulty: diff, points,
         content: { 
           en: { text: `If you rotate '${char}' 180 degrees, what letter do you get?`, options: optsEn },
           hi: { text: `यदि आप '${char}' को 180 डिग्री घुमाते हैं, तो आपको कौन सा अक्षर मिलेगा?`, options: optsEn } 
         },
         correctAnswerIndex: optsEn.indexOf(ans)
       });
    } else if (type === 2) { // Cube
       const n = randInt(3, 5);
       const ans = (n*n*n - (n-2)*(n-2)*(n-2)).toString();
       const trap1 = (n*n*n).toString();
       const trap2 = ((n-1)*(n-1)*(n-1)).toString();
       const trap3 = (n*n*n - n).toString();
       
       const optsEn = shuffle([ans, trap1, trap2, trap3]);
       q.push({
         id: globalId++, category: 'Spatial Reasoning', difficulty: diff, points,
         content: { 
           en: { text: `How many small cubes make up a ${n}x${n}x${n} Rubik's cube, excluding the central core?`, options: optsEn },
           hi: { text: `एक ${n}x${n}x${n} रूबिक क्यूब में कितने छोटे क्यूब होते हैं, यदि केंद्र कोर को हटा दिया जाए?`, options: optsEn } 
         },
         correctAnswerIndex: optsEn.indexOf(ans)
       });
    } else { // Clock
       const h = randInt(1, 12);
       const m = randInt(0, 11) * 5;
       const angle = Math.abs(0.5 * (60 * h - 11 * m));
       const finalAngle = Math.min(angle, 360 - angle);
       
       const ans = `${finalAngle} degrees`;
       const trap1 = `${Math.abs(30*h - 6*m)} degrees`;
       const trap2 = `${finalAngle + 15} degrees`;
       const trap3 = `${Math.max(0, finalAngle - 10)} degrees`;
       
       const optsEn = shuffle([ans, trap1, trap2, trap3]);
       const optsHi = optsEn.map(s => s.replace('degrees', 'डिग्री'));
       
       q.push({
         id: globalId++, category: 'Spatial Reasoning', difficulty: diff, points,
         content: { 
           en: { text: `A clock shows ${h}:${m === 0 ? '00' : m < 10 ? '0'+m : m}. What is the smaller angle between the hour and minute hands?`, options: optsEn },
           hi: { text: `एक घड़ी में ${h}:${m === 0 ? '00' : m < 10 ? '0'+m : m} बजे हैं। घंटे और मिनट की सुई के बीच का छोटा कोण क्या है?`, options: optsHi } 
         },
         correctAnswerIndex: optsEn.indexOf(ans)
       });
    }
  }
  return q;
}

function getPatternRecognition(): Question[] {
  const q: Question[] = [];
  
  for(let i=0; i<50; i++) {
    const diff = i < 15 ? 'Easy' : i < 35 ? 'Medium' : 'Hard';
    const points = diff === 'Easy' ? 1 : diff === 'Medium' ? 2 : 3;

    const type = randInt(1, 2);
    if (type === 1) { // Alpha series
      const start = randInt(65, 75); // A-K
      const step = randInt(1, 3);
      const seq = [String.fromCharCode(start), String.fromCharCode(start+step), String.fromCharCode(start+step*2), String.fromCharCode(start+step*3)];
      const ans = String.fromCharCode(start+step*4);
      const optsEn = shuffle([ans, String.fromCharCode(start+step*5), String.fromCharCode(start+step*3+1), String.fromCharCode(start+step*4+1)]);
      
      q.push({
         id: globalId++, category: 'Pattern Recognition', difficulty: diff, points,
         content: { 
           en: { text: "What is the next letter?", visual: `${seq.join(', ')}, ?`, options: optsEn },
           hi: { text: "अगला अक्षर क्या है?", visual: `${seq.join(', ')}, ?`, options: optsEn } 
         },
         correctAnswerIndex: optsEn.indexOf(ans)
       });
    } else { // Grid
      const shapes = ['■', '□', '▲', '○', '★', '●'];
      const s1 = shapes[randInt(0, shapes.length-1)];
      let s2 = shapes[randInt(0, shapes.length-1)];
      while(s1 === s2) s2 = shapes[randInt(0, shapes.length-1)];
      
      const visual = [`${s1} ${s2} ${s1}`, `${s2} ${s1} ${s2}`, `${s1} ${s2} ?`];
      const ans = s1;
      const optsEn = shuffle([ans, s2, shapes.find(s=>s!==s1&&s!==s2)||'★', '●']);
      
      q.push({
         id: globalId++, category: 'Pattern Recognition', difficulty: diff, points,
         content: { 
           en: { text: "Find the missing piece in the grid:", visual, options: optsEn },
           hi: { text: "ग्रिड में लुप्त टुकड़ा खोजें:", visual, options: optsEn } 
         },
         correctAnswerIndex: optsEn.indexOf(ans)
       });
    }
  }
  return q;
}

export function generateAllQuestions(): Question[] {
  globalId = 1;
  const all = [
    ...getNumberSeries(),
    ...getOddOneOut(),
    ...getVerbalAnalogies(),
    ...getLogicalReasoning(),
    ...getSpatialReasoning(),
    ...getPatternRecognition()
  ];
  return all;
}
