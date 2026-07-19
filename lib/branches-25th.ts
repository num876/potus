import { GameState, Choice, NewsItem } from '@/types/game';
import { NarrativeResponse } from './narrative-engine';

export const twentyFifthBranches: Record<string, (state: GameState) => NarrativeResponse> = {
  // TURN 23: The 25th Amendment Mutiny
  'twentyfifth_start': (state) => ({
    narrative: `The West Wing is locked down. At 2:14 PM, you collapsed in the private dining room. Officially, the press secretary is telling a restless briefing room that you are fighting a "persistent seasonal flu" and working aggressively from the residence. Unofficially, you were unresponsive for four terrifying minutes, your pulse thready, the White House physician hovering over you with a defibrillator ready. 

You are awake now, propped up in bed, nursing a bruised ego and a throbbing headache, but the damage in the corridors of power is already metastasizing. The Chief of Staff intercepted a secure text from the Vice President to the Secretary of State thirty minutes ago. The words were clinical and devastating: "We need to discuss Constitutional contingencies. Roosevelt Room, 8 PM. No phones." 

A 25th Amendment mutiny is no longer a paranoid fever dream of the Senior Strategist; it is actively happening down the hall. The Cabinet, a viper's nest of ambitious sycophants who owe you their careers, is quietly calculating whether you are too weak to survive the remainder of your term. If a majority of them, led by the Vice President, sign a letter to the Speaker of the House, you will be stripped of your powers by midnight.

The Attorney General has conveniently made himself unreachable, hiding behind executive privilege while waiting to see who wins. You have mere hours to assert your dominance before the wolves circle. You can ruthlessly decapitate the rebellion by firing the Vice President—or forcing a very public, very humiliating resignation. You could artificially manufacture a sudden, high-stakes national security crisis to force the Cabinet to rally around the Commander in Chief. Or, you could drag your battered body down to the briefing room and submit to a grueling, live public medical exam to prove your fitness, knowing a single tremor could end your presidency.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'The VP has the Treasury and State secretaries on board. We have three hours to break up the quorum.' },
      { character: 'Vice President', line: 'Mr. President, I am praying for your recovery. We just need to ensure the continuity of government in this delicate time.' },
      { character: 'Senior Strategist', line: 'Fire them all. The entire Cabinet. Force the VP out before midnight. If you show weakness now, you\'re a footnote in history.' },
      { character: 'NYT Reporter', line: 'Mr. President, can you confirm reports that a defibrillator was brought into the private dining room this afternoon?' }
    ],
    ticker: [
      { id: 't_25_1', source: 'AP', headline: 'White House cancels all afternoon events citing President\'s minor illness', urgency: 'high', requiresResponse: false },
      { id: 't_25_2', source: 'CNN', headline: 'Rumors swirl of medical emergency in West Wing; press access severely restricted', urgency: 'breaking', requiresResponse: false },
      { id: 't_25_3', source: 'Fox News', headline: 'Sources: Cabinet members seen arriving for unscheduled, off-the-books evening meeting', urgency: 'high', requiresResponse: false },
      { id: 't_25_4', source: 'NYT', headline: 'Is the 25th Amendment on the table? Legal scholars weigh in on Constitutional crisis', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'twentyfifth_fire_vp', label: 'Force the Vice President\'s immediate resignation', risk: 'nuclear', hint: 'A brutal decapitation strike. Unprecedented.' },
      { id: 'twentyfifth_manufacture_crisis', label: 'Manufacture a sudden military crisis in the Strait of Hormuz', risk: 'high', hint: 'Force them to back the Commander in Chief.' },
      { id: 'twentyfifth_public_exam', label: 'Walk to the press room for a grueling live medical exam', risk: 'medium', hint: 'Prove your fitness, but risk a public collapse.' }
    ],
    stateUpdates: {
      turn: 23,
      crisisLevel: 'critical',
      currentSceneTitle: 'The 25th Amendment Mutiny',
      currentBriefing: 'Your body has failed you, and your Cabinet is circling. Survive the night.'
    }
  }),

  // TURN 24: Fire VP
  'twentyfifth_fire_vp': (state) => ({
    narrative: `You do not wait for the treason to metastasize. With the ruthless precision of an executioner, you summon the Vice President to the residence. Before they can even utter a platitude about your health, you slide a pre-typed letter of resignation across the mahogany table. You inform them, coldly and without breaking eye contact, that if they do not sign it immediately, you will declassify every sordid, illegal detail of their family's offshore financial entanglements. 

The Vice President goes pale, the blood draining from their meticulously focus-grouped face. They sign. Within ten minutes, the Chief of Staff leaks the resignation to a friendly anchor at Fox News, framing it as a "sudden desire to spend more time with family." 

But the decapitation strike sends shockwaves of absolute terror through the rest of the Cabinet. The mutiny is completely shattered, but you have replaced disloyalty with paralyzed, hyper-paranoid fear. The Senate Majority Leader is apoplectic, screaming through the phone that you cannot unilaterally vaporize the constitutional line of succession without a confirmation battle that will tear the party in half. The media is aggressively connecting the dots, smelling the blood on the floor. 

The immediate threat of the 25th Amendment is dead, buried alongside the Vice President's political career. However, you are now operating without a safety net, ruling a fractured executive branch through sheer, unadulterated terror. The Oval Office feels incredibly lonely. Every advisor now looks at you not as a leader, but as a dangerous, wounded animal who will destroy anyone who gets too close. You have survived the night, but the sun is rising on a spectacularly crippled administration.`,
    speakerLines: [
      { character: 'Vice President', line: 'You are a monster. The history books will tear you to pieces for this.' },
      { character: 'Senior Strategist', line: 'That was the most beautiful, ruthless thing I have ever seen. The Cabinet is terrified. We have total control.' },
      { character: 'Senate Majority Leader', line: 'You just created a constitutional vacuum! I don\'t have the votes to confirm a new VP, you son of a bitch.' },
      { character: 'Attorney General', line: 'I serve at the pleasure of the President. My office will, of course, help transition the Vice President\'s staff out of the building.' }
    ],
    ticker: [
      { id: 't_25_5', source: 'Fox News', headline: 'BREAKING: Vice President unexpectedly resigns, citing personal reasons', urgency: 'breaking', requiresResponse: false },
      { id: 't_25_6', source: 'CNN', headline: 'Unprecedented crisis: Presidency left without clear line of succession amid health rumors', urgency: 'high', requiresResponse: true },
      { id: 't_25_7', source: 'NYT', headline: 'Resignation under duress? Sources describe "atmosphere of terror" in West Wing', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'continue_to_26', label: 'Nominate a fiercely loyal sycophant to fill the vacancy', risk: 'medium', hint: 'Try to secure the succession on your own terms.' },
      { id: 'continue_to_26', label: 'Leave the office vacant and consolidate absolute power', risk: 'high', hint: 'Rule entirely alone.' },
      { id: 'continue_to_26', label: 'Purge the rest of the disloyal Cabinet members', risk: 'nuclear', hint: 'Finish the bloodbath.' }
    ],
    stateUpdates: {
      turn: 24,
      crisisLevel: 'constitutional',
      currentSceneTitle: 'The Decapitation Strike',
      currentBriefing: 'You have destroyed the mutiny, but you rule a terrified government.'
    }
  }),

  // TURN 24: Manufacture Crisis
  'twentyfifth_manufacture_crisis': (state) => ({
    narrative: `You need a distraction so massive, so existentially terrifying, that the Cabinet will forget about your trembling hands. With a single encoded command, you order a U.S. Navy destroyer in the Strait of Hormuz to deliberately provoke an Iranian Revolutionary Guard patrol vessel. Within an hour, warning shots are fired. Within two hours, a drone is swatted out of the sky. By 7:00 PM, the Pentagon is screaming that Tehran is mobilizing anti-ship missile batteries. 

The Vice President's secret mutiny meeting in the Roosevelt Room is instantly aborted. You summon the National Security Council to the Situation Room. When you walk in—pale, sweating, but standing upright—the room falls into a deathly, terrified silence. You do not look sick; you look like a Commander in Chief preparing for World War III. 

You force the treacherous Cabinet members to sit there and sign off on aggressive, highly escalatory military contingencies. The 25th Amendment plot vanishes like mist in a furnace. You cannot depose a wartime president while missiles are locking on targets. Netanyahu is frantically calling the secure line, demanding to know if this is the preemptive strike Israel has been begging for. 

But you have unleashed a beast you might not be able to control. The global markets are crashing in real-time. Oil prices spike twenty percent in a single hour. The military brass is deeply uncomfortable, sensing that they are being used as pawns in a domestic survival game. You have successfully staved off a political coup by bringing the world to the precipice of a devastating regional conflict. The question now is how to de-escalate before someone actually pushes a button that cannot be un-pushed.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'The mutiny is dead. The VP canceled the meeting. But the Pentagon thinks we are going to war.' },
      { character: 'Netanyahu', line: 'My friend, if you are finally striking Tehran, we are ready to move on their nuclear sites tonight.' },
      { character: 'Vice President', line: 'Mr. President... what are your orders? We stand ready to support the Commander in Chief.' },
      { character: 'NYT Reporter', line: 'Mr. President, can you confirm reports of live fire in the Strait of Hormuz?' }
    ],
    ticker: [
      { id: 't_25_8', source: 'Reuters', headline: 'BREAKING: US and Iranian forces exchange fire in Strait of Hormuz', urgency: 'breaking', requiresResponse: true },
      { id: 't_25_9', source: 'CNN', headline: 'Global markets panic as fears of catastrophic Middle East war skyrocket', urgency: 'high', requiresResponse: false },
      { id: 't_25_10', source: 'Fox News', headline: 'President projects immense strength as military readies for potential conflict', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'continue_to_26', label: 'Quietly de-escalate through backchannels', risk: 'medium', hint: 'Step back from the brink now that you are secure.' },
      { id: 'continue_to_26', label: 'Order a limited, tactical strike to assert dominance', risk: 'high', hint: 'Cross the threshold and cement your power.' },
      { id: 'continue_to_26', label: 'Give Israel the green light to strike nuclear facilities', risk: 'nuclear', hint: 'Ignite the entire region.' }
    ],
    stateUpdates: {
      turn: 24,
      crisisLevel: 'critical',
      currentSceneTitle: 'The Guns of August',
      currentBriefing: 'You started a war to save your presidency. Now you must manage it.'
    }
  }),

  // TURN 24: Public Exam
  'twentyfifth_public_exam': (state) => ({
    narrative: `You refuse to hide. Against the frantic, tearful objections of the White House physician, you order the Chief of Staff to assemble the press corps in the Brady Briefing Room. You are going to put the rumors to the sword, live on national television. 

You walk down the hallway, every step a monumental act of willpower. Your vision blurs at the edges, your heart hammering against your ribs like a trapped bird. You grip the edges of the podium with white-knuckled intensity to hide the slight, terrifying tremor in your left hand. For forty-five agonizing minutes, you subject yourself to a brutal, hostile interrogation from the press. 

You weave through complex policy details, you mock the NYT reporter with your trademark biting sarcasm, and you command the room through sheer, unadulterated adrenaline. In the Roosevelt Room, the Vice President and the conspirators watch the monitors in stunned silence. They cannot invoke the 25th Amendment against a man who is actively, forcefully dismantling the press corps on live television. The coup dies on the vine. 

But the physical toll is catastrophic. When you finally step off the podium and out of sight of the cameras, your knees buckle. The Secret Service has to literally carry you to the private elevator. The public believes you are fit, the Cabinet is temporarily cowed into submission, but your body is failing. You have bought yourself time, but the underlying medical reality remains a ticking time bomb buried deep within your own chest.`,
    speakerLines: [
      { character: 'Senior Strategist', line: 'That was the greatest high-wire act in political history. You absolutely destroyed them.' },
      { character: 'Vice President', line: 'Mr. President... that was a very impressive briefing. I am glad you are feeling well.' },
      { character: 'Chief of Staff', line: 'We got away with it. But the doctor says your blood pressure is in the stroke zone. You cannot do that again.' },
      { character: 'NYT Reporter', line: 'Mr. President, despite your reassurances, medical experts analyzing your speech noted a slight facial asymmetry...' }
    ],
    ticker: [
      { id: 't_25_11', source: 'AP', headline: 'President gives marathon press conference, forcefully denying health rumors', urgency: 'high', requiresResponse: false },
      { id: 't_25_12', source: 'CNN', headline: 'Defiant President clashes with press corps in surprise briefing', urgency: 'medium', requiresResponse: false },
      { id: 't_25_13', source: 'Fox News', headline: 'A masterclass in leadership: President puts medical conspiracies to rest', urgency: 'low', requiresResponse: false }
    ],
    choices: [
      { id: 'continue_to_26', label: 'Rely on heavy stimulants to maintain the public illusion', risk: 'medium', hint: 'A dangerous chemical crutch to get through the days.' },
      { id: 'continue_to_26', label: 'Secretly begin aggressive, experimental medical treatments', risk: 'high', hint: 'Keep the illness hidden at all costs.' },
      { id: 'continue_to_26', label: 'Eliminate the VP and restructure the government while you still can', risk: 'nuclear', hint: 'Use your temporary strength to destroy your enemies.' }
    ],
    stateUpdates: {
      turn: 24,
      crisisLevel: 'elevated',
      currentSceneTitle: 'The Illusion of Strength',
      currentBriefing: 'You fooled the world, but your body is running on borrowed time.'
    }
  })
};
