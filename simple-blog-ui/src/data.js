export const initialPosts = [
  { id: 1, title: 'Getting started with React', author: 'Admin', date: '5 December 2026',
    summary: 'Components are the building blocks of every React app.',
    content: ['A React app is made of components. Each one is a function that returns JSX.', 'Start small: build one component, then reuse it with different props.'] },
  { id: 2, title: 'Understanding useState', author: 'Admin', date: '12 December 2026',
    summary: 'State lets a component remember values between renders.',
    content: ['useState returns the current value and a function to change it.', 'Calling that function makes React render the component again.'] },
  { id: 3, title: 'Responsive design basics', author: 'Admin', date: '19 December 2026',
    summary: 'Make one layout work on phones and desktops.',
    content: ['Design for small screens first.', 'Then add media queries and use Flexbox or Grid for wider layouts.'] },
];
