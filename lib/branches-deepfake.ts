import { GameState, Choice, NewsItem } from '@/types/game';
import { NarrativeResponse } from './narrative-engine';

export const deepfakeBranches: Record<string, (state: GameState) => NarrativeResponse> = {
  // TURN 26 (Start)
  'deepfake_start': (state) => ({
    narrative: `The video drops at 3:14 AM on a decentralized server before violently metastasizing across every major social platform by dawn. It is seventy seconds of pristine, horrifyingly flawless footage: you, sitting behind the Resolute Desk, calmly ordering the extrajudicial assassination of a prominent investigative journalist. The lighting is perfect, the voice cadence is chillingly accurate down to your signature micro-hesitations, and the background details are mathematically unassailable. It is the Mona Lisa of deep fakes.

Within minutes, global markets hemorrhage. Allied prime ministers are urgently demanding secured calls, while domestic opposition leaders draft articles of impeachment on live television. You immediately summon the Director of the NSA, expecting a rapid, definitive technical debunking. Instead, he sits rigidly in the Oval Office and delivers a devastating blow: the agency's forensic algorithms cannot decisively prove it is synthetic. The noise profiles, the biometric markers, the shadow tracing—it all registers as authentic. They refuse to issue a public statement clearing you, terrified of staking their institutional credibility on a lie if the video turns out to be real.

The Chief of Staff is frantic, watching the West Wing physically fracture as junior aides quietly pack their boxes, terrified of becoming accessories to murder. The Senior Strategist views it through the cold lens of pure power dynamics, noting that your base actually seems energized by the brutal decisiveness of the alleged order. Meanwhile, the journalist in question has gone completely dark, fueling hysterical conspiracies that the hit has already been carried out. You are completely boxed in by a phantom reality. The truth no longer matters; only the perception of power remains. How do you reassert control over a narrative that has already outpaced the speed of light?`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'We have completely lost the narrative, sir. The press room is a war zone. We need a definitive denial and we need it an hour ago.' },
      { character: 'NSA Director', line: 'Mr. President, the artifacting is nonexistent. Our forensic models give it a 99.8% probability of authenticity. I cannot, in good conscience, tell the press it is fake.' },
      { character: 'Senior Strategist', line: 'Don\'t run from it. The base loves strength. If the world thinks you\'re ruthless enough to eliminate a threat, let them tremble.' },
      { character: 'Attorney General', line: 'If you do not categorically deny this on national television, the special counsel appointment is automatic. I will have no choice.' },
      { character: 'NYT Reporter', line: 'Mr. President, has the journalist been located, and can you confirm the timeline of the alleged conversation?' }
    ],
    ticker: [
      { id: 't_df1', source: 'CNN', headline: 'BREAKING: Unverified video appears to show President ordering assassination', urgency: 'breaking', requiresResponse: true },
      { id: 't_df2', source: 'AP', headline: 'NSA declines to immediately comment on authenticity of explosive Oval Office video', urgency: 'high', requiresResponse: false },
      { id: 't_df3', source: 'Fox News', headline: 'White House in chaos as alleged hit-order video breaks the internet', urgency: 'high', requiresResponse: false },
      { id: 't_df4', source: 'Reuters', headline: 'Journalist named in controversial video reported missing by family', urgency: 'high', requiresResponse: false },
      { id: 't_df5', source: 'Truth Social', headline: 'FINALLY A LEADER WHO TAKES OUT THE TRASH! NO APOLOGIES!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'deepfake_deny', label: 'Order the DOJ to seize the servers hosting the video immediately', risk: 'nuclear', hint: 'An unprecedented assault on the first amendment that makes you look guilty.' },
      { id: 'deepfake_lean_in', label: 'Embrace the ambiguity: "Enemies of the state should be afraid."', risk: 'high', hint: 'Play into the strongman narrative. Terrify your opponents.' },
      { id: 'deepfake_tech', label: 'Fire the NSA Director and appoint a loyalist to issue a debunking report', risk: 'medium', hint: 'Force the bureaucracy to validate your truth.' },
    ],
    stateUpdates: {
      turn: 26,
      date: 'April 12, 2027',
      crisisLevel: 'critical',
      currentSceneTitle: 'The Synthesized Reality',
      currentBriefing: 'A flawless deep fake threatens to destroy your presidency. Reality itself is up for debate.',
    }
  }),

  // TURN 27: deepfake_deny
  'deepfake_deny': (state) => ({
    narrative: `You bypass the paralyzed communications office and deploy the nuclear option. Acting on direct, furious executive orders, the FBI raids the domestic data centers of the decentralized platforms hosting the video, physically ripping servers from their racks. The optics are catastrophic. Images of federal agents seizing computer equipment flood the remaining open internet, instantly supercharging the very conspiracy you sought to crush. To the public, you don't look like a victim of a high-tech smear; you look like a desperate autocrat attempting to bury the evidence of a murder.

The internet routing ecosystem reacts with chaotic hostility. Shadow groups immediately mirror the video on thousands of offshore, unreachable nodes. The Streisand Effect takes hold with apocalyptic velocity. The Attorney General is openly defying you, refusing to sign the subpoenas retroactively justifying the server seizures. The ACLU files an emergency injunction at the Supreme Court. The missing journalist's family appears on prime-time television, tearfully begging for information, cementing your guilt in the court of public opinion.

In the Oval Office, the silence is deafening. The raw use of state power has backfired, creating a constitutional crisis of your own making. You have weaponized the federal government against the internet itself, and the internet is winning. The walls are closing in, and your inner circle is whispering about the 25th Amendment again. You need a miraculous exit strategy before the special counsel finishes writing the indictment.`,
    speakerLines: [
      { character: 'Attorney General', line: 'I cannot defend this in court. You have bypassed all legal frameworks. You just validated every single suspicion they had.' },
      { character: 'Chief of Staff', line: 'The servers are seized, but the video is everywhere. We didn\'t stop the fire, we just poured gasoline on the server farms.' },
      { character: 'Vice President', line: 'I am taking a scheduled diplomatic trip to Switzerland. I strongly advise you to find a legal justification for this before I return.' },
      { character: 'NYT Reporter', line: 'Mr. President, did you order the FBI raids to destroy the original metadata of the video?' }
    ],
    ticker: [
      { id: 't_df6', source: 'CNN', headline: 'FBI SEIZES SERVERS IN UNPRECEDENTED CRACKDOWN ON VIRAL VIDEO', urgency: 'breaking', requiresResponse: true },
      { id: 't_df7', source: 'AP', headline: 'Internet rights groups file emergency SCOTUS injunction against White House', urgency: 'high', requiresResponse: false },
      { id: 't_df8', source: 'NYT', headline: 'Server raids fuel rampant speculation of White House cover-up', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'continue_to_29', label: 'Claim the servers contained foreign malware and invoke national security', risk: 'high', hint: 'Pivot the narrative to a cyber-security threat.' },
      { id: 'continue_to_29', label: 'Offer a blanket pardon to the hackers if they reveal the video\'s creator', risk: 'medium', hint: 'Bribe the underworld for the truth.' },
      { id: 'continue_to_29', label: 'Rescind the DOJ order and apologize to the nation', risk: 'nuclear', hint: 'A humiliating retreat that exposes your weakness.' }
    ],
    stateUpdates: {
      turn: 27,
      date: 'April 14, 2027',
      crisisLevel: 'constitutional',
      currentSceneTitle: 'The Streisand Effect',
      currentBriefing: 'Your heavy-handed tactics have triggered a massive backlash. The cover-up is worse than the crime.',
      legalExposure: Math.min(100, state.legalExposure + 15),
      approvalRating: Math.max(0, state.approvalRating - 8)
    }
  }),

  // TURN 27: deepfake_lean_in
  'deepfake_lean_in': (state) => ({
    narrative: `You walk into the Brady Press Briefing Room, stare directly into the battery of cameras, and refuse to issue a denial. Instead, you offer a chilling, calculated smirk and declare, "Whether the video is synthetic or not, let it serve as a reminder: enemies of the state should be afraid." The room erupts into pandemonium. You turn and walk out, leaving the press corps to digest the most terrifying presidential statement in modern history.

The gamble is breathtaking. You have effectively weaponized the deep fake, turning an existential threat into a potent projection of absolute, unfiltered power. Foreign adversaries who were probing your weaknesses suddenly recoil, genuinely uncertain if they are dealing with a madman willing to order extrajudicial killings. On the domestic front, the opposition is paralyzed by terror and outrage, while your most fervent supporters treat the ambiguity as divine confirmation of your ruthless strength.

However, the institutional blowback is severe. The intelligence community is horrified by your willingness to validate political violence, and Congress immediately begins drafting censure resolutions. You are riding a tiger, utilizing the raw fear generated by the video to force compliance across the political spectrum. But fear is a volatile currency. If the journalist turns up dead, you will be instantly impeached for murder; if they turn up alive and unharmed, the illusion of your dark power will evaporate, leaving you looking like a manipulative fraud.`,
    speakerLines: [
      { character: 'Senior Strategist', line: 'Brilliant. Absolutely brilliant. You didn\'t deny it, you owned it. The entire opposition is terrified to even speak your name right now.' },
      { character: 'Vice President', line: 'You just endorsed extrajudicial assassination on live television. The geopolitical fallout is going to be unmanageable.' },
      { character: 'Senate Majority Leader', line: 'I can\'t hold the caucus together on this. They think you\'ve completely lost your mind. We are drafting a censure.' },
      { character: 'Netanyahu', line: 'A very bold statement, my friend. It is good for our enemies to believe we are capable of anything.' }
    ],
    ticker: [
      { id: 't_df9', source: 'Fox News', headline: 'President projects unapologetic strength in face of viral video controversy', urgency: 'medium', requiresResponse: false },
      { id: 't_df10', source: 'CNN', headline: 'CHILLING: President refuses to deny assassination order, threatens "enemies"', urgency: 'breaking', requiresResponse: true },
      { id: 't_df11', source: 'AP', headline: 'Global leaders express profound alarm over White House rhetoric', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'continue_to_29', label: 'Use the climate of fear to ram through a stalled, aggressive surveillance bill', risk: 'high', hint: 'Capitalize on the terror before it fades.' },
      { id: 'continue_to_29', label: 'Quietly deploy the FBI to ensure the journalist is found safe and alive', risk: 'medium', hint: 'Protect yourself from actual murder charges.' },
      { id: 'continue_to_29', label: 'Double down by publicly naming other "enemies of the state"', risk: 'nuclear', hint: 'Push the intimidation tactic to its breaking point.' }
    ],
    stateUpdates: {
      turn: 27,
      date: 'April 14, 2027',
      crisisLevel: 'critical',
      currentSceneTitle: 'Embracing the Monster',
      currentBriefing: 'You have weaponized the uncertainty, projecting ruthless power at the cost of your soul.',
      approvalRating: state.approvalRating,
    }
  }),

  // TURN 27: deepfake_tech
  'deepfake_tech': (state) => ({
    narrative: `Patience is for the weak; you require immediate bureaucratic compliance. When the NSA Director refuses to play ball, you ruthlessly terminate him via a 4:00 AM social media post. By dawn, you have elevated a deeply loyal, fiercely partisan deputy to acting director. Her first official act is to release a highly technical, completely unverified white paper definitively classifying the assassination video as a "sophisticated synthetic fabrication by state-sponsored actors."

The brute-force bureaucratic maneuver technically provides the necessary political cover. Allied news networks immediately run with the NSA\'s "official" debunking, muddying the waters just enough to stall the congressional investigations. But the long-term cost to the intelligence community's credibility is catastrophic. The career analysts at Fort Meade are leaking in open revolt, disgusted by the blatant politicization of their forensic data. 

The mainstream press seizes on the obvious purge, running side-by-side comparisons of the new acting director\'s political donations and her sudden promotion. You have successfully replaced a terrifying technological mystery with a mundane, highly toxic political scandal. The fire is contained, but the smoke is suffocating. As you sit in the Oval Office reading the fabricated white paper, you realize you have forced the truth into submission, but the machine that produced the deep fake is still out there, entirely unchecked, and capable of striking again at any moment.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'The new NSA report is out. It\'s full of holes, but it gives our surrogates enough talking points to survive the Sunday shows.' },
      { character: 'Attorney General', line: 'Firing an intelligence chief to manufacture evidence is textbook obstruction of justice. You are walking on a razor\'s edge.' },
      { character: 'NSA Acting Director', line: 'Mr. President, the agency serves at your pleasure. The report confirms the synthetic nature of the asset, as requested.' },
      { character: 'NYT Reporter', line: 'Mr. President, did you explicitly fire the previous director because he refused to lie about the video\'s authenticity?' }
    ],
    ticker: [
      { id: 't_df12', source: 'Fox News', headline: 'NSA conclusively debunks viral video as sophisticated foreign deep fake', urgency: 'high', requiresResponse: false },
      { id: 't_df13', source: 'Washington Post', headline: 'President fires NSA chief in midnight purge over video controversy', urgency: 'breaking', requiresResponse: true },
      { id: 't_df14', source: 'Reuters', headline: 'Intelligence officials express dismay over politicization of forensic analysis', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'continue_to_29', label: 'Use the NSA report to sanction a rival nation for the "cyber attack"', risk: 'high', hint: 'Turn the defensive lie into an offensive weapon.' },
      { id: 'continue_to_29', label: 'Initiate a sweeping purge of disloyal analysts leaking to the press', risk: 'nuclear', hint: 'Clean house at the intelligence agencies.' },
      { id: 'continue_to_29', label: 'Let the news cycle move on and quietly sideline the acting director', risk: 'low', hint: 'Take the win and avoid further scrutiny.' }
    ],
    stateUpdates: {
      turn: 27,
      date: 'April 14, 2027',
      crisisLevel: 'elevated',
      currentSceneTitle: 'Manufactured Truth',
      currentBriefing: 'You forced the intelligence community to validate your reality, but the blowback is building.',
      legalExposure: Math.min(100, state.legalExposure + 10),
    }
  })
};
