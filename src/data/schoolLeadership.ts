export interface LeadershipMember {
  role: string;
  name: string;
  phones: string[];
}

export const SPECIAL_THANKS = {
  name: 'Mr. Gopal Basnet, Mr. Dolen Chaudhary & School Leadership',
  title: 'Special Thanks',
  message:
    'With sincere gratitude to Mr. Gopal Basnet, our dedicated Computer Teacher Mr. Dolen Chaudhary, our respected Principal Mr. Lok Man Rijal, Secondary Level Coordinator (Grades 9–10) Mr. Yam Prasad Dangi, +2 Science HOD Mr. Prakash Rijal, and +2 Management HOD Mr. Prakash Oli for their continuous guidance, encouragement, and invaluable support in making this school exhibition project possible.',
  honorees: [
    'Mr. Gopal Basnet',
    'Mr. Dolen Chaudhary (Computer Teacher)',
    'Mr. Lok Man Rijal (Principal)',
    'Mr. Yam Prasad Dangi (Secondary Level Coordinator, Grades 9–10)',
    'Mr. Prakash Rijal (+2 Science HOD)',
    'Mr. Prakash Oli (+2 Management HOD)',
  ],
};

export const SCHOOL_LEADERSHIP: LeadershipMember[] = [
  {
    role: 'Principal',
    name: 'Mr. Lok Man Rijal',
    phones: ['9857850707', '082-549707'],
  },
  {
    role: 'Secondary Level Coordinator (Grades 9–10)',
    name: 'Mr. Yam Prasad Dangi',
    phones: ['9857850711'],
  },
  {
    role: '+2 Science HOD',
    name: 'Mr. Prakash Rijal',
    phones: ['9857850709'],
  },
  {
    role: '+2 Management HOD',
    name: 'Mr. Prakash Oli',
    phones: ['9857850710'],
  },
];
