export type EntityId = string;
export type StaffTitle = 'Doctor' | 'Teaching Assistant';
export type CourseType = 'Required' | 'Elective';
export type SessionType = 'Lecture' | 'Section' | 'Lab';
export type EnrollmentStatus = 'Pending' | 'Approved' | 'Rejected' | 'Dropped' | 'Failed' | 'Completed';
export type ExamType = 'Midterm' | 'Practical' | 'Final';
export type SubmissionStatus = 'Submitted' | 'Late' | 'Graded';

export interface Assignment {
  assignmentId: EntityId;
  courseId: EntityId;
  semesterId: EntityId;
  title: string;
  description?: string | null;
  dueAt: string;
  maximumScore?: string | null;
  allowsAttachment: boolean;
  /** Server may include the current student's latest submission in student-scoped responses. */
  mySubmission?: AssignmentSubmission | null;
}

export interface AssignmentSubmission {
  submissionId: EntityId;
  assignmentId: EntityId;
  studentId: EntityId;
  submittedAt: string;
  status: SubmissionStatus;
  attachmentUrl?: string | null;
  comments?: string | null;
}

export interface AssignmentWriteRequest {
  courseId: EntityId;
  semesterId: EntityId;
  title: string;
  description?: string;
  dueAt: string;
  maximumScore?: string;
  allowsAttachment: boolean;
}

export interface AcademicSemester {
  semesterId: EntityId;
  semesterCode: 'Fall' | 'Spring' | 'Summer';
  academicYear: string;
  startDate: string;
  endDate: string;
  regStartDate: string;
  registerEndDate: string;
}

/** A shared university course. Department placement belongs in StudyPlan. */
export interface Course {
  courseId: EntityId;
  courseCode: string;
  courseNameAr: string;
  courseNameEn: string;
  courseHour: number;
  description?: string;
  hasLab: boolean;
  isDeleted: boolean;
}

export interface Department {
  deptId: EntityId;
  deptCode: string;
  deptNameAr: string;
  deptNameEn: string;
}

export interface Bylaw {
  bylawId: EntityId;
  deptId: EntityId;
  implementationYear: number;
  retakeGradePolicy: string;
  maxImprovementAttempts: number;
}

export interface GateAccessLog {
  logId: EntityId;
  gateId: EntityId;
  studentId: EntityId;
  direction: string;
  scanMethod: string;
  accessDecision: string;
  denialReason?: string | null;
  scanTimestamp: string;
}

export interface RoleRecord {
  roleId: EntityId;
  roleName: string;
}

export interface PermissionRecord {
  permissionId: EntityId;
  permissionCode: string;
}

export interface StudyPlan {
  planId: EntityId;
  deptId: EntityId;
  bylawId: EntityId;
  courseId: EntityId;
  semesterId: EntityId;
  academicLevel: number;
  courseType: CourseType;
}

export interface Section {
  sectionId: EntityId;
  deptId: EntityId;
  bylawId: EntityId;
  semesterId: EntityId;
  academicLevel: number;
  sectionNumber: string;
  isOpen: boolean;
  maxCapacity: number;
}

export interface SectionCourse {
  sectionId: EntityId;
  courseId: EntityId;
}

export interface CourseRegistrationRequest {
  courseId: EntityId;
  sectionId: EntityId;
  enrollmentReason?: string | null;
}

export interface StudentEnrollment {
  enrollmentId: EntityId;
  studentId: EntityId;
  courseId: EntityId;
  sectionId: EntityId;
  enrollmentStatus: EnrollmentStatus;
  attemptNo: number;
  retakeOfEnrollmentId?: EntityId | null;
  enrollmentReason?: string | null;
}

export interface TimeSlot {
  timetableId: EntityId;
  courseId: EntityId;
  instructorId: EntityId;
  hallId: EntityId;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  sessionType: SessionType;
  slotNumber: number;
  recurrencePattern?: string | null;
  sectionIds: EntityId[];
}

export interface TimeSlotWriteRequest extends Omit<TimeSlot, 'timetableId'> {}

