export const INJURY_DATA = [
  {
    id: 1,
    bodyPart: 'Knee',
    side: 'Right',
    summary: 'Grade 2 ACL sprain from playing soccer.',
    detailedSummary: 'The injury was a Grade 2 sprain of the Anterior Cruciate Ligament (ACL), sustained during a soccer match. The initial diagnosis indicated significant swelling and instability in the knee joint.',
    status: 'Strength is at 90% of pre-injury level. Focus is now on sport-specific drills.',
    progress: 90,
    routine: 'R.I.C.E. -> Physical therapy (quad/hamstring focus) -> Plyometrics and agility drills.',
    timespan: '6 months',
    images: [
      { id: '1-1', type: 'illustration', source: require('../assets/icon.png') }, // Placeholder
      { id: '1-2', type: 'user_upload', source: require('../assets/splash.png') }, // Placeholder
    ]
  },
  {
    id: 2,
    bodyPart: 'Shoulder',
    side: 'Left',
    summary: 'Rotator cuff strain from lifting weights.',
    detailedSummary: 'A mild strain of the supraspinatus muscle, part of the rotator cuff. Occurred during an overhead press. Limited range of motion for the first week.',
    status: 'Completed physical therapy. Now focusing on preventative stretching.',
    progress: 100,
    routine: 'Rest and ice -> Gentle stretching -> Strengthening with resistance bands.',
    timespan: '2 months',
    images: [
      { id: '2-1', type: 'illustration', source: require('../assets/icon.png') }, // Placeholder
    ]
  },
  {
    id: 3,
    bodyPart: 'Ankle',
    side: 'Right',
    summary: 'Ankle sprain from running on uneven terrain.',
    detailedSummary: 'Lateral ankle sprain involving the anterior talofibular ligament. Caused by an inversion of the foot.',
    status: 'Back to running, but with a supportive brace for long distances.',
    progress: 85,
    routine: 'Ankle circles and alphabet exercises -> Balance board training -> Gradual return to running.',
    timespan: '3 months',
    images: [
      { id: '3-1', type: 'illustration', source: require('../assets/icon.png') }, // Placeholder
    ]
  }
];
