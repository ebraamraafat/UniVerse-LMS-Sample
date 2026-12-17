import { apiRequest, isApiConfigured } from './api';
import type {
  AcademicSemester, ApiPage, Assignment, AssignmentSubmission, AttendanceSession, AuthSession, Course,
  AttendanceCheckInRequest, AssignmentWriteRequest, CourseGrade, CourseRegistrationRequest,
  CurrentUserPermissions, EntityId, ExamSchedule, ExamScheduleWriteRequest, FeeStructure,
  FeeStructureWriteRequest, GateAccessLog, GradeApprovalRequest, ManualAttendanceEditRequest, NotificationContent,
  NotificationCreateRequest, NotificationRecipient, PermissionRecord, RolePermission, RoleRecord, Section, StudentAttendance,
  StudentEnrollment, StudentInvoice, StudentRequest, StudentRequestReview, StudyPlan, TimeSlot, TimeSlotWriteRequest,
  Department, Bylaw,
} from './models';

function mockSubmissionKey(userId = 'demo') { return `universe-preview-submissions:${userId}`; }

function readMockSubmissions(userId?: EntityId): AssignmentSubmission[] {
  try { return JSON.parse(localStorage.getItem(mockSubmissionKey(userId)) || '[]') as AssignmentSubmission[]; }
  catch { return []; }
}

function queryString(values: Record<string, string | number | undefined>): string {
  const query = new URLSearchParams();
  Object.entries(values).forEach(([key, value]) => { if (value !== undefined && value !== '') query.set(key, String(value)); });
  const encoded = query.toString();
  return encoded ? `?${encoded}` : '';
}

