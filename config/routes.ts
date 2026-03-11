export default [
  {
    path: '/',
    component: './layout',
    routes: [
      { path: '/', redirect: '/home' },
      { path: '/home', component: './home' },
      { path: '/role-play', component: './role-play' },
      { path: '/ai-debate', component: './ai-debate' },
      { path: '/deep-text', component: './deep-text' },
      { component: './404' },
    ],
  },
];

