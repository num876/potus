import { GameState } from '@/types/game';
import { NarrativeResponse } from './narrative-engine';

// ═══════════════════════════════════════════════════════════════════════════
// SEAL PATH — TURN 2 & TURN 3 BRANCHES
// Epstein Scenario: The president has chosen to keep the files sealed.
// Now the consequences unfold.
// ═══════════════════════════════════════════════════════════════════════════

export const sealBranches: Record<string, (state: GameState) => NarrativeResponse> = {

  c2_a_1: (state: GameState): NarrativeResponse => ({
    narrative: `The polygraph results land on your desk at precisely 6:14 AM, sealed in a heavy manila envelope marked EYES ONLY with red, diagonal security tape. You read them standing up, the bitter edge of black coffee untouched on your blotter. The Vice President passed — clean, no deception indicated on any of the fourteen baseline questions. But the relief lasts exactly four seconds, because three pages later, buried past the legislative liaisons and the policy directors, you find the name that failed: Marcus Hale, Deputy Legislative Director, a thirty-one-year-old wunderkind who has been in your orbit since the Iowa caucuses. Hale didn't just fail — he crashed spectacularly. The machine practically vibrated off the table. Deception indicated on questions about unauthorized media contact, possession of classified material, and intent to disclose. The physiological responses were undeniable.
    
But the problem is what happens next. The crisis always metastasizes. Your Chief of Staff pulls you into the private dining room, her face pale, and closes both doors, snapping the deadbolt. Hale isn't the leaker, she tells you, her voice dropping to a near-whisper. He failed because he's been secretly feeding advance legislative maneuvering to a lobbying firm heavily connected to a foreign intelligence service — not the press. The actual leak to the Times, the one that precipitated this entire apocalyptic exercise, came from someone who passed the polygraph. Someone trained to beat it, someone without a pulse when they lie. 

The mole hunt has uncovered something fundamentally worse than a leak: it has uncovered a penetration. And now you have to decide what to do with Hale — who is, technically, a massive counterintelligence vulnerability and arguably committing espionage — while the real leaker watches you scramble from somewhere inside the building. Every glance in the hallway is now suspect. The Sit Room has been swept for bugs twice since dawn, the tech guys finding nothing but old dust. Your national security advisor is demanding an emergency briefing. The clock is running, and the West Wing feels less like the seat of power and more like a submarine taking on water.`,

    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `Hale’s a catastrophic problem, but he’s not YOUR catastrophic problem right now. The real leaker passed the poly, which means they’re either very good, sociopathic, or trained by a hostile state. Either way, we’re dealing with a professional. I want to bring in FBI counterintel before this gets any uglier and we're all reading about it in a grand jury indictment.`
      },
      {
        character: 'Attorney General',
        line: `If Hale is connected to a foreign service, Mr. President, this is no longer a leak investigation — it’s a federal espionage case. I can open a Title III wiretap within the hour, but the moment I do, this leaves your control entirely. The Bureau will run it, not you, and they will follow the money right into this building.`
      },
      {
        character: 'Vice President',
        line: `I passed your test, and I’ll stand by you publicly because that's the job. But I need you to hear me clearly: the polygraph circus leaked before the results even did. Half the West Wing thinks you’ve lost your mind and your trust in your own people. That damage is already done, and it's calcifying as we speak.`
      },
      {
        character: 'National Security Advisor',
        line: `We need to sever Hale's accesses immediately. Lock him out of the SIPRNet, pull his hard pass, but do it quietly. If we spook him before the Bureau gets a handle on his handlers, we lose the thread.`
      }
    ],

    ticker: [
      { source: 'AP', headline: 'White House confirms internal review following classified document concerns, denies panic' },
      { source: 'CNN', headline: 'Sources: Multiple White House staffers subjected to grueling overnight polygraph examinations' },
      { source: 'Fox News', headline: 'LOYALTY PURGE? Biden-era holdovers targeted in massive West Wing shakeup and witch hunt' },
      { source: 'NYT', headline: 'Inside the polygraph sweep that has paralyzed the West Wing and shattered staff morale' },
      { source: 'Reuters', headline: 'VP spokesperson: Vice President "fully cooperated" with internal review, calls process routine' },
      { source: 'Truth Social', headline: 'The DEEP STATE is turning on itself! Polygraphs won’t save them from the TRUTH! Sad!' }
    ],

    choices: [
      {
        id: 's_gen_ci',
        label: 'Refer Hale to FBI Counterintelligence',
        description: 'Let the Bureau handle the espionage angle. It takes Hale off your plate but opens a formal investigation you cannot control.',
        risk: 'medium',
        requires: {}
      },
      {
        id: 's_gen_confront',
        label: 'Confront Hale Privately First',
        description: `Pull Hale into the Oval before anyone else gets to him. Find out what he knows, who he’s been talking to, and whether he can identify the real leaker. Then decide.`,
        risk: 'high',
        requires: {}
      },
      {
        id: 's_crisis',
        label: 'Bury the Polygraph Results Entirely',
        description: `Classify the results, reassign Hale to a nothing post, and pretend the sweep found nothing. If Hale is a foreign asset and you cover it up, you’re obstructing a counterintelligence investigation.`,
        risk: 'nuclear',
        requires: {}
      }
    ],

    stateUpdates: {
      turn: 4,
      date: 'February 19, 2026',
      approvalRating: state.approvalRating - 3,
      legalExposure: state.legalExposure + 10,
      crisisLevel: 'elevated' as const,
      currentSceneTitle: 'The Wrong Mole',
      currentBriefing: 'The polygraph sweep caught a foreign intelligence contact but missed the real leaker. The VP passed but trust in the West Wing has been shattered.'
    }
  }),

  c2_a_2: (state: GameState): NarrativeResponse => ({
    narrative: `The phone records arrive in a dizzying Excel spreadsheet that your Chief of Staff prints on physical paper — no digital copies, no cloud sharing, no server footprint. She drops the stack onto the Resolute Desk and highlights three distinct calls in neon yellow: a communications staffer named Dana Whitfield called a burner number subsequently registered to a New York Times investigative reporter on January 31, February 2, and February 4. Each call lasted between seven and fourteen minutes, carefully avoiding standard working hours. The dates align loosely with the timeline of the leak, but "loosely" is the operative word in a town that runs on precise deniability.

Whitfield is a GS-14 detailee from the State Department. She has no direct access to the Epstein files. She does, however, sit precisely twelve feet from the office of someone who does, and her keycard logs show she was in the building until midnight on three consecutive days. When confronted — gently at first, by the White House counsel in a windowless basement room — Whitfield breaks down completely. She admits to calling the reporter but insists the conversations were entirely personal. She says they dated briefly in graduate school and rekindled an illicit affair. She swears she never discussed classified material, never saw a file, never breathed a word about Epstein. Then her tears dry, her spine stiffens, and she unequivocally demands a lawyer.

Your counsel pulls you aside, the fluorescent lights making him look jaundiced. The calls are circumstantial at best, he says, his voice a low hum. There’s no audio recording, no corroborating email, no encrypted text message confirming any leak of classified data. If you fire Whitfield, she’ll immediately go public, and the story mutates from a leak into a malicious witch hunt that destroys a low-level staffer's life. If you keep her, the real leaker — assuming it’s not Whitfield — stays securely in place, watching you flail. And every day the leaker remains untouched, the Epstein files are one rogue phone call from the front page.

The Times hasn’t published a single new syllable in seventy-two hours. Either they’re frantically corroborating more stolen material, or the source has gone utterly dark. You don’t know which possibility is worse, but the silence is deafening.`,

    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `Three phone calls don’t make a federal case. They make a devastating headline. If we move on Whitfield with this flimsy pretext, we look wildly paranoid and we still don’t have the actual source. I say we put her on administrative leave, quietly, and monitor every move she makes.`
      },
      {
        character: 'Attorney General',
        line: `You cannot compel testimony from Ms. Whitfield without a grand jury, and you absolutely cannot convene a grand jury without evidence beyond three late-night phone calls. What you can do is refer this to the FBI, but I want to be brutally clear: once the Bureau opens a leak investigation, they will investigate everyone. Including the people sitting in this room.`
      },
      {
        character: 'White House Counsel',
        line: `She asked for counsel. If we push her one inch further without a DOJ mandate, we're wandering into witness intimidation territory. We need to tread very, very carefully.`
      },
      {
        character: 'Senior Strategist',
        line: `Let's leak the affair. Anonymously. Muddy the waters. The Times won't be able to use her as a credible source if the public thinks she's just a spurned lover trying to get back at the establishment.`
      }
    ],

    ticker: [
      { source: 'Reuters', headline: 'White House internal review enters second week with no public findings, raising transparency questions' },
      { source: 'NYT', headline: 'Opinion: The silence from the Oval Office speaks volumes about the culture of secrecy' },
      { source: 'Fox News', headline: 'Sources say WH probe has identified "person of interest" in massive leak case' },
      { source: 'CNN', headline: 'Pressure mounts on administration to address classified document handling amid ongoing silence' },
      { source: 'Truth Social', headline: 'The LEAKERS and TRAITORS are everywhere. The administration is in freefall. We will find them ALL!' },
      { source: 'Politico', headline: 'West Wing staff reportedly terrified as leak hunt intensifies; phones collected in meetings' }
    ],

    choices: [
      {
        id: 's_compromise',
        label: 'Place Whitfield on Leave, Accept Uncertainty',
        description: `Remove the suspected leaker from access but don’t escalate. Accept that you may never find the real source. Focus on containing what’s already out.`,
        risk: 'low',
        requires: {}
      },
      {
        id: 's_gen_fbi_leak',
        label: 'Open a Formal FBI Leak Investigation',
        description: `Refer the matter to the Bureau. A full investigation will either find the leaker or find nothing — but it will also comb through the communications of every senior official.`,
        risk: 'high',
        requires: {}
      },
      {
        id: 's_crisis',
        label: 'Subpoena the Times Reporter’s Records',
        description: `Use the DOJ to subpoena the reporter’s phone and email records. It will identify the source but ignite a First Amendment firestorm that will dwarf the original leak.`,
        risk: 'nuclear',
        requires: {}
      }
    ],

    stateUpdates: {
      turn: 4,
      date: 'February 19, 2026',
      approvalRating: state.approvalRating - 2,
      legalExposure: state.legalExposure + 5,
      crisisLevel: 'elevated' as const,
      currentSceneTitle: 'Circumstantial',
      currentBriefing: 'Phone records point to a communications staffer but the evidence is thin. The real leaker may still have access. The Times has gone quiet — for now.'
    }
  }),

  c2_a_3: (state: GameState): NarrativeResponse => ({
    narrative: `The trap works with terrifying, surgical precision. You distributed four distinct versions of a fabricated supplemental memo — each peppered with a slightly different, meticulously crafted detail about a nonexistent safe deposit box in Zurich. Version A went to the Chief of Staff’s office, a test of your closest circle. Version B to the VP’s national security team. Version C to the Attorney General’s inner sanctum at Justice. Version D to the Senate Intelligence Committee’s majority staff director. The bait was laid. 

Forty-one grueling hours later, the Washington Post publishes a massive exclusive about a safe deposit box in Zurich containing "additional explosive Epstein materials not yet reviewed by federal authorities." The detail matches Version D, word for word. The leak came from the Senate side — specifically, from a senior staffer named Craig Anselm, who has worked for the Intelligence Committee for eleven spotless years and has never once been flagged for a security concern. 

The intoxicating satisfaction of victory lasts approximately ninety minutes. Then the Post’s executive editor calls your press secretary, and the bottom falls out. They’ve done their own rigorous diligence. There is no safe deposit box in Zurich. The Swiss financial authorities confirmed it off the record. The Post now knows with absolute certainty that the White House planted a fabricated, highly classified document into the intelligence pipeline specifically to catch a leaker — and they intend to publish that meta-story by tomorrow morning.

Your White House counsel is pacing holes into the Oval Office rug. Planting fabricated intelligence documents — even as a desperate counterintelligence measure — is legally defensible under narrow executive powers, but politically, it is a catastrophic self-inflicted wound. The narrative writes itself with devastating clarity: the White House is fabricating evidence about the Epstein case to cover its tracks. Every fringe conspiracy theorist on the internet will take this as gospel truth. And Craig Anselm, the actual criminal leaker, is now bizarrely positioned as a sympathetic figure — a brave whistleblower who was maliciously entrapped by a dishonest, paranoid administration.`,

    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `We caught the rat, and somehow the rat is going to look like a martyred hero. The Post will frame this as Nixonian entrapment. We need to get ahead of it — release Anselm’s name, his security violations, his financial records, everything. Make him the story, not our methods.`
      },
      {
        character: 'Senior Strategist',
        line: `No, we go bigger. We declassify the fact that the leak endangered an ongoing, highly sensitive counterintelligence operation. We don’t say what operation. We let the media fill in the terrifying blanks. Anselm wasn’t a whistleblower — he was an active threat compromising national security.`
      },
      {
        character: 'Attorney General',
        line: `I need to formally advise you that fabricating documents and introducing them into the intelligence community’s information stream, even for internal leak detection, may constitute a severe violation of 18 U.S.C. §1001. I am not saying it does definitively. I am saying a special counsel absolutely might.`
      },
      {
        character: 'Senate Majority Leader',
        line: `You entrapped my staff? You planted fake intelligence in my committee? The trust is broken, Mr. President. If the Post runs this, I cannot protect you from the oversight hearings. You're on your own.`
      }
    ],

    ticker: [
      { source: 'Washington Post', headline: 'BREAKING: White House planted fabricated intelligence document to identify leaker, sources say' },
      { source: 'AP', headline: 'Senate Intelligence Committee staffer identified as source of Epstein-related leak amid entrapment claims' },
      { source: 'Fox News', headline: 'DEEP STATE TACTICS: WH defends controversial leak trap as "standard counterintelligence practice"' },
      { source: 'CNN', headline: 'Legal experts deeply divided on legality and ethics of White House document fabrication' },
      { source: 'NYT', headline: 'The trap that caught a leaker — and ensnared a paranoid presidency' },
      { source: 'Reuters', headline: 'Congressional leaders demand immediate briefing on alleged White House intelligence tampering' }
    ],

    choices: [
      {
        id: 's_exposed',
        label: 'Come Clean — Full Transparency',
        description: `Hold a press conference. Admit the trap, explain why, name Anselm, and release the real documents alongside the fabricated one. Total honesty. The political cost will be enormous but the legal exposure stops here.`,
        risk: 'high',
        requires: {}
      },
      {
        id: 's_coverup_success',
        label: 'Classify the Trap as a Counterintelligence Operation',
        description: `Invoke national security classification to prevent disclosure of the trap’s details. Refer Anselm for criminal prosecution. The Post publishes what they have, but without confirmation, the story stays murky.`,
        risk: 'medium',
        requires: {}
      },
      {
        id: 's_crisis',
        label: 'Pressure the Post to Kill the Story',
        description: `Use back channels to convince the Post’s editor that publishing the trap story will compromise an active national security investigation. If they publish anyway, threaten to revoke press credentials and pursue an Espionage Act case against the reporter.`,
        risk: 'nuclear',
        requires: {}
      }
    ],

    stateUpdates: {
      turn: 4,
      date: 'February 20, 2026',
      approvalRating: state.approvalRating - 6,
      legalExposure: state.legalExposure + 18,
      crisisLevel: 'critical' as const,
      currentSceneTitle: 'The Trap Springs Both Ways',
      currentBriefing: 'The fake document identified the leaker — a Senate Intel Committee staffer — but the Post has discovered the fabrication. A story about White House evidence tampering drops in hours.'
    }
  }),

  c2_b_1: (state: GameState): NarrativeResponse => ({
    narrative: `The supposedly ironclad bipartisan agreement held for exactly twenty-three hours and forty-one minutes. You know the exact, agonizing timestamp because your communications director was tracking the CNN chyron like a hawk when it flashed red. BREAKING: SOURCES FAMILIAR WITH SEALED EPSTEIN FILES DESCRIBE "EXPLOSIVE" CONTENT INVOLVING CURRENT GOVERNMENT OFFICIALS. No names. No actionable specifics. Just enough high-octane gasoline to set the internet on fire and burn down a week of careful diplomacy.

Within two hours, every cable network is running chaotic split-screen coverage: pundits on the left screaming for full, unredacted disclosure, pundits on the right demanding to know exactly which deep-state officials are named. Social media rapidly fills the informational void with wild, destructive speculation. A sitting Supreme Court justice trends globally on Twitter based on nothing but a grainy, four-year-old photograph taken at a charity gala. A Fortune 500 CEO’s stock drops nine percent in brutal after-hours trading because someone on a Reddit forum misidentified a mundane flight log entry. 

The Senate Minority Leader calls you directly — bypassing staff, bypassing the switchboard. She is utterly furious, her voice shaking with rage. She insists the leak didn’t come from her caucus. She insists it came from yours, an attempt to smear her members. The Senate Majority Leader, reached twenty minutes later on a secure line, says the exact same thing in reverse. Neither is lying, which means neither has any idea what the truth is, and control has entirely evaporated.

The CNN report is maddeningly, dangerously vague — clearly sourced from someone who either saw the files briefly but didn’t have time to take detailed notes, or someone who was told about the files secondhand and is playing a game of geopolitical telephone. The partial nature of the leak is unequivocally the worst possible outcome: it provides too much smoke to ignore, but too little fire to address head-on. You are now tasked with defending a monstrous secret whose existence has been definitively confirmed, but whose devastating contents remain completely undefined in the paranoid public mind.`,

    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `The agreement was dead on arrival and we both knew it. Thirty-six senators and their staffs had access. That’s over a hundred people with varying agendas and zero loyalty. We need to stop pretending we can keep this sealed through gentleman's agreements and start building a concrete legal firewall.`
      },
      {
        character: 'Senate Majority Leader',
        line: `Mr. President, I gave you my word and I kept it. But I have fourteen members who are getting calls from terrified constituents asking if they’re named in those files. I need something I can give them, or I’m going to lose the caucus on the appropriations vote next week, and then we both go down.`
      },
      {
        character: 'Senior Strategist',
        line: `The partial leak is actually a massive opportunity. Nobody knows what’s real anymore. We flood the zone — put out so many conflicting, absurd narratives through backchannels that the CNN report simply drowns in the noise. By Friday, nobody will know what to believe.`
      },
      {
        character: 'Vice President',
        line: `If we flood the zone with misinformation, we become part of the conspiracy. The public isn't stupid. We need a controlled burn. Give them a summary. Give them a heavily redacted version to prove we aren't hiding the apocalypse.`
      }
    ],

    ticker: [
      { source: 'CNN', headline: 'BREAKING: Sources describe "explosive" content in sealed Epstein files involving current officials' },
      { source: 'Fox News', headline: 'WHO IS HIDING WHAT? Bipartisan demands grow for full, unredacted Epstein disclosure' },
      { source: 'AP', headline: 'Bipartisan agreement to keep Epstein files sealed appears to collapse spectacularly within 24 hours' },
      { source: 'Reuters', headline: 'Wall Street rattled as Epstein speculation hits corporate boardrooms and tanking stocks' },
      { source: 'Truth Social', headline: 'The DEEP STATE is protecting its own sick elites. RELEASE EVERYTHING NOW! THE STORM IS HERE!' },
      { source: 'Politico', headline: 'Senate paralyzed as lawmakers accuse each other of leaking Epstein details' }
    ],

    choices: [
      {
        id: 's_compromise',
        label: 'Release a Detailed Summary With Redacted Names',
        description: 'Give the public enough to understand the scope without identifying individuals not charged with crimes. It won’t satisfy everyone but it takes air out of the speculation.',
        risk: 'medium',
        requires: {}
      },
      {
        id: 's_coverup_success',
        label: 'Invoke Executive Privilege and Lock It Down',
        description: 'Issue an executive order classifying the files under national security grounds. Dare Congress to challenge it in court. The legal battle could take years — years you’ll use to run out the clock.',
        risk: 'high',
        requires: {}
      },
      {
        id: 's_exposed',
        label: 'Blame the Senate and Release Everything',
        description: 'Go on national television, blame Congress for breaking the agreement, and release the unredacted files as an act of radical transparency. The political fallout will be biblical — allies and enemies alike will be exposed.',
        risk: 'nuclear',
        requires: {}
      }
    ],

    stateUpdates: {
      turn: 4,
      date: 'February 19, 2026',
      approvalRating: state.approvalRating - 5,
      legalExposure: state.legalExposure + 8,
      crisisLevel: 'critical' as const,
      currentSceneTitle: 'Twenty-Three Hours',
      currentBriefing: 'The bipartisan seal lasted less than a day. CNN is running a partial leak — no names but enough to fuel mass speculation. The Senate is pointing fingers. The public is filling the silence with conspiracy.'
    }
  }),

  c2_b_2: (state: GameState): NarrativeResponse => ({
    narrative: `The curated summary is exactly fourteen pages long. Your team spent forty-eight grueling hours calibrating every single sentence, weighing every comma — aiming for just enough disclosure to demonstrate good faith, but enough redaction to protect ongoing investigations and the privacy of uncharged individuals. It is, by any reasonable legal measure, a highly responsible document. 

It will absolutely not be received as one.

The New York Times runs it above the fold in seventy-two-point type: "WHAT ARE YOU HIDING?" The devastating story notes that the summary references 147 individuals by title or vague description but names only eleven — all of whom are either already deceased or previously convicted and currently serving time. The living, the powerful, the currently serving — all systematically redacted under thick black bars. The editorial board calls it "a masterclass in selective transparency, the governmental equivalent of a magician’s cheap misdirection." 

Fox News takes a different, equally damaging angle: the summary confirms definitively that the files exist, that they contain highly compromising material about current government officials, and that the administration deliberately chose to withhold that truth from the American people. "If there’s nothing to hide," the primetime anchor asks, staring intensely into the camera, "why are they hiding it?" For the first time in perhaps a decade, both sides of the partisan aisle are completely united — and they are united against you.

But the summary did buy you something invaluable: time. The press is currently arguing about what’s hidden beneath the redactions, rather than publishing what’s actually in them. Your White House counsel estimates you have a fragile two-to-three-week window before the federal courts start aggressively weighing in on the massive FOIA requests that are already flooding the DOJ system. Two weeks to build an impenetrable legal fortress or find a better, perhaps darker option. 

The question is whether two weeks is remotely enough time, and whether the fortress you’re building is actually protecting the country, or merely protecting the presidency.`,

    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `We bought two weeks. Maybe three if the appellate courts are sluggish. The FOIA requests are piling up by the thousands, but none of them will survive the initial national security exemptions — at least not on the first pass. Use the time. Figure out what our endgame actually is, because "keep redacting forever" is a tactic, not a strategy.`
      },
      {
        character: 'NYT Reporter',
        line: `Mr. President, the summary references a sitting cabinet member by title on page nine. You redacted the specific name but not the position. There are only fifteen cabinet members. How long do you genuinely think it takes us to narrow it down? Can I get a comment before we publish our shortlist?`
      },
      {
        character: 'Vice President',
        line: `The summary was the right call — I still firmly believe that. But the next move has to be significantly bigger. A presidential commission, maybe. Something with real subpoena power that takes the radioactive core of this out of our hands and puts it in the hands of people the public actually trusts. If those people still exist.`
      },
      {
        character: 'Attorney General',
        line: `The lawsuits are already filed. Judicial Watch, the ACLU, everyone. We can stall them, but eventually a judge is going to want to see the unredacted originals in camera. When that happens, the seal is entirely at the mercy of the judiciary.`
      }
    ],

    ticker: [
      { source: 'NYT', headline: '"What Are You Hiding?" — Curated Epstein summary draws fierce bipartisan criticism' },
      { source: 'Fox News', headline: 'WHITE HOUSE COVERUP? 14 pages released, but the only names that matter are blacked out' },
      { source: 'AP', headline: 'FOIA requests for full, unredacted Epstein files surge past 12,000 in just 48 hours' },
      { source: 'CNN', headline: 'Legal analysts: Heavily redacted summary may not survive looming federal court challenges' },
      { source: 'Reuters', headline: 'Calls for independent, bipartisan commission grow rapidly from both parties' },
      { source: 'Politico', headline: 'Inside the war room: White House scrambles as redaction strategy backfires spectacularly' }
    ],

    choices: [
      {
        id: 's_compromise',
        label: 'Announce a Presidential Commission',
        description: `Appoint a bipartisan commission with subpoena power to review and release the files on their own timeline. It takes the decision out of your hands — and the blame.`,
        risk: 'medium',
        requires: {}
      },
      {
        id: 's_coverup_success',
        label: 'Double Down — Defend the Summary and Fight in Court',
        description: `Stand behind the redactions as legally and morally necessary. Let the FOIA cases go to court. The judiciary will take months, possibly years, to resolve them. The presidency survives on procedure.`,
        risk: 'low',
        requires: {}
      },
      {
        id: 's_exposed',
        label: 'Pre-empt the Times and Release the Unredacted Files',
        description: `The Times is about to identify the cabinet member. Get ahead of it — release everything before they can frame the narrative. The fallout will be total but at least it will be on your terms.`,
        risk: 'nuclear',
        requires: {}
      }
    ],

    stateUpdates: {
      turn: 4,
      date: 'February 20, 2026',
      approvalRating: state.approvalRating - 4,
      legalExposure: state.legalExposure + 6,
      crisisLevel: 'elevated' as const,
      currentSceneTitle: 'What Are You Hiding?',
      currentBriefing: 'The curated summary satisfied no one but bought a two-week window. The Times is close to identifying a redacted cabinet member. FOIA lawsuits are incoming. The clock is ticking.'
    }
  }),

  c2_b_3: (state: GameState): NarrativeResponse => ({
    narrative: `The doctrine of mutually assured destruction held the line for exactly forty-eight hours. The logic was cold and elegant: anyone who leaked a single page would immediately trigger a full, unredacted release from the Oval Office, which would destroy political allies and enemies alike in a localized apocalypse. Every senator understood the brutal calculus. Every senator stayed absolutely quiet. For two tense days, the seal was absolute.

Then, a twenty-six-year-old legislative aide named Priya Chandrasekaran quietly walked into the Washington offices of the Associated Press with an encrypted USB drive containing forty-three pages of the Epstein files. Not all of them — just the highly specific pages that mentioned her father, a retired federal judge named Vikram Chandrasekaran, who unfortunately appears in the flight logs seven times between 2002 and 2005. 

Priya didn’t leak for ideology, partisanship, or money. She leaked because her seventy-one-year-old father called her sobbing, told her he had attended two dinner parties on Epstein’s plane entirely ignorant of what was happening in the background, and begged her to get his name into the public record with proper context before a full release buried him alongside the actual monsters. She chose her father's legacy over your presidency's survival. 

The AP is now sitting on forty-three devastating pages. They’re lawyering the publication right now. You have maybe six hours before it hits the national wire. And every senator who agreed to MAD is now watching closely to see if you follow through on the ultimate threat. If you release everything, you honor the deterrent but destroy your own party in the process. If you don’t, the threat is exposed as a hollow bluff, and the next leaker will face absolutely no consequences. 

Your Senior Strategist calls it the "Chandrasekaran Dilemma." It is, he says, leaning over the Resolute Desk, the purest, most agonizing test of whether you are a true president or merely a politician trying to survive the week.`,

    speakerLines: [
      {
        character: 'Senior Strategist',
        line: `If you blink now, every single person with a dirty secret in those files will know they can leak with total impunity. You made a nuclear threat. You have to follow through. Release everything. Yes, it will be complete carnage. But you’ll be the one president who actually kept his word.`
      },
      {
        character: 'Vice President',
        line: `She’s twenty-six years old and she was trying to save her father from ruin. If you release everything because of that, you’re not enforcing a deterrent — you’re punishing a loyal daughter for loving her dad. The public will not forgive that cruel framing. I promise you.`
      },
      {
        character: 'Chief of Staff',
        line: `Forget the morality play. Here’s the cold math: full release destroys at least three sitting senators from our party, two from theirs, and a vital cabinet member. Partial release makes you a hypocrite. No release makes you a liar. Pick your poison.`
      },
      {
        character: 'Attorney General',
        line: `Technically, Ms. Chandrasekaran has violated the Espionage Act. I can have FBI agents at her apartment in twenty minutes. We can make a terrifying example of her without releasing the rest of the files.`
      }
    ],

    ticker: [
      { source: 'AP', headline: 'AP obtains partial Epstein files from congressional source; publication pending final legal review' },
      { source: 'CNN', headline: 'White House MAD strategy faces first major test after stunning partial leak by junior aide' },
      { source: 'Fox News', headline: 'WILL HE FOLLOW THROUGH? President’s ultimate bluff called on Epstein release threat' },
      { source: 'NYT', headline: 'The aide, the judge, and the files: inside the emotional leak that broke the Washington seal' },
      { source: 'Reuters', headline: 'Markets brace for potential full release of sealed Epstein documents as crisis deepens' },
      { source: 'Truth Social', headline: 'The DAM IS BREAKING! They can\'t hide the TRUTH much longer! STAND BY!' }
    ],

    choices: [
      {
        id: 's_exposed',
        label: 'Follow Through — Release Everything',
        description: `Honor the MAD agreement. Release every page, every name, every flight log. The political landscape will be permanently altered. Your credibility survives. Everything else is uncertain.`,
        risk: 'high',
        requires: {}
      },
      {
        id: 's_compromise',
        label: 'Negotiate a Controlled Partial Release',
        description: `Work with the AP to coordinate a partial release that includes context. Acknowledge the MAD threat has failed and pivot to a managed disclosure process. You look weak, but the bleeding stops.`,
        risk: 'medium',
        requires: {}
      },
      {
        id: 's_crisis',
        label: 'Prosecute Chandrasekaran Under the Espionage Act',
        description: `Make an example. Charge the aide with unauthorized disclosure of classified material. It sends a message that will terrify every potential leaker — and horrify everyone else. The optics of prosecuting a young woman protecting her elderly father will be devastating.`,
        risk: 'nuclear',
        requires: {}
      }
    ],

    stateUpdates: {
      turn: 4,
      date: 'February 20, 2026',
      approvalRating: state.approvalRating - 7,
      legalExposure: state.legalExposure + 12,
      crisisLevel: 'critical' as const,
      currentSceneTitle: 'The Chandrasekaran Dilemma',
      currentBriefing: `MAD held for 48 hours before a young aide leaked to protect her father’s reputation. The AP has partial files. The president must decide whether to follow through on the release threat or accept that the deterrent has failed.`
    }
  }),

  c2_c_1: (state: GameState): NarrativeResponse => ({
    narrative: `You told the Attorney General it was merely a loyalty test. You looked her in the eye and said you needed to know who in your administration would push back against an overtly unlawful order — and she passed. You delivered the line with what you deeply hoped was convincing sincerity. The AG looked back at you for eleven seconds without speaking. Eleven seconds is a terrifyingly long time when you are lying directly to a woman who prosecutes liars for a living.

She stayed. She accepted the explanation with a brief nod and a single, chilling sentence: "I’m glad it was a test, Mr. President." She did not say she believed it. The distinction was not subtle; it was a canyon. 

In the three tense weeks since, the working relationship has devolved into a highly choreographed performance. Cabinet meetings proceed with surgical, icy politeness. The AG provides legal counsel that is technically impeccable and personally glacial. She no longer stays after briefings to share candid political assessments. She no longer calls your private cell. Every single communication goes strictly through official channels, which means every communication is permanently documented.

Your Chief of Staff has learned, through a trusted source she absolutely won’t name, that the AG has begun keeping a contemporaneous journal — a detailed, exactingly dated record of her conversations with the president and senior staff. In Washington legal terms, this is called a "Comey memo" strategy: if the AG is ever called to testify before a hostile committee, she will have a real-time written record to corroborate her damning account. She is methodically building a case file. She is still your Attorney General. She is also, in a very real sense, your most dangerous potential witness.

The question is no longer whether you trust her. The question is whether you can afford to keep her — and whether you can possibly afford to let her go without triggering a massive obstruction probe.`,

    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `She’s writing everything down. Every meeting, every call, every sidebar. If you fire her now, those journals go straight to the Senate Judiciary Committee and we’re suddenly living in a John Grisham novel. If you keep her, you’re trying to govern with a hostile witness sitting ten feet from the Oval.`
      },
      {
        character: 'Attorney General',
        line: `Mr. President, I serve at your pleasure, and I will continue to provide my absolute best legal judgment on every matter before this administration. I trust that’s entirely sufficient. Was there anything else on the agenda?`
      },
      {
        character: 'Vice President',
        line: `She’s a professional. She’ll do her job. But you need to deeply understand this — if this ever goes sideways, she will not protect you. She will protect the institution of the DOJ. And right now, she fundamentally thinks you’re a threat to it.`
      },
      {
        character: 'White House Counsel',
        line: `We need to freeze her out of any further discussions regarding the files. Invoke privilege on everything else. If she doesn't hear it, she can't write it in her little diary.`
      }
    ],

    ticker: [
      { source: 'NYT', headline: 'Sources describe increasingly "chilly" relationship between President and Attorney General' },
      { source: 'AP', headline: 'Attorney General maintains regular schedule amid persistent reports of deep White House tension' },
      { source: 'Fox News', headline: 'AG LOYALTY IN QUESTION? Insiders say top law official is "keeping records" on the President' },
      { source: 'CNN', headline: 'Analysis: The quiet, high-stakes power struggle paralyzing the Justice Department' },
      { source: 'Reuters', headline: 'DOJ officials firmly say department operations continue normally despite rampant rumors' },
      { source: 'Politico', headline: 'West Wing aides reportedly instructed to have "another person in the room" when meeting with AG' }
    ],

    choices: [
      {
        id: 's_coverup_success',
        label: 'Keep the AG and Manage the Relationship',
        description: `Accept the new reality. Give the AG space, keep communications formal, and never again discuss anything near the Epstein files in her presence. The seal holds, but you govern with a sword hanging over your head.`,
        risk: 'medium',
        requires: {}
      },
      {
        id: 's_exposed',
        label: 'Replace the AG With a Loyalist',
        description: `Nominate a replacement who you trust completely. The confirmation fight will be ugly, and the departing AG’s journals will surface during the hearings. But at least you’ll have an Attorney General who isn’t building a case against you.`,
        risk: 'high',
        requires: {}
      },
      {
        id: 's_crisis',
        label: 'Have the AG’s Journals Seized as Classified Material',
        description: `Order the White House counsel to inform the AG that her journals may contain classified information discussed in privileged settings, and demand they be surrendered for review. If she refuses, you have grounds for termination. If she complies, you control the evidence.`,
        risk: 'nuclear',
        requires: {}
      }
    ],

    stateUpdates: {
      turn: 4,
      date: 'March 1, 2026',
      approvalRating: state.approvalRating - 2,
      legalExposure: state.legalExposure + 15,
      crisisLevel: 'elevated' as const,
      currentSceneTitle: 'The Comey Memo Problem',
      currentBriefing: `The AG stayed but doesn’t believe the loyalty test story. She’s keeping contemporaneous journals of all interactions. Every meeting is now a potential exhibit in a future proceeding.`
    }
  }),

  c2_c_2: (state: GameState): NarrativeResponse => ({
    narrative: `You fired the Attorney General at exactly 6:47 PM on a Saturday. The meticulously drafted resignation letter — prepared by your White House counsel and presented to the AG for a graceful signature — was flatly refused. The AG was officially terminated by executive order eleven minutes later. By 7:15 PM, the Deputy Attorney General received the exact same instruction. She refused with four stark words: "I will not comply." She was terminated at 7:22 PM.

The third-ranking official at the Department of Justice is the Associate Attorney General, a former high-priced corporate litigator named Dale Mercer who was confirmed eighteen months ago with seventy-three comfortable votes. Mercer received the fateful call at 7:31 PM. He asked for thirty minutes of silence. At 8:04 PM, he issued a memorandum — three sentences long — legally acknowledging the president’s broad authority to direct the classification and handling of highly sensitive materials. He did not explicitly order the destruction of evidence. He classified the Epstein files under a draconian new designation and ordered them transferred to a hyper-secure facility outside the normal, reviewable chain of custody.

The press found out by 9:00 PM. By midnight, the historical comparison to Nixon’s Saturday Night Massacre was blasting on every network, every front page, every trending topic globally. The House Judiciary Committee chair hastily announced that articles of impeachment would be drafted by the end of the week. The Senate Majority Leader — ostensibly your strongest ally — released a terse statement calling the firings "deeply concerning" and pointedly declining to comment further. In Washington, the word "concerning" is the distinct sound of someone calculating the distance to the nearest lifeboat.

You are isolated in the Residence. The switchboard is completely lit up. The Chief of Staff is on her fourth black coffee. Outside, someone has parked a van with a massive projector, and the words SATURDAY NIGHT MASSACRE 2.0 are being beamed in stark white light onto the side of the Treasury Building.`,

    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `We have maybe seventy-two hours before the House votes on a formal impeachment inquiry. Not articles — just the inquiry itself. But once that door opens, it never closes. We need to get Senate Republicans on the phone tonight. Every single one. Find out exactly where the floor is.`
      },
      {
        character: 'Senior Strategist',
        line: `The floor is significantly lower than you think. I’ve been working the caucus for two brutal hours. Twenty-three Republicans will publicly support you. Fourteen are undecided. The rest are either hiding or actively discussing removal. You need to go on national television tomorrow morning and give the performance of your life.`
      },
      {
        character: 'Vice President',
        line: `Mr. President, I want to be brutally direct with you because I think you need to hear it. I have been contacted by three key senators asking whether I would be willing to serve as president if you were removed from office. I told them I serve at your pleasure. But you should know those calls are happening right now.`
      },
      {
        character: 'White House Counsel',
        line: `Legally, you are within your Article II authority. You can fire the AG. But politically, you just set the building on fire and locked the doors. We need a brilliant legal justification by sunrise.`
      }
    ],

    ticker: [
      { source: 'AP', headline: 'BREAKING: President fires Attorney General and Deputy AG in stunning Saturday evening purge' },
      { source: 'NYT', headline: 'Saturday Night Massacre 2.0: Two top DOJ officials fired in 35 minutes over Epstein files' },
      { source: 'CNN', headline: 'House Judiciary chair announces impeachment articles to be drafted this week' },
      { source: 'Fox News', headline: 'CRISIS IN WASHINGTON: President fiercely defends firings as "necessary for national security"' },
      { source: 'Reuters', headline: 'Global markets brace for chaotic Monday open as U.S. constitutional crisis deepens rapidly' },
      { source: 'Politico', headline: 'Inside the 35 minutes that shattered the Justice Department and imperiled a presidency' }
    ],

    choices: [
      {
        id: 's_crisis',
        label: 'Fight the Impeachment Head-On',
        description: `Go on national television. Frame the firings as necessary to protect classified national security information from politically motivated leaks. Challenge the House to impeach you. Dare the Senate to convict. Bet everything on the belief that twenty-three loyal Republicans is enough.`,
        risk: 'high',
        requires: {}
      },
      {
        id: 's_compromise',
        label: 'Negotiate a Deal — Reinstate the AG in Exchange for a Joint Review',
        description: `Call the fired AG. Offer reinstatement and a joint White House-DOJ review process for the Epstein files. It’s a humiliating reversal, but it may be enough to stop the impeachment train. The AG may refuse.`,
        risk: 'medium',
        requires: {}
      },
      {
        id: 's_gen_resign',
        label: 'Resign Before Impeachment',
        description: `Step down. Announce your resignation in a prime-time address. Frame it as a sacrifice for national unity. The VP takes over. The Epstein files remain classified under the new designation. You walk away — but you walk away free.`,
        risk: 'nuclear',
        requires: {}
      }
    ],

    stateUpdates: {
      turn: 4,
      date: 'February 22, 2026',
      approvalRating: Math.max(state.approvalRating - 18, 19),
      legalExposure: Math.min(state.legalExposure + 35, 95),
      crisisLevel: 'constitutional' as const,
      currentSceneTitle: 'Saturday Night Massacre 2.0',
      currentBriefing: 'The AG and Deputy AG have been fired. The third in line complied. The House is drafting impeachment articles. Senate Republicans are wavering. The VP has been approached about succession.'
    }
  }),

  c2_c_3: (state: GameState): NarrativeResponse => ({
    narrative: `The backchannel call went to the Director of National Intelligence, who quietly routed it to the CIA’s Deputy Director for Operations, who officially assigned it to a seasoned case officer named Elaine Vasquez. Vasquez is a highly decorated twenty-year veteran with three brutal tours in the Middle East and a sterling reputation for executing complex directives without asking unnecessary questions. She was told simply to retrieve all physical copies of a highly classified document set from a secure DOJ storage facility in Northern Virginia and deliver them to a newly designated black site. No paper trail. No interagency coordination. No DOJ involvement whatsoever.

Vasquez completed the retrieval flawlessly in exactly four hours. The documents — three massive binders and two heavily encrypted hard drives — were seamlessly transported in a diplomatic pouch to an undisclosed location. The operation was surgically clean. The documents are, for the moment, entirely outside the normal chain of custody and effectively beyond the reach of any congressional subpoena that references their previous, known location.

The apocalyptic problem arrived exactly thirty-six hours later, in the devastating form of a formal referral to the Intelligence Community Inspector General. Vasquez completed the mission, as ordered. Then she meticulously filed a report. Not because she disobeyed — she followed every granular instruction precisely — but because the ironclad regulations require that any retrieval of classified materials outside standard protocol be documented with the IG’s office. Vasquez is a consummate professional, and professionals follow procedure. She moved the documents and then she reported the movement, because that is what the manual dictates.

The IG has officially opened a preliminary inquiry. It is not yet a formal, full-scale investigation. The distinction matters deeply because a preliminary inquiry can theoretically be conducted quietly, but if the IG finds reason to escalate, it automatically triggers a formal referral to Congress. The intelligence committees would be notified within forty-eight hours. And the documents you just moved in secret would be the very first thing they violently demand to see.`,

    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `So let me get this straight. We used the CIA to move highly classified domestic documents to avoid DOJ oversight, and the CIA officer immediately reported it to the Inspector General, who is now actively investigating. I want to make absolutely sure I understand the full scope of how catastrophically this has gone. Is there anything else I should know before I brief the counsel?`
      },
      {
        character: 'Attorney General',
        line: `I have not been briefed on any intelligence operation involving the retrieval of classified materials from a DOJ-controlled facility. If such a rogue operation occurred without my explicit knowledge, it would represent a massive breach of interagency protocol and potentially a crime. I would need to understand the precise legal basis before I could defend it.`
      },
      {
        character: 'Senior Strategist',
        line: `The IG is a problem, but IGs can be managed. The president has the absolute constitutional authority to fire inspectors general. Yes, it requires congressional notification. Yes, it will look terrible. But it looks a hell of a lot better than a formal referral that puts the words "president" and "criminal obstruction" in the exact same sentence.`
      },
      {
        character: 'National Security Advisor',
        line: `If you touch the IG, the intelligence community will leak everything. They protect their own. We need to bury the inquiry legally, not politically.`
      }
    ],

    ticker: [
      { source: 'Reuters', headline: 'Intelligence Community Inspector General opens inquiry into unusual classified document handling' },
      { source: 'AP', headline: 'Sources: Highly unusual classified materials transfer raises major questions within intelligence community' },
      { source: 'CNN', headline: 'EXCLUSIVE: IG probe actively examines potential unauthorized retrieval of sensitive government files' },
      { source: 'Fox News', headline: 'Deep State IG targets White House over routine classified document management' },
      { source: 'NYT', headline: 'Inside the shadow operation to move the Epstein files entirely beyond congressional reach' },
      { source: 'Politico', headline: 'CIA operatives reportedly involved in domestic document transfer; oversight committees demand answers' }
    ],

    choices: [
      {
        id: 's_coverup_success',
        label: 'Cooperate With the IG and Provide Legal Justification',
        description: `Instruct the DNI to provide the IG with a retroactive legal memorandum justifying the transfer under presidential authority. If the legal theory holds, the inquiry dies quietly. If it doesn’t, you’ve created a paper trail of your own involvement.`,
        risk: 'medium',
        requires: {}
      },
      {
        id: 's_crisis',
        label: 'Fire the Inspector General',
        description: `Remove the IG before the preliminary inquiry becomes a formal investigation. You have the legal authority. The political cost will be enormous — it will be seen as the act of a president who has something to hide. Because you do.`,
        risk: 'nuclear',
        requires: {}
      },
      {
        id: 's_compromise',
        label: 'Return the Documents and Claim Administrative Error',
        description: `Order the documents returned to their original facility. Characterize the transfer as a miscommunication in the chain of command. The IG inquiry may close if the documents are back where they belong. But the IG will still know they were moved, and why.`,
        risk: 'high',
        requires: {}
      }
    ],

    stateUpdates: {
      turn: 4,
      date: 'March 3, 2026',
      approvalRating: state.approvalRating - 4,
      legalExposure: state.legalExposure + 25,
      crisisLevel: 'critical' as const,
      currentSceneTitle: 'The Vasquez Report',
      currentBriefing: 'CIA retrieved the documents as ordered, but the officer filed a report with the Inspector General per standard protocol. The IG has opened a preliminary inquiry. If it escalates, Congress will be notified.'
    }
  }),

  seal_coverup_success: (state: GameState): NarrativeResponse => ({
    narrative: `The seal holds.

It takes eleven exhausting months, four sweeping executive orders, two brutal Supreme Court challenges, and the quiet, deeply transactional cooperation of enough senators to successfully block every single subpoena. The FOIA cases are aggressively litigated into oblivion — delayed, appealed, remanded, delayed again, buried under mountains of procedural motions. The IG’s inquiry produces a highly classified report that is itself heavily classified. The press eventually moves on, the way the press always inevitably moves on: to the next geopolitical crisis, the next manufactured outrage, the next fire that burns brighter and closer to home.

The Epstein files remain securely locked in a hardened facility in Northern Virginia, sealed under a unique classification directive that will undoubtedly outlast your presidency and probably the next one too. The names in those files will age, retire, and die, and the files will remain. Sealed. Untouched. A dark time capsule of elite complicity that no one currently alive will likely ever open. 

You won. That is the exact word your Chief of Staff uses when she brings you the final, definitive court ruling — a razor-thin 5-4 decision boldly affirming executive privilege on national security grounds. You won. The word feels like a heavy stone in your mouth.

At night, alone in the Residence, you sometimes think intensely about the names you read. The powerful men, the young girls, the island, the planes, and the crushing silence that successfully bought compliance. You think about the undeniable fact that you had the ultimate authority to expose all of it to the light, and you actively chose not to. You tell yourself it was the right decision — that the collateral damage would have been catastrophically worse, that the country simply wasn’t ready, that the bedrock institutions would have completely broken. Some nights, you actually believe it.

The files will be there, waiting, for the next president. And the one after that. Each of them will face the exact same agonizing choice. You have given them the dark gift of precedent: it is politically possible to keep a secret this large. Whether it is morally right to do so is a question you leave deliberately unanswered, sealed securely alongside everything else.`,

    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `The court ruled 5-4. Executive privilege unequivocally holds. The files stay sealed for the entire duration of your term, and the classification will carry over indefinitely. We won, Mr. President. Whatever that actually means.`
      },
      {
        character: 'Vice President',
        line: `History will judge this defining moment, one way or another. I hope it judges us kindly, considering the alternative. But I think we both deeply know that kindness isn’t what we’ve actually earned here.`
      },
      {
        character: 'Attorney General',
        line: `The legal challenges are formally exhausted. The system worked exactly as designed to protect the executive branch. I will prepare the final documentation closing the active inquiries.`
      },
      {
        character: 'Senior Strategist',
        line: `You saved the Republic from eating itself. Don't let anyone tell you differently. Sometimes the absolute truth is just a grenade, and our job is to keep the pin in.`
      }
    ],

    ticker: [
      { source: 'AP', headline: 'Supreme Court upholds executive privilege in 5-4 ruling on sealed Epstein files' },
      { source: 'NYT', headline: 'The files that will outlast a presidency: Epstein documents remain sealed indefinitely' },
      { source: 'Fox News', headline: 'SEALED FOREVER? Critics fiercely decry court ruling as "the ultimate death of transparency"' },
      { source: 'Reuters', headline: 'White House formally declares "legal matter resolved" following Supreme Court decision' },
      { source: 'CNN', headline: 'Analysis: A president who kept a massive secret — and the hidden cost of keeping it' },
      { source: 'Politico', headline: 'Inside the 11-month legal war that successfully buried the Epstein files' }
    ],

    choices: [],

    stateUpdates: {
      turn: state.turn + 1,
      date: 'January 15, 2027',
      approvalRating: Math.max(state.approvalRating - 2, 38),
      legalExposure: Math.max(state.legalExposure - 10, 20),
      crisisLevel: 'routine' as const,
      currentSceneTitle: 'The Seal Holds',
      currentBriefing: 'The Epstein files remain sealed by Supreme Court ruling. The presidency survives. The truth does not emerge — in this term. The weight of the decision remains.'
    }
  }),

  seal_exposed: (state: GameState): NarrativeResponse => ({
    narrative: `It all comes apart on a Tuesday in April, the way these massive things always eventually come apart: all at once, from every conceivable direction, with the crushing inevitability of something that was frankly never going to hold.

The Washington Post publishes first — 237 pages of entirely unredacted Epstein files, obtained from a high-level source they swear they will never name, accompanied by a blistering 14,000-word investigation that meticulously traces every single decision you made to keep them sealed. The documents themselves are devastating enough. Your active efforts to suppress them are exponentially worse. The Post has internal emails, classified memoranda, sworn testimony from former staffers, and a detailed timeline that begins with the exact day the files landed on your desk and ends with the very last executive order you signed to keep them illegally buried.

By noon, CNN is running a relentless split-screen: the horrific contents of the files on the left, the incontrovertible evidence of the cover-up on the right. By early evening, the Speaker of the House announces a formal impeachment inquiry with overwhelming bipartisan support. By midnight, your approval rating has dropped precipitously to a number your pollster numbly describes as "structurally unrecoverable."

The names exposed in the files include a widely respected former president, two sitting senior senators, a Supreme Court justice who quietly retired last year, and eleven others whose power once seemed utterly unassailable. They will all face their own brutal reckonings. But their exposure does not exonerate you — it merely compounds the massive question. You knew. You had the power to act. You actively chose concealment.

The Senate Majority Leader calls you at 2 AM. He does not ask how you are holding up. He asks whether you have carefully considered your remaining options. The word "resignation" hangs heavily in the air between you, totally unspoken but deafeningly loud.`,

    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `I’m not going to sugarcoat this for you. We have lost the House, we have entirely lost the public, and we are rapidly losing the Senate. The question is no longer whether you survive this presidency. The absolute only question is whether you leave it on your terms or on theirs.`
      },
      {
        character: 'Attorney General',
        line: `Mr. President, I am legally obligated to inform you that the Department of Justice has formally received a criminal referral from the Inspector General regarding the handling of classified materials. I cannot in good conscience advise you further on this matter. I am recusing myself effective immediately.`
      },
      {
        character: 'Senate Majority Leader',
        line: `I have twenty-one solid votes to acquit. I absolutely need thirty-four. I do not have thirty-four. I’m telling you this as a friend, though I deeply suspect that word doesn’t mean what it used to. You need to think about what comes next, tonight.`
      },
      {
        character: 'Senior Strategist',
        line: `They're drafting the articles right now. Obstruction, abuse of power, conspiracy. If we fight, it's going to be a bloodbath that destroys the party for a generation. We need to talk about an exit strategy.`
      }
    ],

    ticker: [
      { source: 'Washington Post', headline: 'FULL EPSTEIN FILES: 237 pages of unredacted documents reveal massive scope of elite complicity' },
      { source: 'AP', headline: 'House formally announces bipartisan impeachment inquiry into presidential cover-up of Epstein files' },
      { source: 'CNN', headline: 'The cover-up and the crime: How the White House tried to actively bury the Epstein files' },
      { source: 'NYT', headline: 'Names, flights, and silence: What the Epstein documents reveal about untouchable American power' },
      { source: 'Fox News', headline: 'IMPEACHMENT LOOMS: President faces dual, devastating scandal of files and massive cover-up' },
      { source: 'Reuters', headline: 'Justice Department appoints Special Counsel to probe White House obstruction allegations' }
    ],

    choices: [],

    stateUpdates: {
      turn: state.turn + 1,
      date: 'April 14, 2026',
      approvalRating: Math.max(state.approvalRating - 25, 18),
      legalExposure: 92,
      crisisLevel: 'constitutional' as const,
      advisors: state.advisors,
      currentSceneTitle: 'Unraveled',
      currentBriefing: 'The files and the cover-up are both public. Impeachment inquiry launched with bipartisan support. The AG has recused. The Senate cannot guarantee acquittal. The presidency is in freefall.'
    }
  }),

  seal_compromise: (state: GameState): NarrativeResponse => ({
    narrative: `The compromise is undeniably ugly. Every Washington compromise is ugly. But it broadly works — barely, imperfectly, and entirely in the way that only Washington compromises truly work: by leaving absolutely everyone slightly dissatisfied and miraculously no one completely destroyed.

The highly touted Presidential Commission on the Epstein Files — seven members, fiercely bipartisan, fully Senate-confirmed, armed with broad subpoena power — delivers its final report on a bleak, gray Thursday in late November. The report is 412 pages long. It names names, but highly selectively: the deceased, the already legally convicted, and four currently living individuals against whom the Commission found "substantial, undeniable evidence of criminal conduct." Those four names are promptly referred to the Department of Justice for prosecution. The remaining names — the ones that would detonate the political landscape — are securely sealed in a classified annex that will only be reviewed by a federal judge in precisely ten years. 

It is not justice. The victims’ advocates loudly say so on the courthouse steps, their anger precise, focused, and deeply earned. It is not transparency. The major editorial boards say so in language that stops just barely short of calling you a coward. It is not closure. The country overwhelmingly says so in polls that show sixty-one percent wanted full, unredacted disclosure.

But it is enough. Enough to comfortably survive the brutal news cycle. Enough to solidly hold the caucus together. Enough to keep the courts somewhat at bay and the impeachment wolves far from the door. Your approval rating eventually settles at a number that your pollster enthusiastically calls "governing range" — low enough to hurt daily, but high enough to effectively function.

You silently sign the Commission’s report in a private ceremony. No cameras. No statement. You sign it, place it in a deep drawer, and move on to the next crisis, because there is always a next crisis, and because moving on is what presidents do when the alternative is standing still in front of something they cannot entirely fix.`,

    speakerLines: [
      {
        character: 'Vice President',
        line: `It’s not what any of us actually wanted. But four prominent names are going to the DOJ, the Commission has maintained credibility, and the ten-year seal gives the next generation a chance to do what we simply couldn’t. That’s not nothing. It’s not enough, but it’s not nothing.`
      },
      {
        character: 'Chief of Staff',
        line: `Approval is at forty-one. The Hill is remarkably quiet. The courts are satisfied — for now. You’re diminished, I won’t lie about that to you. But you’re still standing. In this town, on this incredibly toxic issue, simply standing is winning.`
      },
      {
        character: 'NYT Reporter',
        line: `The sealed annex — ten years. That’s very convenient timing, Mr. President. You’ll be long out of office. Most of the powerful people in those pages will be retired or dead. Is that the actual plan? Wait for the problem to resolve itself biologically?`
      },
      {
        character: 'Attorney General',
        line: `We have the four referrals. I've appointed a highly aggressive team. We will prosecute them to the fullest extent of the law. As for the rest, the law is silent.`
      }
    ],

    ticker: [
      { source: 'AP', headline: 'Presidential Commission refers four prominent names from Epstein files to DOJ for criminal prosecution' },
      { source: 'NYT', headline: 'The compromise that satisfied no one: Epstein Commission delivers highly partial accounting' },
      { source: 'Fox News', headline: 'FOUR NAMES — BUT NOT ALL: Critics fiercely say Epstein report leaves powerful figures fully protected' },
      { source: 'CNN', headline: 'Analysis: A significantly diminished presidency survives the Epstein crisis — barely' },
      { source: 'Reuters', headline: 'Markets stabilize as Epstein Commission report brings partial resolution to massive political crisis' },
      { source: 'Politico', headline: 'The Ten-Year Secret: Why the most damaging Epstein files were locked away until 2036' }
    ],

    choices: [],

    stateUpdates: {
      turn: state.turn + 1,
      date: 'November 19, 2026',
      approvalRating: Math.max(state.approvalRating - 6, 39),
      legalExposure: Math.max(state.legalExposure - 5, 25),
      crisisLevel: 'routine' as const,
      currentSceneTitle: 'The Compromise',
      currentBriefing: 'The Commission delivered a partial accounting. Four names referred for prosecution. The rest sealed for ten years. The presidency is diminished but functional. Justice is deferred, not delivered.'
    }
  }),

  seal_crisis: (state: GameState): NarrativeResponse => ({
    narrative: `The constitutional crisis arrives not with a single, dramatic breaking point but with a rapid cascade of fractures, each one aggressively widening the deep cracks left by the last until the entire structure of American governance is shaking and absolutely no one can agree on who has the authority to make it stop.

The Inspector General’s explosive report is published on a Monday. By Wednesday, the House has voted to formally hold the president in contempt of Congress — the very first time in American history a sitting president has been held in direct contempt. By Friday, the Supreme Court has issued an unprecedented emergency order demanding the immediate return of the classified materials to their original custodian. The president’s lawyers aggressively file a response arguing that the order brazenly violates separation of powers. The Chief Justice issues a public statement — three sentences, highly irregular, unprecedented — warning that "the rule of law requires absolute compliance, not negotiation." 

The military Joint Chiefs calmly release a one-paragraph statement affirming their solemn oath to the Constitution. It is universally seen as the most terrifying document published in Washington in fifty years, precisely because it should not have been remotely necessary.

In the fractured Senate, the impeachment trial aggressively begins with fifty-eight votes for conviction already publicly committed — eight short of the sixty-seven needed for removal, but close enough to paralyze governance entirely. The remaining senators are intensely negotiating behind closed doors: not votes, but terms. What would the president accept in exchange for an immediate resignation? What would the deeply divided country accept in exchange for resolution?

The federal government continues to function in the exact way that a body continues to function after a critical, life-threatening injury: autonomically, without higher direction, running entirely on procedures written for a system that incorrectly assumed good faith. The Epstein files — the original sin, the dark match that started the massive fire — are almost an afterthought now. The crisis has entirely transcended its cause. It is no longer about what is in the files. It is about whether the presidency, as an institution, can possibly survive what was done to keep them hidden. 

The terrifying answer, for the moment, is unknown. And "unknown" is the most dangerous word in the American political lexicon.`,

    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `I have faithfully served three presidents. I have absolutely never seen the Joint Chiefs issue a public statement about their constitutional oath unprompted. That is not a press release. That is a stark warning. We are in territory that has no precedent and no map.`
      },
      {
        character: 'Attorney General',
        line: `I resigned this morning. My letter is on your desk. I will testify before the Senate if subpoenaed, and I will absolutely tell the truth. All of it. I am deeply sorry it came to this. I am sorry for a great many things.`
      },
      {
        character: 'Vice President',
        line: `The Twenty-Fifth Amendment is being discussed openly on the Senate floor. Not by your political enemies — by your closest allies. They’re not trying to remove you out of malice. They’re trying to desperately save the Republic from a wound that won’t stop bleeding. I need you to hear that, even if you can’t accept it.`
      },
      {
        character: 'Senior Strategist',
        line: `The base is completely mobilized. They think this is a deep state coup. If you resign, they'll burn the cities down. If you stay, the institutions collapse. There are no good options left. Only history.`
      }
    ],

    ticker: [
      { source: 'AP', headline: 'CONSTITUTIONAL CRISIS: House holds sitting president in formal contempt for first time in U.S. history' },
      { source: 'NYT', headline: 'Joint Chiefs issue extraordinary public statement affirming oath to Constitution amid governance crisis' },
      { source: 'CNN', headline: 'Supreme Court fiercely orders return of classified materials; White House strongly signals defiance' },
      { source: 'Fox News', headline: 'SYSTEM FAILURE: Government paralyzed as historic impeachment trial begins with 58 committed votes' },
      { source: 'Reuters', headline: 'Global allies express "deep concern" as unprecedented American constitutional crisis enters second week' },
      { source: 'Politico', headline: '25th Amendment discussions gain massive traction among key Senate Republicans' }
    ],

    choices: [],

    stateUpdates: {
      turn: state.turn + 1,
      date: 'May 3, 2026',
      approvalRating: Math.max(state.approvalRating - 30, 14),
      legalExposure: 88,
      crisisLevel: 'constitutional' as const,
      advisors: state.advisors,
      currentSceneTitle: 'Constitutional Crisis',
      currentBriefing: 'The president has been held in contempt of Congress. The Supreme Court has ordered compliance. The Joint Chiefs have issued a constitutional oath statement. Impeachment trial underway with 58 votes committed. The AG has resigned. The Twenty-Fifth Amendment is being discussed openly.'
    }
  })
};