/** Typed read/write boundary for the planned ASP.NET Core REST API. */
export const universeApi = {
  signIn: (role: AuthSession['user']['role'], email: string, password: string) => apiRequest<AuthSession>('/api/v1/auth/login', { method: 'POST', body: JSON.stringify({ role, email, password }) }),
  currentSession: () => apiRequest<AuthSession>('/api/v1/auth/session'),
  signOut: () => apiRequest<void>('/api/v1/auth/logout', { method: 'POST' }),
  semesters: (page = 1, pageSize = 25) => apiRequest<ApiPage<AcademicSemester>>(`/api/v1/academic-semesters${queryString({ page, pageSize })}`),
  courses: (search?: string) => apiRequest<ApiPage<Course>>(`/api/v1/courses${queryString({ search })}`),
  departments: () => apiRequest<ApiPage<Department>>('/api/v1/departments'),
  bylaws: () => apiRequest<ApiPage<Bylaw>>('/api/v1/bylaws'),
  studyPlans: (semesterId: EntityId) => apiRequest<ApiPage<StudyPlan>>(`/api/v1/study-plans${queryString({ semesterId })}`),
  sections: (semesterId: EntityId, courseId?: EntityId) => apiRequest<ApiPage<Section>>(`/api/v1/sections${queryString({ semesterId, courseId })}`),
  enrollments: (semesterId: EntityId) => apiRequest<ApiPage<StudentEnrollment>>(`/api/v1/student-enrollments${queryString({ semesterId })}`),
  registerCourse: (request: CourseRegistrationRequest) => apiRequest<StudentEnrollment>('/api/v1/student-enrollments', { method: 'POST', body: JSON.stringify(request) }),
  assignments: (semesterId: EntityId, courseId?: EntityId) => apiRequest<ApiPage<Assignment>>(`/api/v1/assignments${queryString({ semesterId, courseId })}`),
  createAssignment: (request: AssignmentWriteRequest) => apiRequest<Assignment>('/api/v1/assignments', { method: 'POST', body: JSON.stringify(request) }),
  assignmentSubmissions: (assignmentId: EntityId, page = 1) => apiRequest<ApiPage<AssignmentSubmission>>(`/api/v1/assignments/${encodeURIComponent(assignmentId)}/submissions${queryString({ page })}`),
  attendanceSessions: (semesterId: EntityId, courseId?: EntityId) => apiRequest<ApiPage<AttendanceSession>>(`/api/v1/attendance/sessions${queryString({ semesterId, courseId })}`),
  attendance: (semesterId: EntityId, courseId?: EntityId) => apiRequest<ApiPage<StudentAttendance>>(`/api/v1/attendance${queryString({ semesterId, courseId })}`),
  checkIn: (request: AttendanceCheckInRequest) => apiRequest<StudentAttendance>(`/api/v1/attendance/sessions/${encodeURIComponent(request.sessionId)}/check-ins`, { method: 'POST', body: JSON.stringify({ rotatingQrToken: request.rotatingQrToken, locationProofToken: request.locationProofToken, faceVerificationToken: request.faceVerificationToken }) }),
  editAttendance: (request: ManualAttendanceEditRequest) => apiRequest<StudentAttendance>(`/api/v1/attendance/sessions/${encodeURIComponent(request.sessionId)}/records/${encodeURIComponent(request.studentId)}`, { method: 'PATCH', body: JSON.stringify({ attendanceStatus: request.attendanceStatus, editReason: request.editReason }) }),
  grades: (semesterId: EntityId, courseId?: EntityId) => apiRequest<ApiPage<CourseGrade>>(`/api/v1/grades${queryString({ semesterId, courseId })}`),
  approveGrade: (request: GradeApprovalRequest) => apiRequest<CourseGrade>('/api/v1/grades', { method: 'PUT', body: JSON.stringify(request) }),
  exams: (semesterId: EntityId, courseId?: EntityId) => apiRequest<ApiPage<ExamSchedule>>(`/api/v1/exam-schedule${queryString({ semesterId, courseId })}`),
  scheduleExamSitting: (request: ExamScheduleWriteRequest) => apiRequest<ExamSchedule>('/api/v1/exam-schedule', { method: 'POST', body: JSON.stringify(request) }),
  timetable: (semesterId: EntityId, courseId?: EntityId) => apiRequest<ApiPage<TimeSlot>>(`/api/v1/timetable${queryString({ semesterId, courseId })}`),
  createTimeSlot: (request: TimeSlotWriteRequest) => apiRequest<TimeSlot>('/api/v1/timetable', { method: 'POST', body: JSON.stringify(request) }),
  feeStructures: (semesterId: EntityId, deptId?: EntityId, level?: number) => apiRequest<ApiPage<FeeStructure>>(`/api/v1/finance/fee-structures${queryString({ semesterId, deptId, level })}`),
  createFeeStructure: (request: FeeStructureWriteRequest) => apiRequest<FeeStructure>('/api/v1/finance/fee-structures', { method: 'POST', body: JSON.stringify(request) }),
  invoices: (semesterId: EntityId) => apiRequest<ApiPage<StudentInvoice>>(`/api/v1/student-invoices${queryString({ semesterId })}`),
  requests: (page = 1) => apiRequest<ApiPage<StudentRequest>>(`/api/v1/student-requests${queryString({ page })}`),
  createRequest: (data: FormData) => apiRequest<StudentRequest>('/api/v1/student-requests', { method: 'POST', body: data }),
  reviewRequest: (requestId: EntityId, decision: StudentRequestReview) => apiRequest<StudentRequest>(`/api/v1/student-requests/${encodeURIComponent(requestId)}/review`, { method: 'PATCH', body: JSON.stringify(decision) }),
  notifications: (page = 1) => apiRequest<ApiPage<NotificationContent & { recipient: NotificationRecipient }>>(`/api/v1/notifications${queryString({ page })}`),
  createNotification: (request: NotificationCreateRequest) => apiRequest<NotificationContent>('/api/v1/notifications', { method: 'POST', body: JSON.stringify(request) }),
  markNotificationRead: (recipientId: EntityId) => apiRequest<NotificationRecipient>(`/api/v1/notification-recipients/${encodeURIComponent(recipientId)}/read`, { method: 'PATCH' }),
  permissions: () => apiRequest<CurrentUserPermissions>('/api/v1/me/permissions'),
  roles: () => apiRequest<ApiPage<RoleRecord>>('/api/v1/roles'),
  permissionCatalog: () => apiRequest<ApiPage<PermissionRecord>>('/api/v1/permissions'),
  rolePermissions: () => apiRequest<ApiPage<RolePermission>>('/api/v1/role-permissions'),
  gateAccessLogs: (page = 1) => apiRequest<ApiPage<GateAccessLog>>(`/api/v1/gates/access-logs${queryString({ page })}`),
};

export async function authenticateUser(
  role: 'student' | 'doctor' | 'admin',
  email: string,
  password: string,
  mockAuthenticate: (role: string, email: string, password: string) => { ok: boolean; user?: unknown },
) {
  if (isApiConfigured) return universeApi.signIn(role, email, password).then((session) => ({ ok: true, user: session.user }));
  return mockAuthenticate(role, email, password);
}

export async function restoreApiSession() {
  return (await universeApi.currentSession()).user;
}

