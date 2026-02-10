
import { Member, Task, Attachment, Comment } from '../types';

export const MEMBERS: Member[] = [
  {
    id: 'm1',
    name: 'Sarah Johnson',
    role: 'Marketing Lead',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCp4yRVAL8gOXLRwaO9n3Hr8nVXHkQWKps6pauqnXQMZ8oGQB-mFf0ugx1o9W1rHJKfUvrZBA3dgkmJwKiXyDAlqFMFJg6NkNk4Fw2e9pE4T4J90LzHEzy0KkO76XIML8nFpfm3hIIcV1ifXMxBxjDutkBuTOiOhwQGHkEX02a6uZkm9U1Wissw2tbWpCiuJvj2jW6OfAhnFLJ2hfpxSH9BZe2A3zNlLsc9xQOEybBuyRPjzY5-CkGdU2oOlYKk91bXu7PZj89h2So'
  },
  {
    id: 'm2',
    name: 'David Chen',
    role: 'Graphic Designer',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCT0FDqec0MaS1DZQu3s0bkhVoMtLcJ2LhDbGLRAvAaeex4TVciDS8p4eIxMx0LciiZD7K8TZpjKh6B6qUTvdagUctrRwCv0RidcRPyJUZWQMOrpoNrz7yKkVhkNmleODPeqFLZOk9qx6zf7A0A0Me-W6_x1TX9dgVD2z4wFJw8MWDoJwoqUQiPBlstQnCGpmbKv6ha_FuC9aEqa7llrD_idfF6k5SuCDgqD9BeE__V8sdo8nNw_0isvkgHdragX-CS9L4YE7L5mlg'
  },
  {
    id: 'm3',
    name: 'Alex Rivera',
    role: 'Content Strategist',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARSYVkduKstGEYHEheJ3-23bCbKhDIWNpoTR8YztvmeOZkJzFWxGPm3sUYAfUKxlo8xay28cYp7uIDafQ0SSK0MIf3nJKOBdqHKVU0qPLcQoQmM4MCVFZGGJOgIkmjI3__AQFmxr9bifi0AKhcsGWJoODHk1E6OEJRKE3Vs0BluzhGfxou5dbZZ4joOuQel7RS4E7S3qde0TNDcBya0ZHHT7oUEIx3kOwEnJ2Pj2GH9bODIblHctzziXmsg7MA6oxEhyUPPFyNeMo'
  },
  {
    id: 'm4',
    name: 'Marcus Webb',
    role: 'SEO Specialist',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmbIVjeDuWwMTWOhPDh_6bXghUfAd2NLCY46X97ICOXHVN7g1Zn5XacxqGmAku5z8zkaAp1NBNZf2IgnmaeyWRWlx1xE8w5Mmi6wxn5DPQe1Dlf6K8dYHMAkRZpr02ZTvjsIoF92M79oRkV-X-ZgqlViUIS3iFuFrpG13GKn7tHQ0CvEkSy_BwtmE27BzcS7Q-l4qMkoFc2EpWKNeMLDVmhGi8u-cyuZ2TXpcOoK71ch9OaYXLWHn0i3LGoYC8wsT57W8nQ92j6cU'
  }
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Q4 Instagram Ad Set Assets',
    description: 'Design and copy creation for the upcoming Q4 Holiday Sale across Instagram, TikTok, and Facebook. Assets include 15 static posts and 4 Reels.',
    status: 'todo',
    category: 'Social Media',
    dueDate: '2023-10-24',
    assignees: ['m1', 'm2'],
    attachments: [
      { id: 'a1', name: 'campaign-moodboard.png', size: '4.2 MB', date: 'Oct 12', type: 'image' }
    ],
    comments: []
  },
  {
    id: 't2',
    title: 'Blog Post: "Future of Digital Marketing"',
    description: 'Comprehensive research piece on AI-driven marketing trends for 2024.',
    status: 'todo',
    category: 'Content',
    dueDate: '2023-10-28',
    assignees: ['m3'],
    attachments: [],
    comments: []
  },
  {
    id: 't3',
    title: 'Monthly Newsletter - October',
    description: 'Curating the best content from the past month for our email subscribers.',
    status: 'late',
    category: 'Email',
    dueDate: '2023-10-20',
    justification: 'Content production stalled due to pending legal approval on the influencer contracts. Waiting for sign-off from the compliance team.',
    assignees: ['m1'],
    attachments: [
      { id: 'a2', name: 'newsletter-draft.doc', size: '1.2 MB', date: 'Oct 18', type: 'doc' }
    ],
    comments: [
      { id: 'c1', authorId: 'm1', text: "I've uploaded the draft. Let me know what you think.", timestamp: '2 hours ago' }
    ]
  },
  {
    id: 't4',
    title: 'Landing Page A/B Testing Setup',
    description: 'Testing new CTA placements on the primary lead generation page.',
    status: 'in-progress',
    category: 'SEO',
    dueDate: '2023-10-26',
    isUrgent: true,
    assignees: ['m4', 'm2'],
    attachments: [],
    comments: []
  },
  {
    id: 't5',
    title: 'Twitter Thread: Product Launch',
    description: '10-part thread introducing the new MarketerPro features.',
    status: 'in-review',
    category: 'Social Media',
    dueDate: '2023-10-23',
    assignees: ['m1'],
    attachments: [],
    comments: []
  },
  {
    id: 't6',
    title: 'Website Header Copy Updates',
    description: 'Refreshing the hero section for better conversion rates.',
    status: 'done',
    category: 'Content',
    dueDate: '2023-10-15',
    assignees: ['m3'],
    attachments: [],
    comments: []
  }
];

export const PERFORMANCE_DATA = [
  { name: 'Week 1', completed: 42, newTasks: 35 },
  { name: 'Week 2', completed: 38, newTasks: 40 },
  { name: 'Week 3', completed: 52, newTasks: 45 },
  { name: 'Week 4', completed: 48, newTasks: 38 },
  { name: 'Week 5', completed: 65, newTasks: 55 },
  { name: 'Week 6', completed: 58, newTasks: 50 },
  { name: 'Week 7', completed: 72, newTasks: 60 },
  { name: 'Week 8', completed: 68, newTasks: 62 },
];

export const CATEGORY_DISTRIBUTION = [
  { name: 'Social Media', value: 45 },
  { name: 'Email', value: 25 },
  { name: 'SEO', value: 20 },
  { name: 'Content', value: 10 },
];

export const MEMBER_STATUS_DATA = [
  { name: 'Sarah Johnson', done: 42, doing: 12, todo: 5, total: 59 },
  { name: 'David Chen', done: 38, doing: 15, todo: 8, total: 61 },
  { name: 'Alex Rivera', done: 29, doing: 5, todo: 3, total: 37 },
  { name: 'Marcus Webb', done: 31, doing: 10, todo: 4, total: 45 },
];
