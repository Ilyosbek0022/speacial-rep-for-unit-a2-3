import { Section } from './types';

export const TEST_DATA: Section[] = [
  {
    id: 'grammar-1',
    title: 'Grammar',
    instruction: '1 Complete the sentences with the present simple form of the verbs in brackets.',
    questions: [
      { id: 'g1-1', type: 'fill', instruction: '', text: '1 I [blank] (have) a shower in the morning.', correctAnswers: ['have'], isExample: true },
      { id: 'g1-2', type: 'fill', instruction: '', text: '2 They [blank] (get up) at 6.30a.m.', correctAnswers: ['get up'] },
      { id: 'g1-3', type: 'fill', instruction: '', text: '3 Paolo [blank] (not have) much free time.', correctAnswers: ['doesn’t have', 'does not have'] },
      { id: 'g1-4', type: 'fill', instruction: '', text: '4 My mother [blank] (finish) work at 6.00p.m.', correctAnswers: ['finishes'] },
      { id: 'g1-5', type: 'fill', instruction: '', text: '5 He [blank] (carry) his books to school.', correctAnswers: ['carries'] },
      { id: 'g1-6', type: 'fill', instruction: '', text: '6 We [blank] (not play) football on Sundays.', correctAnswers: ['don’t play', 'do not play'] },
      { id: 'g1-7', type: 'fill', instruction: '', text: '7 She [blank] (have) pasta or salad for lunch.', correctAnswers: ['has'] },
      { id: 'g1-8', type: 'fill', instruction: '', text: '8 I like this TV programme. It [blank] (start) at 8.00 p.m.', correctAnswers: ['starts'] },
      { id: 'g1-9', type: 'fill', instruction: '', text: '9 Nina [blank] (go) to the cinema with her friends.', correctAnswers: ['goes'] },
    ]
  },
  {
    id: 'grammar-2',
    title: 'Grammar',
    instruction: '2 Rewrite the present simple questions with do or does in the correct place.',
    questions: [
      { id: 'g2-1', type: 'fill', instruction: '', text: '1 you work on Saturdays?\nAnswer: [blank]', correctAnswers: ['Do you work on Saturdays?'], isExample: true },
      { id: 'g2-2', type: 'fill', instruction: '', text: '2 they ever go to concerts?\nAnswer: [blank]', correctAnswers: ['Do they ever go to concerts?'] },
      { id: 'g2-3', type: 'fill', instruction: '', text: '3 How often Jim go to the gym?\nAnswer: [blank]', correctAnswers: ['How often does Jim go to the gym?'] },
      { id: 'g2-4', type: 'fill', instruction: '', text: '4 What you do in the evening?\nAnswer: [blank]', correctAnswers: ['What do you do in the evening?'] },
      { id: 'g2-5', type: 'fill', instruction: '', text: '5 Christina play the piano?\nAnswer: [blank]', correctAnswers: ['Does Christina play the piano?'] },
      { id: 'g2-6', type: 'fill', instruction: '', text: '6 When he go online?\nAnswer: [blank]', correctAnswers: ['When does he go online?'] },
    ]
  },
  {
    id: 'grammar-3',
    title: 'Grammar',
    instruction: '3 Find and correct the mistake in each sentence.',
    questions: [
      { id: 'g3-1', type: 'fill', instruction: '', text: '1 We meet always friends on Friday evening.\nCorrection: [blank]', correctAnswers: ['always meet'], isExample: true },
      { id: 'g3-2', type: 'fill', instruction: '', text: '2 Shelly not visits her parents on Sundays.\nCorrection: [blank]', correctAnswers: ['doesn’t visit', 'does not visit'] },
      { id: 'g3-3', type: 'fill', instruction: '', text: '3 They doesn’t like video games.\nCorrection: [blank]', correctAnswers: ['don’t', 'do not'] },
      { id: 'g3-4', type: 'fill', instruction: '', text: '4 He cooks dinner two a week.\nCorrection: [blank]', correctAnswers: ['twice'] },
      { id: 'g3-5', type: 'fill', instruction: '', text: '5 My parents go often to museums.\nCorrection: [blank]', correctAnswers: ['often go'] },
      { id: 'g3-6', type: 'fill', instruction: '', text: '6 George plays football for the weekend.\nCorrection: [blank]', correctAnswers: ['at', 'on'] },
      { id: 'g3-7', type: 'fill', instruction: '', text: '7 In Saturday mornings I go to the café.\nCorrection: [blank]', correctAnswers: ['On'] },
      { id: 'g3-8', type: 'fill', instruction: '', text: '8 Julia don’t get up early.\nCorrection: [blank]', correctAnswers: ['doesn’t', 'does not'] },
    ]
  },
  {
    id: 'vocabulary-4',
    title: 'Vocabulary',
    instruction: '4 Complete the sentences with the verbs in the box.',
    options: ['cook', 'do', 'goes', 'meets', 'paints', 'play', 'reads', 'visit'],
    questions: [
      { id: 'v4-1', type: 'fill', instruction: '', text: '1 We [blank] with our children after school.', correctAnswers: ['play'], isExample: true },
      { id: 'v4-2', type: 'fill', instruction: '', text: '2 My father [blank] a newspaper every day.', correctAnswers: ['reads'] },
      { id: 'v4-3', type: 'fill', instruction: '', text: '3 Frank [blank] beautiful pictures of the mountains.', correctAnswers: ['paints'] },
      { id: 'v4-4', type: 'fill', instruction: '', text: '4 I never [blank] dinner at the weekend.', correctAnswers: ['cook'] },
      { id: 'v4-5', type: 'fill', instruction: '', text: '5 Tom [blank] for a walk in the morning.', correctAnswers: ['goes'] },
      { id: 'v4-6', type: 'fill', instruction: '', text: '6 My parents [blank] museums a lot.', correctAnswers: ['visit'] },
      { id: 'v4-7', type: 'fill', instruction: '', text: '7 Helen and Penny [blank] a lot of sport.', correctAnswers: ['do'] },
      { id: 'v4-8', type: 'fill', instruction: '', text: '8 My sister [blank] her friends on Fridays.', correctAnswers: ['meets'] },
    ]
  },
  {
    id: 'vocabulary-5',
    title: 'Vocabulary',
    instruction: '5 Choose the correct word in the sentences.',
    questions: [
      { id: 'v5-1', type: 'choice', instruction: '1 Diana [blank] at 6.45a.m.', options: ['gets up', 'gets ready'], correctAnswers: ['gets up'], isExample: true },
      { id: 'v5-2', type: 'choice', instruction: '2 She [blank] a shower.', options: ['has', 'goes'], correctAnswers: ['has'] },
      { id: 'v5-3', type: 'choice', instruction: '3 She [blank] and then she has breakfast.', options: ['gets dressed', 'gets up'], correctAnswers: ['gets dressed'] },
      { id: 'v5-4', type: 'choice', instruction: '4 She [blank] breakfast with her family.', options: ['does', 'has'], correctAnswers: ['has'] },
      { id: 'v5-5', type: 'choice', instruction: '5 Diana [blank] to work at 8.15a.m.', options: ['leaves', 'goes'], correctAnswers: ['leaves'] },
      { id: 'v5-6', type: 'choice', instruction: '6 After work she [blank] to the gym.', options: ['does', 'goes'], correctAnswers: ['goes'] },
      { id: 'v5-7', type: 'choice', instruction: '7 In the evening she [blank] TV.', options: ['watches', 'looks'], correctAnswers: ['watches'] },
      { id: 'v5-8', type: 'choice', instruction: '8 Diana [blank] to bed at 11.00p.m.', options: ['gets', 'goes'], correctAnswers: ['goes'] },
    ]
  },
  {
    id: 'vocabulary-6',
    title: 'Vocabulary',
    instruction: '6 Drag the activities from the box into the correct categories.',
    questions: [
      { 
        id: 'v6-main', 
        type: 'categorize', 
        instruction: 'Drag the activities into the correct categories.',
        categories: ['PLAY', 'GO', 'LISTEN', 'WATCH'],
        options: ['to a song', 'a video online', 'games online', 'the piano', 'to the radio', 'to a concert', 'to a football match'],
        correctAnswers: {
          'PLAY': ['the piano', 'games online'],
          'GO': ['to a concert', 'to a football match'],
          'LISTEN': ['to a song', 'to the radio'],
          'WATCH': ['a video online']
        }
      }
    ]
  },
  {
    id: 'function-7',
    title: 'Function',
    instruction: '7 Put the words in the correct order to make sentences and questions.',
    questions: [
      { id: 'f7-1', type: 'fill', instruction: '', text: '1 can / help / you / how / I\nAnswer: [blank]', correctAnswers: ['How can I help you?'], isExample: true },
      { id: 'f7-2', type: 'fill', instruction: '', text: '2 ticket / much / film / for / how / a / is / the\nAnswer: [blank]', correctAnswers: ['How much is the ticket for a film?', 'How much is a ticket for the film?'] },
      { id: 'f7-3', type: 'fill', instruction: '', text: '3 please / four / like / I’d/ tickets,\nAnswer: [blank]', correctAnswers: ['I’d like four tickets, please.'] },
      { id: 'f7-4', type: 'fill', instruction: '', text: '4 out / tonight’s / sold / sorry, / I’m / show / is\nAnswer: [blank]', correctAnswers: ['I’m sorry, tonight’s show is sold out.'] },
      { id: 'f7-5', type: 'fill', instruction: '', text: '5 sit / want / do / where / you / to\nAnswer: [blank]', correctAnswers: ['Where do you want to sit?'] },
      { id: 'f7-6', type: 'fill', instruction: '', text: '6 some / available / there / still / are / tickets\nAnswer: [blank]', correctAnswers: ['Are there still some tickets available?'] },
      { id: 'f7-7', type: 'fill', instruction: '', text: '7 together / want / do / you / sit / to\nAnswer: [blank]', correctAnswers: ['Do you want to sit together?'] },
      { id: 'f7-8', type: 'fill', instruction: '', text: '8 please / near / front, / the\nAnswer: [blank]', correctAnswers: ['The front, near please.', 'Near the front, please.'] },
      { id: 'f7-9', type: 'fill', instruction: '', text: '9 twenty-five / that’s / please / pounds,\nAnswer: [blank]', correctAnswers: ['That’s twenty-five pounds, please.'] },
      { id: 'f7-10', type: 'fill', instruction: '', text: '10 together / there / any / aren’t / seats\nAnswer: [blank]', correctAnswers: ['There aren’t any seats together.'] },
      { id: 'f7-11', type: 'fill', instruction: '', text: '11 fifteen / they’re / each / pounds\nAnswer: [blank]', correctAnswers: ['They’re fifteen pounds each.'] },
    ]
  }
];