export async function signOutApiSession() {
  if (isApiConfigured) await universeApi.signOut();
}

/** Loads read-only module records from the typed REST boundary for preview pages. */
export async function loadPlatformRecords(module: string, semesterId: EntityId | undefined, role: string): Promise<Record<string, unknown>[]> {
  switch (module) {
    case 'Academic Semesters': return (await universeApi.semesters()).items as unknown as Record<string, unknown>[];
    case 'Departments & Bylaws': {
      const [departments, bylaws] = await Promise.all([universeApi.departments(), universeApi.bylaws()]);
      return [...departments.items.map((item) => ({ recordType: 'Department', ...item })), ...bylaws.items.map((item) => ({ recordType: 'Bylaw', ...item }))];
    }
    case 'Course Catalog & Study Plans': {
      const [catalog, plans] = await Promise.all([universeApi.courses(), semesterId ? universeApi.studyPlans(semesterId) : Promise.resolve({ items: [] })]);
      return [...catalog.items.map((item) => ({ recordType: 'Global course', ...item })), ...plans.items.map((item) => ({ recordType: 'Study plan placement', ...item }))];
    }
    case 'Sections': return semesterId ? (await universeApi.sections(semesterId)).items as unknown as Record<string, unknown>[] : [];
    case 'Course Registration': return semesterId ? (await universeApi.enrollments(semesterId)).items as unknown as Record<string, unknown>[] : [];
    case 'Timetable': return semesterId ? (await universeApi.timetable(semesterId)).items as unknown as Record<string, unknown>[] : [];
    case 'Attendance': return semesterId ? (await universeApi.attendance(semesterId)).items as unknown as Record<string, unknown>[] : [];
    case 'Exam Schedule': case 'Exams': return semesterId ? (await universeApi.exams(semesterId)).items as unknown as Record<string, unknown>[] : [];
    case 'Grades': return semesterId ? (await universeApi.grades(semesterId)).items as unknown as Record<string, unknown>[] : [];
    case 'Finance': return semesterId ? (role === 'student' ? (await universeApi.invoices(semesterId)).items as unknown as Record<string, unknown>[] : (await universeApi.feeStructures(semesterId)).items as unknown as Record<string, unknown>[]) : [];
    case 'Requests': case 'Student Requests': return (await universeApi.requests()).items as unknown as Record<string, unknown>[];
    case 'Notifications': return (await universeApi.notifications()).items as unknown as Record<string, unknown>[];
    case 'Access Control': {
      const [roles, permissions, mappings] = await Promise.all([universeApi.roles(), universeApi.permissionCatalog(), universeApi.rolePermissions()]);
      return [...roles.items.map((item) => ({ recordType: 'Role', ...item })), ...permissions.items.map((item) => ({ recordType: 'Permission', ...item })), ...mappings.items.map((item) => ({ recordType: 'Role permission', ...item }))];
    }
    case 'Gates': return (await universeApi.gateAccessLogs()).items as unknown as Record<string, unknown>[];
    default: return [];
  }
}

/**
 * Replaceable assignment service. Preview submissions stay in the mock service;
 * configured deployments post multipart data to the ASP.NET Core API.
 */
export async function submitAssignment(
  assignmentId: EntityId,
  values: { attachment?: File | null; comments?: string; demoStudentId?: EntityId },
): Promise<{ submission: AssignmentSubmission; preview: boolean }> {
  if (isApiConfigured) {
    const body = new FormData();
    if (values.attachment) body.append('attachment', values.attachment);
    if (values.comments) body.append('comments', values.comments);
    const submission = await apiRequest<AssignmentSubmission>(
      `/api/v1/assignments/${encodeURIComponent(assignmentId)}/submissions`,
      { method: 'POST', body },
    );
    return { submission, preview: false };
  }

  const submission: AssignmentSubmission = {
    submissionId: `preview-${Date.now()}`,
    assignmentId,
    studentId: values.demoStudentId ?? 'preview-student',
    submittedAt: new Date().toISOString(),
    status: 'Submitted',
    attachmentUrl: null,
    comments: values.comments ?? null,
  };
  const records = readMockSubmissions(values.demoStudentId).filter((record) => record.assignmentId !== assignmentId);
  localStorage.setItem(mockSubmissionKey(values.demoStudentId), JSON.stringify([...records, submission]));
  return { submission, preview: true };
}

export function getMockSubmittedAssignmentIds(studentId?: EntityId): EntityId[] {
  return readMockSubmissions(studentId).map((record) => record.assignmentId);
}
