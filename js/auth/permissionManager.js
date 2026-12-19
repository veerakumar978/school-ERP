/**
 * Permission Manager - Role Based Access Rules & Dynamic Menus
 */
const ROLE_PERMISSIONS = {
  student: [
    "home",
    "attendance",
    "fees",
    "leave",
    "iit",
    "neet",
    "cs",
    "charity",
    "self-control",
    "compassion",
    "contact-support"
  ],
  parent: [
    "home",
    "attendance",
    "fees",
    "leave"
  ],
  teacher: [
    "home",
    "attendance",
    "syllabus",
    "tasks",
    "academic-schedule",
    "coc"
  ],
  admin: [
    "home",
    "attendance",
    "academic-calendar-management",
    "academic-years",
    "students-admin",
    "teachers-admin",
    "class-promotion",
    "teacher-assignments",
    "fees-admin",
    "leaves-admin",
    "study-certificates",
    "audit-logs"
  ],
  superadmin: [
    "home",
    "fees",
    "academic-calendar-management",
    "academic-years",
    "students-admin",
    "teachers-admin",
    "class-promotion",
    "teacher-assignments",
    "fees-admin",
    "leaves-admin",
    "study-certificates",
    "audit-logs"
  ]
};

const NAVIGATION_ITEMS = {
  home: {
    label: 'Student Home',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>`
  },
  attendance: {
    label: 'Attendance',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`
  },
  fees: {
    label: 'Fee Management',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>`
  },
  leave: {
    label: 'Apply Leave',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`
  },
  iit: {
    label: 'IIT Foundation',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`
  },
  neet: {
    label: 'NEET Foundation',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>`
  },
  cs: {
    label: 'Computer Science',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`
  },
  charity: {
    label: 'Charity (Dāna)',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`
  },
  'self-control': {
    label: 'Self Control (Dama)',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`
  },
  compassion: {
    label: 'Compassion (Dayā)',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`
  },
  syllabus: {
    label: 'Syllabus Tracker',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`
  },
  tasks: {
    label: 'Class Tasks',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>`
  },

  'academic-schedule': {
    label: 'Academic Schedule',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`
  },
  'academic-calendar-management': {
    label: 'Academic Calendar',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><path d="M12 14v4M10 16h4"></path></svg>`
  },
  coc: {
    label: 'Code of Conduct (COC)',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`
  },
  'academic-years': {
    label: 'Academic Years',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 14 14"></polyline></svg>`
  },
  'students-admin': {
    label: 'Students',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`
  },
  'teachers-admin': {
    label: 'Teachers',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><polyline points="17 11 19 13 23 9"></polyline></svg>`
  },
  'class-promotion': {
    label: 'Class Promotion',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>`
  },
  'teacher-assignments': {
    label: 'Teacher Assignments',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`
  },
  'audit-logs': {
    label: 'Audit Logs',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>`
  },
  'fees-admin': {
    label: 'Fee Management',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>`
  },
  'leaves-admin': {
    label: 'Leave Management',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`
  },
  'contact-support': {
    label: 'Contact Support',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`
  },
  'study-certificates': {
    label: 'Study Certificates',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="sidebar-icon"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><circle cx="12" cy="13" r="3"></circle><line x1="12" y1="16" x2="12" y2="18"></line></svg>`
  }
};

const ACADEMIC_MANAGEMENT_VIEWS = [
  "academic-years",
  "students-admin",
  "teachers-admin",
  "class-promotion",
  "teacher-assignments",
  "fees-admin",
  "leaves-admin",
  "study-certificates",
  "audit-logs"
];

export const PermissionManager = {
  isAllowed(role, view) {
    if (!role) return false;
    const cleanedRole = role.toLowerCase();
    const permissions = ROLE_PERMISSIONS[cleanedRole];
    if (!permissions) return false;
    return permissions.includes(view);
  },

  getAllowedViews(role) {
    if (!role) return [];
    return ROLE_PERMISSIONS[role.toLowerCase()] || [];
  },

  /**
   * Dynamically build the sidebar list tags and icons
   * @param {string} role 
   */
  renderSidebar(role) {
    const sidebarList = document.querySelector('.sidebar-list');
    if (!sidebarList) return;

    sidebarList.innerHTML = '';
    const allowed = this.getAllowedViews(role);
    const hasAcademicManagement = allowed.some(view => ACADEMIC_MANAGEMENT_VIEWS.includes(view));

    // 1. Render Normal Items (Non-academic management)
    allowed.forEach((view, idx) => {
      if (ACADEMIC_MANAGEMENT_VIEWS.includes(view)) return; // Skip for now

      const config = NAVIGATION_ITEMS[view];
      if (!config) return;

      const li = document.createElement('li');
      li.className = `sidebar-item${idx === 0 ? ' active' : ''}`;
      li.setAttribute('data-view', view);

      // dynamic name replacements for active roles
      let displayLabel = config.label;
      if (view === 'home') {
        const clRole = role.toLowerCase();
        if (clRole === 'parent') displayLabel = 'Parent Home';
        else if (clRole === 'teacher') displayLabel = 'Teacher Dashboard';
        else if (clRole === 'admin') displayLabel = 'Principal Portal';
        else if (clRole === 'superadmin') displayLabel = 'Management Hub';
      } else if (view === 'attendance' && role.toLowerCase() === 'teacher') {
        displayLabel = 'Class Attendance';
      }

      li.innerHTML = `
        ${config.icon}
        <span class="sidebar-label">${displayLabel}</span>
      `;
      sidebarList.appendChild(li);
    });

    // 2. Render Accordion for Academic Management if role has access
    if (hasAcademicManagement) {
      const groupWrapper = document.createElement('div');
      groupWrapper.className = 'sidebar-group active'; // default expanded

      const groupHeader = document.createElement('div');
      groupHeader.className = 'sidebar-group-header';
      groupHeader.innerHTML = `
        <span class="group-title">Academic Management</span>
        <svg class="group-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
      `;

      const groupList = document.createElement('ul');
      groupList.className = 'sidebar-group-list';

      allowed.forEach(view => {
        if (!ACADEMIC_MANAGEMENT_VIEWS.includes(view)) return;

        const config = NAVIGATION_ITEMS[view];
        if (!config) return;

        const li = document.createElement('li');
        li.className = 'sidebar-item';
        li.setAttribute('data-view', view);
        li.innerHTML = `
          ${config.icon}
          <span class="sidebar-label">${config.label}</span>
        `;
        groupList.appendChild(li);
      });

      groupWrapper.appendChild(groupHeader);
      groupWrapper.appendChild(groupList);
      sidebarList.appendChild(groupWrapper);

      // Accordion toggle click handler
      groupHeader.addEventListener('click', () => {
        groupWrapper.classList.toggle('active');
      });
    }
  }
};

