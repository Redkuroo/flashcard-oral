import type { QuestionContent, SlotAssignment } from './buildQuestionSet'

export const cc104EasyContent: QuestionContent[] = [
  {
    question: 'What is a class in OOP?',
    answer: 'A class is a blueprint or template used to create objects.',
  },
  {
    question: 'What is an object?',
    answer: 'An object is the actual item built from a class blueprint.',
  },
  {
    question: 'What is inheritance in simple words?',
    answer:
      'When a child class adopts traits and methods from a parent class so you don\'t have to rewrite code.',
  },
  {
    question: 'In programming, what index number does an array start with?',
    answer: 'Index 0.',
  },
  {
    question: 'Give one real-life example of a 2D array.',
    answer: 'A chessboard, a tic-tac-toe grid, or a calendar month.',
  },
  {
    question: 'What two things are stored inside a node?',
    answer: 'The data item and a pointer (link) to the next node.',
  },
  {
    question: 'In a singly linked list, which direction can you move?',
    answer: 'Only forward to the next node.',
  },
  {
    question: 'In a doubly linked list, which directions can you move?',
    answer: 'Both forward to the next node and backward to the previous node.',
  },
  {
    question: 'Is a Stack LIFO or FIFO?',
    answer: 'LIFO (Last-In, First-Out).',
  },
  {
    question: 'Give one real-life example of a Stack.',
    answer: 'A stack of cafeteria trays, coins, or plates.',
  },
  {
    question: 'Is a Queue LIFO or FIFO?',
    answer: 'FIFO (First-In, First-Out).',
  },
  {
    question: 'Give one real-life example of a Queue.',
    answer: 'A line of people waiting at an ATM or fast-food counter.',
  },
  {
    question: 'In plain English, what is recursion?',
    answer: 'When a function calls itself to break down a problem.',
  },
  {
    question: 'What happens if a recursive function never stops calling itself?',
    answer: 'It runs forever and crashes the program.',
  },
  {
    question:
      'What is the main advantage of an ArrayList over a regular array?',
    answer:
      'An ArrayList can automatically grow or shrink in size, while a regular array stays a fixed size.',
  },
  {
    question: 'In a Map or Dictionary, what do you use to look up a value?',
    answer: 'A unique Key.',
  },
  {
    question: 'What is the job of an Iterator?',
    answer: 'To step through items in a list one by one.',
  },
  {
    question: 'What is the main purpose of a sorting algorithm?',
    answer: 'To put a list of data in order (like smallest to largest).',
  },
  {
    question: 'How does Bubble Sort work?',
    answer:
      'It compares neighboring numbers side-by-side and swaps them if they are in the wrong order.',
  },
  {
    question: 'What does Encapsulation do to variables inside a class?',
    answer:
      'It locks and hides variables inside the class so outside code can\'t accidentally break them.',
  },
]

export const cc104MediumContent: QuestionContent[] = [
  {
    question:
      'If you need to add a new item at the very front, is an Array or a Linked List easier?',
    answer:
      'A Linked List, because you just connect a new node to the front without shifting all other items.',
  },
  {
    question:
      'What can a Deque (Double-Ended Queue) do that a regular Queue cannot?',
    answer: 'You can add or remove items from both the front and the back.',
  },
  {
    question:
      'When you click "Undo" in Microsoft Word or "Back" in a web browser, which data structure is working behind the scenes?',
    answer:
      'A Stack (because the last action you performed is the first one undone).',
  },
  {
    question: 'What is the main difference between a loop and recursion?',
    answer:
      'A loop repeats code using keywords like for or while; recursion repeats code by having a function call itself.',
  },
  {
    question:
      'What is a "base case" in recursion, and why do we need it?',
    answer:
      'It is the stop signal that tells the recursive function when to stop calling itself.',
  },
  {
    question: 'Give a real-world example of a Key-Value pair.',
    answer:
      'A phone contact list, where the contact\'s Name is the Key and their Phone Number is the Value.',
  },
  {
    question: 'What does the last node point to in a Circular Linked List?',
    answer:
      'It points back to the very first node (the head) instead of ending.',
  },
  {
    question: 'How does Selection Sort order a list of numbers?',
    answer:
      'It scans the list to find the absolute smallest number and moves it to the front, then repeats for the rest.',
  },
  {
    question:
      'Using simple words, what is the difference between Abstraction and Encapsulation?',
    answer:
      'Abstraction hides complexity (like a simple power button); Encapsulation protects data (like a locked casing).',
  },
  {
    question:
      'In simple terms, what is the relationship between List and ArrayList?',
    answer:
      'List is the rulebook/contract, and ArrayList is the actual working tool built from those rules.',
  },
]

export const cc104HardContent: QuestionContent[] = [
  {
    question:
      'Why are Merge Sort and Quick Sort faster than Bubble Sort for large amounts of data?',
    answer:
      'Instead of comparing items one-by-one, they split the big list into smaller halves to sort them in sections.',
  },
  {
    question:
      'Why does a Linked List use slightly more computer memory per item than a standard Array?',
    answer:
      'Because each node has to store both the actual data AND the memory pointer link to the next node.',
  },
  {
    question:
      'Why can a recursive function take up more memory than a standard for loop?',
    answer:
      'Because every single recursive call has to stay saved in the computer\'s stack memory until the base case is reached.',
  },
  {
    question:
      'Why is looking up a student by Student ID faster using a Map than searching through an unsorted Array?',
    answer:
      'A Map goes directly to the ID\'s key location instantly, while an unsorted array forces you to check items one by one from the start.',
  },
  {
    question:
      'If you want to jump directly to the 50th item using an index like items[50], why is an Array faster than a Linked List?',
    answer:
      'Arrays store items side-by-side in continuous memory so you can jump straight to index 50, whereas a Linked List forces you to walk through nodes 1 to 49 first.',
  },
]

export const cc104Slots: SlotAssignment = {
  easy: [39, 38, 16, 29, 12, 37, 7, 21, 5, 34, 14, 27, 25, 8, 40, 26, 41, 24, 4, 32],
  medium: [42, 15, 43, 18, 23, 28, 31, 11, 20, 30],
  hard: [13, 1, 35, 3, 36],
}
