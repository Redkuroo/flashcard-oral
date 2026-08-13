import type { FlashcardQuestion } from '../types'

export const QUESTIONS: FlashcardQuestion[] = [
  // Easy (1–15)
  {
    id: 1,
    difficulty: 'easy',
    question: 'What is the purpose of an oral examination?',
    answer:
      'To assess a candidate\'s spoken knowledge, reasoning, and ability to communicate ideas clearly under direct questioning.',
  },
  {
    id: 2,
    difficulty: 'easy',
    bonus: true,
    question: '[Bonus] Give a 30-second impromptu intro about yourself for an oral panel.',
    answer:
      'Open with name and purpose, state two relevant strengths with brief evidence, and close with a clear, memorable final line.',
  },
  {
    id: 3,
    difficulty: 'easy',
    question: 'What does STAR stand for in interview answers?',
    answer: 'Situation, Task, Action, Result.',
  },
  {
    id: 4,
    difficulty: 'easy',
    question: 'Why should you pause before answering a difficult question?',
    answer:
      'A brief pause gives you time to organize your thoughts and deliver a clearer, more structured response.',
  },
  {
    id: 5,
    difficulty: 'easy',
    question: 'What is active listening?',
    answer:
      'Fully concentrating on the speaker, understanding their message, and responding thoughtfully rather than waiting to talk.',
  },
  {
    id: 6,
    difficulty: 'easy',
    bonus: true,
    question: '[Bonus] You have 60 seconds — explain a topic you know well to a beginner.',
    answer:
      'Define the topic in one sentence, give two simple supporting points, use one concrete example, and end with a one-line summary.',
  },
  {
    id: 7,
    difficulty: 'easy',
    question: 'What is eye contact used for during an oral exam?',
    answer:
      'It shows engagement, confidence, and helps maintain connection with the examiner or audience.',
  },
  {
    id: 8,
    difficulty: 'easy',
    question: 'Define a thesis statement in a spoken response.',
    answer:
      'The main claim or central point you will support in your answer, usually stated near the beginning.',
  },
  {
    id: 9,
    difficulty: 'easy',
    bonus: true,
    question: '[Bonus] Recover smoothly after losing your train of thought mid-answer.',
    answer:
      'Pause briefly, restate your main point, bridge with "the key idea is…," and continue from the last clear claim you made.',
  },
  {
    id: 10,
    difficulty: 'easy',
    question: 'Why is preparation important for oral exams?',
    answer:
      'Preparation reduces anxiety, improves recall, and helps you structure answers even when questions are unexpected.',
  },
  {
    id: 11,
    difficulty: 'easy',
    question: 'What is the difference between a fact and an opinion?',
    answer:
      'A fact can be verified objectively; an opinion reflects personal judgment or interpretation.',
  },
  {
    id: 12,
    difficulty: 'easy',
    question: 'What should you do if you mishear a question?',
    answer:
      'Politely ask the examiner to repeat or clarify the question before answering.',
  },
  {
    id: 13,
    difficulty: 'easy',
    question: 'What is a closing statement in an oral answer?',
    answer:
      'A brief summary or final point that reinforces your main idea and signals you have finished.',
  },
  {
    id: 14,
    difficulty: 'easy',
    question: 'Name two ways to reduce nervousness before speaking.',
    answer:
      'Practice aloud beforehand and use controlled breathing to steady your pace and voice.',
  },
  {
    id: 15,
    difficulty: 'easy',
    question: 'What does it mean to "answer the question asked"?',
    answer:
      'Address the examiner\'s actual prompt directly instead of drifting to unrelated topics.',
  },

  // Medium (16–30)
  {
    id: 16,
    difficulty: 'medium',
    question: 'How would you structure a two-minute oral argument?',
    answer:
      'Open with a clear thesis, present two supporting points with brief evidence, address one counterpoint, and conclude with a reinforced takeaway.',
  },
  {
    id: 17,
    difficulty: 'medium',
    question: 'Explain the difference between summarizing and synthesizing.',
    answer:
      'Summarizing restates key ideas concisely; synthesizing combines multiple ideas to form a new, integrated insight.',
  },
  {
    id: 18,
    difficulty: 'medium',
    question: 'What strategies help when you forget part of an answer mid-response?',
    answer:
      'Pause, restate your main point, bridge to what you remember, and honestly note the gap without panicking.',
  },
  {
    id: 19,
    difficulty: 'medium',
    bonus: true,
    question: '[Bonus] Defend a position you disagree with for one minute (devil\'s advocate).',
    answer:
      'State the opposing thesis fairly, support it with two credible reasons, avoid sarcasm, and acknowledge the strongest counterpoint at the end.',
  },
  {
    id: 20,
    difficulty: 'medium',
    question: 'What is rhetorical emphasis and how is it achieved vocally?',
    answer:
      'Highlighting important ideas through deliberate changes in pace, volume, pauses, or stress on key words.',
  },
  {
    id: 21,
    difficulty: 'medium',
    question: 'Describe how to handle a question you partially know.',
    answer:
      'State what you know confidently, distinguish assumptions from facts, and explain how you would find the rest.',
  },
  {
    id: 22,
    difficulty: 'medium',
    bonus: true,
    question: '[Bonus] Summarize a complex idea in exactly three sentences under time pressure.',
    answer:
      'Sentence 1: core claim. Sentence 2: most important support or mechanism. Sentence 3: implication or takeaway — no new ideas in the closing line.',
  },
  {
    id: 23,
    difficulty: 'medium',
    question: 'How do you respond to a challenging or critical follow-up question?',
    answer:
      'Stay calm, acknowledge the concern, clarify if needed, and respond with evidence while maintaining respect.',
  },
  {
    id: 24,
    difficulty: 'medium',
    question: 'Explain the difference between breadth and depth in an oral answer.',
    answer:
      'Breadth covers many points briefly; depth explores fewer points with richer detail and analysis.',
  },
  {
    id: 25,
    difficulty: 'medium',
    question: 'What is signposting in oral communication?',
    answer:
      'Using verbal cues like "first," "however," or "in conclusion" to help listeners follow your structure.',
  },
  {
    id: 26,
    difficulty: 'medium',
    question: 'How should you adapt your language for a non-expert examiner?',
    answer:
      'Define technical terms, use plain language, and prioritize understandable explanations over jargon.',
  },
  {
    id: 27,
    difficulty: 'medium',
    question: 'What makes an oral explanation logically coherent?',
    answer:
      'Claims follow from premises, ideas connect clearly, and there are no unexplained jumps in reasoning.',
  },
  {
    id: 28,
    difficulty: 'medium',
    question: 'How can note cards support oral exam performance?',
    answer:
      'They provide prompts for structure and key terms without encouraging full-script reading.',
  },
  {
    id: 29,
    difficulty: 'medium',
    question: 'What is the benefit of anticipating likely exam questions?',
    answer:
      'It helps you prepare focused responses and reduces hesitation when similar questions appear.',
  },
  {
    id: 30,
    difficulty: 'medium',
    question: 'How do you recover after giving an incorrect statement?',
    answer:
      'Correct yourself promptly, explain the accurate point, and continue without over-apologizing.',
  },

  // Hard (31–45)
  {
    id: 31,
    difficulty: 'hard',
    question:
      'Evaluate the trade-off between memorization and improvisation in high-stakes oral exams.',
    answer:
      'Memorization ensures precision but can sound rigid; improvisation feels natural but risks inaccuracy. Strong candidates blend prepared frameworks with flexible delivery.',
  },
  {
    id: 32,
    difficulty: 'hard',
    question:
      'How would you defend a controversial position while remaining academically credible?',
    answer:
      'State your claim clearly, support it with evidence, acknowledge limitations, and engage opposing views fairly.',
  },
  {
    id: 33,
    difficulty: 'hard',
    question:
      'Analyze how cognitive load affects spoken performance under time pressure.',
    answer:
      'Time pressure increases working-memory demand, which can reduce fluency and accuracy; simplified structure and practiced patterns reduce load.',
  },
  {
    id: 34,
    difficulty: 'hard',
    question:
      'Design a framework for answering unfamiliar interdisciplinary questions orally.',
    answer:
      'Clarify terms, identify domains involved, map known concepts to each domain, synthesize a hypothesis, and note verification steps.',
  },
  {
    id: 35,
    difficulty: 'hard',
    question:
      'Compare inductive and deductive reasoning in extemporaneous speech.',
    answer:
      'Deductive moves from general principles to specific conclusions; inductive builds general conclusions from specific observations. Effective speakers choose based on available evidence.',
  },
  {
    id: 36,
    difficulty: 'hard',
    question:
      'What ethical considerations apply when citing sources in an oral exam?',
    answer:
      'Attribute ideas accurately, avoid misrepresentation, distinguish your analysis from others\' work, and do not fabricate citations.',
  },
  {
    id: 37,
    difficulty: 'hard',
    question:
      'How can metacognition improve performance during follow-up questioning?',
    answer:
      'By monitoring your own understanding in real time, you can detect gaps, adjust claims, and request clarification before errors compound.',
  },
  {
    id: 38,
    difficulty: 'hard',
    question:
      'Explain how to balance confidence and intellectual humility in oral defense settings.',
    answer:
      'Present well-supported claims confidently while openly acknowledging uncertainty, alternative interpretations, and limits of your evidence.',
  },
  {
    id: 39,
    difficulty: 'hard',
    question:
      'Critique the use of anecdotal evidence in persuasive oral arguments.',
    answer:
      'Anecdotes can illustrate points memorably but lack generalizability; they should support, not replace, broader evidence.',
  },
  {
    id: 40,
    difficulty: 'hard',
    question:
      'How would you orally compare two competing theories with limited time?',
    answer:
      'State both positions, identify one key criterion, compare against it with concise evidence, and deliver a reasoned judgment.',
  },
  {
    id: 41,
    difficulty: 'hard',
    question:
      'Describe strategies for maintaining coherence when interrupted mid-answer.',
    answer:
      'Briefly restate your thesis, identify where you stopped, and resume with a clear transition back into your structure.',
  },
  {
    id: 42,
    difficulty: 'hard',
    question:
      'What role does audience analysis play in technical oral examinations?',
    answer:
      'It determines appropriate depth, terminology, and emphasis so explanations match examiner expertise and expectations.',
  },
  {
    id: 43,
    difficulty: 'hard',
    question:
      'Assess when it is better to narrow the scope of an oral answer rather than attempt full coverage.',
    answer:
      'When time is limited or the topic is broad, narrowing scope allows depth and precision and prevents superficial treatment.',
  },
  {
    id: 44,
    difficulty: 'hard',
    question:
      'How can feedback from mock oral sessions be converted into measurable improvement?',
    answer:
      'Track recurring issues (structure, pacing, evidence use), set specific targets, rehearse with timers, and re-test the same question types.',
  },
  {
    id: 45,
    difficulty: 'hard',
    question:
      'Propose a method for prioritizing questions during a cumulative oral review of 45 topics.',
    answer:
      'Rank topics by weakness and exam weight, cycle through weak areas first, interleave difficulty levels, and revisit missed items in spaced intervals.',
  },
]
