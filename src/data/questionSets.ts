import type { FlashcardQuestion, QuestionSetId } from '../types'
import { buildQuestionSet } from './buildQuestionSet'
import {
  cc104EasyContent,
  cc104HardContent,
  cc104MediumContent,
  cc104Slots,
} from './cc104Content'
import {
  wsEasyContent,
  wsHardContent,
  wsMediumContent,
  wsSlots,
} from './wsContent'

export const QUESTION_SET_LABELS: Record<QuestionSetId, string> = {
  WS: 'WS',
  CC104: 'CC104',
}

export function getQuestionsForSet(setId: QuestionSetId): FlashcardQuestion[] {
  switch (setId) {
    case 'WS':
      return buildQuestionSet(
        wsEasyContent,
        wsMediumContent,
        wsHardContent,
        wsSlots,
      )
    case 'CC104':
      return buildQuestionSet(
        cc104EasyContent,
        cc104MediumContent,
        cc104HardContent,
        cc104Slots,
      )
    default:
      return buildQuestionSet(
        wsEasyContent,
        wsMediumContent,
        wsHardContent,
        wsSlots,
      )
  }
}
