export type DemoRole = 'student' | 'doctor' | 'admin';

/** Demo-only mirror of Role_Permissions. Production permissions must come from the API. */
const demoRolePermissions: Record<DemoRole, ReadonlySet<string>> = {
  student: new Set([
    'dashboard.read', 'student-portal.read', 'calendar.read', 'courses.read', 'registration.read',
    'assignments.read', 'grades.read', 'attendance.read', 'requests.create', 'finance.read',
    'messages.read', 'announcements.read', 'notifications.read', 'settings.read',
  ]),
  doctor: new Set([
    'dashboard.read', 'courses.read', 'groups.read', 'materials.manage', 'assignments.manage',
    'grades.manage', 'attendance.manage', 'exams.read', 'requests.review.instructor',
    'announcements.manage', 'announcements.read', 'messages.read', 'calendar.read', 'notifications.read', 'settings.read',
  ]),
  admin: new Set([
    'dashboard.read', 'reports.read', 'people.manage', 'semesters.manage', 'departments.manage',
    'courses.manage', 'sections.manage', 'registration.manage', 'timetable.manage', 'exams.manage',
    'finance.manage', 'finance.read', 'exams.read', 'calendar.read', 'notifications.read', 'messages.read', 'settings.read', 'requests.review.admin', 'notifications.manage', 'access.manage', 'gates.read',
    'settings.manage',
  ]),
};

const viewPermission: Record<string, string> = {
  Dashboard: 'dashboard.read', 'Student Portal': 'student-portal.read', Calendar: 'calendar.read', 'My Schedule': 'calendar.read', 'My Daily Schedule': 'calendar.read',
  'My Courses': 'courses.read', 'Course workspace': 'courses.read', 'Course registration': 'registration.read',
  Assignments: 'assignments.read', Grades: 'grades.read', Attendance: 'attendance.read',
  'My Student Groups': 'groups.read', Materials: 'materials.manage', Exams: 'exams.read',
  'Exam Schedule': 'exams.manage', Requests: 'requests.create', 'Student Requests': 'requests.review.admin',
  Finance: 'finance.read', Messages: 'messages.read', Announcements: 'announcements.read',
  Notifications: 'notifications.read', People: 'people.manage', 'Academic Semesters': 'semesters.manage',
  'Departments & Bylaws': 'departments.manage', 'Course Catalog & Study Plans': 'courses.manage',
  Sections: 'sections.manage', 'Course Registration': 'registration.manage', Timetable: 'timetable.manage',
  Reports: 'reports.read', 'Access Control': 'access.manage', Gates: 'gates.read',
  Settings: 'settings.read', 'System settings': 'settings.manage',
};

export function canViewDemoRole(role: DemoRole, view: string, apiPermissions?: readonly string[]): boolean {
  if (apiPermissions) {
    const permission = viewPermission[view];
    if (view === 'Course Registration') return role === 'student' ? apiPermissions.includes('registration.read') : apiPermissions.includes('registration.manage');
    if (view === 'Student Portal' && role !== 'student') return apiPermissions.includes('dashboard.read');
    if (view === 'Finance') return apiPermissions.includes('finance.read') || apiPermissions.includes('finance.manage');
    if (view === 'Exam Schedule') return apiPermissions.includes('exams.read') || apiPermissions.includes('exams.manage');
    const aliases: Record<string, string[]> = {
      Assignments: ['assignments.manage'], Grades: ['grades.manage'], Attendance: ['attendance.manage'],
      Announcements: ['announcements.manage'], Notifications: ['notifications.manage'], Settings: ['settings.manage'],
    };
    return Boolean(permission && (apiPermissions.includes(permission) || aliases[view]?.some((grant) => apiPermissions.includes(grant))));
  }
  const permissions = demoRolePermissions[role];
  if (role === 'doctor' && view === 'Assignments') return permissions.has('assignments.manage');
  if (role === 'doctor' && view === 'Grades') return permissions.has('grades.manage');
  if (role === 'doctor' && view === 'Attendance') return permissions.has('attendance.manage');
  if (role === 'admin' && view === 'Notifications') return permissions.has('notifications.manage');
  if (view === 'Student Portal' && role !== 'student') return permissions.has('dashboard.read');
  if (view === 'Course Registration') return role === 'student' ? permissions.has('registration.read') : role === 'admin' && permissions.has('registration.manage');
  if (view === 'Finance') return permissions.has('finance.read') || permissions.has('finance.manage');
  if (view === 'Exam Schedule') return permissions.has('exams.read') || permissions.has('exams.manage');
  const permission = viewPermission[view];
  return permission ? permissions.has(permission) : false;
}