export interface AttendanceSession {
  sessionId: EntityId;
  timetableId: EntityId;
  actualHallId: EntityId;
  sessionDate: string;
  weekNumber: number;
  actualStartTime: string;
  actualEndTime: string;
  qrTokenHash?: string | null;
  qrExpiresAt?: string | null;
}

export interface StudentAttendance {
  sessionId: EntityId;
  studentId: EntityId;
  attendanceStatus: string;
  verificationMethod?: string | null;
  verificationResult?: string | null;
  recordedAt?: string | null;
}

export interface GradeComponents {
  midterm: number;
  doctor: number;
  ta: number;
  finalExam: number;
  lab?: number | null;
}

/** Total score is calculated from the applicable lab/no-lab component model. */
export interface CourseGrade {
  enrollmentId: EntityId;
  courseId: EntityId;
  semesterId: EntityId;
  components: GradeComponents;
  totalScore: string;
  letterGrade?: string | null;
  gradePoint?: string | null;
  approvedByInstructorId?: EntityId | null;
}

export interface GradeApprovalRequest {
  enrollmentId: EntityId;
  components: GradeComponents;
}

export interface AttendanceCheckInRequest {
  sessionId: EntityId;
  rotatingQrToken: string;
  locationProofToken: string;
  faceVerificationToken: string;
}

export interface ManualAttendanceEditRequest {
  sessionId: EntityId;
  studentId: EntityId;
  attendanceStatus: string;
  editReason: string;
}

export interface ExamSchedule {
  examId: EntityId;
  courseId: EntityId;
  semesterId: EntityId;
  hallId: EntityId;
  examType: ExamType;
  examDate: string;
  startTime: string;
  endTime: string;
}

export interface ExamScheduleWriteRequest extends Omit<ExamSchedule, 'examId'> {}

/** Fee_Structure is semester-based. There is intentionally no Academic_Year field here. */
export interface FeeStructure {
  feeStructureId: EntityId;
  semesterId: EntityId;
  deptId: EntityId;
  level: number;
  amount: string;
  currency: string;
  financialDeadline?: string | null;
  isActive: boolean;
}

export interface FeeStructureWriteRequest {
  semesterId: EntityId;
  deptId: EntityId;
  level: number;
  amount: string;
  currency: string;
  financialDeadline?: string | null;
  isActive: boolean;
}

export interface StudentInvoice {
  invoiceId: EntityId;
  studentId: EntityId;
  feeStructureId: EntityId;
  releasedByAdminId?: EntityId | null;
  registeredHours: string;
  totalAmount: string;
  isFinancialHold: boolean;
  isDeleted: boolean;
  createdAt: string;
}

export interface StudentRequest {
  requestId: EntityId;
  studentId: EntityId;
  courseId?: EntityId | null;
  requestTypeId: EntityId;
  reviewerType?: 'Instructor' | 'Admin';
  status?: string;
  reviewedByInstructorId?: EntityId | null;
  reviewedByAdminId?: EntityId | null;
  attachmentUrl?: string | null;
}

export interface StudentRequestReview {
  status: string;
  reviewNote?: string;
}

export interface NotificationContent {
  notificationId: EntityId;
  title: string;
  message: string;
  notificationType: string;
  createdByAdminId?: EntityId | null;
  createdByInstructorId?: EntityId | null;
  createdAt: string;
}

export interface NotificationCreateRequest {
  title: string;
  message: string;
  notificationType: string;
  studentIds?: EntityId[];
  instructorIds?: EntityId[];
  adminIds?: EntityId[];
}

export interface RolePermission {
  roleId: EntityId;
  roleName: string;
  permissionId: EntityId;
  permissionCode: string;
}

export interface CurrentUserPermissions {
  permissionCodes: string[];
}

export interface ApiPage<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
}

export interface AuthUser {
  id: EntityId;
  role: 'student' | 'doctor' | 'admin';
  email: string;
  name: string;
  firstName: string;
  initials: string;
  title: string;
  department: string;
}

export interface AuthSession {
  user: AuthUser;
}

export interface NotificationRecipient {
  notificationRecipientId: EntityId;
  notificationId: EntityId;
  studentId?: EntityId | null;
  instructorId?: EntityId | null;
  adminId?: EntityId | null;
  isRead: boolean;
  readAt?: string | null;
}
