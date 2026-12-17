import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CalendarDays, Check, CircleAlert, Clock3, FileCheck2, FileText, GraduationCap, Layers3, LockKeyhole, MapPin, ShieldCheck, Users } from 'lucide-react';
import type { ReactNode } from 'react';
// @ts-ignore
import { demoRecords } from './demo.js';
import { isApiConfigured } from './platform/api';
import { loadPlatformRecords, universeApi } from './platform/services';

type PlatformModulePageProps = {
  module: string;
  onNotify: (message: string) => void;
  role: string;
};

const semesterScopedModules = new Set(['Course Catalog & Study Plans','Sections','Course Registration','Timetable','Attendance','Grades','Exam Schedule','Exams','Finance']);

type ModuleSpec = {
  eyebrow: string;
  title: string;
  subtitle: string;
  entity: string;
  purpose: string;
  fields: string[];
  rules: string[];
};

const specs: Record<string, ModuleSpec> = {
  'Academic Semesters': {
    eyebrow: 'ACADEMIC STRUCTURE', title: 'Academic semesters',
    subtitle: 'Manage the university calendar as a first-class academic record.', entity: 'Academic_Semester',
    purpose: 'Each semester has a stable Semester_ID used by study plans, sections, results, exams, and fee rates.',
    fields: ['Semester_ID', 'Semester_Code', 'Academic_Year', 'Start_Date', 'End_Date', 'Reg_Start_Date', 'Register_End_Date'],
    rules: ['Fall, Spring, and Summer are semester codes.', 'Registration dates belong to the semester record.', 'Do not replace Semester_ID with Academic_Year in transactional records.'],
  },
  'Departments & Bylaws': {
    eyebrow: 'ACADEMIC STRUCTURE', title: 'Departments & bylaws',
    subtitle: 'Keep academic organization and policy versions configurable.', entity: 'Department · Bylaws · Bylaw_Hour_Rules · Grading_Scale',
    purpose: 'The approved structure has General for Level 0 and six specialization departments for Levels 1–4. Official department names are not loaded yet.',
    fields: ['Dept_ID', 'Dept_Code', 'Dept_Name_Ar', 'Dept_Name_En', 'Bylaw_ID', 'Implementation_Year', 'Retake_Grade_Policy', 'Max_Improvement_Attempts'],
    rules: ['Use the applicable bylaw for credit limits, warning thresholds, grading, retakes, and grade improvement.', 'Do not invent department names, grade boundaries, or GPA values.', 'Academic level is derived from a student’s academic history.'],
  },
  'Course Catalog & Study Plans': {
    eyebrow: 'CURRICULUM', title: 'Course catalog & study plans',
    subtitle: 'Maintain shared courses once, then place them in each curriculum.', entity: 'Courses · Study_Plan · Prerequisite · Group_Alt',
    purpose: 'Courses is the global catalog. Department, bylaw, semester, level, and required/elective placement live in Study_Plan.',
    fields: ['Courses: Course_ID, Course_Code, Course_Name_Ar, Course_Name_En, Course_Hour, Has_Lab', 'Study_Plan: Dept_ID, Bylaw_ID, Course_ID, Semester_ID, Academic_Level, Course_Type', 'Prerequisite: Course_ID, Prerequisite_Course_ID', 'Group_Alt: Plan_ID, Alternative_Plan_ID'],
    rules: ['Do not add Dept_ID to Courses.', 'All prerequisite rows for a course must be passed.', 'Alternative plans must share department, bylaw, semester, and level; prevent self-links and duplicates.'],
  },
  Sections: {
    eyebrow: 'COURSE DELIVERY', title: 'Sections',
    subtitle: 'Organize course offerings for a semester without assigning students to a permanent home section.', entity: 'Sections · Section_Courses',
    purpose: 'A section is scoped to a department, bylaw, academic semester, and level. Section_Courses connects each section to its offered courses.',
    fields: ['Section_ID', 'Dept_ID', 'Bylaw_ID', 'Semester_ID', 'Academic_Level', 'Section_Number', 'Is_Open', 'Max_Capacity', 'Section_Courses (Section_ID, Course_ID)'],
    rules: ['Section_Courses uses the composite key (Section_ID, Course_ID).', 'A student can take different courses through different sections.', 'Do not create or use Student_Section.'],
  },
  'Course Registration': {
    eyebrow: 'ENROLLMENT', title: 'Course registration',
    subtitle: 'Register students in courses individually and preserve each attempt.', entity: 'Student_Enrollment',
    purpose: 'Each enrollment connects Student_ID, Course_ID, and Section_ID. The student may register in different sections during one semester.',
    fields: ['Student_ID', 'Course_ID', 'Section_ID', 'Enrollment_Status', 'Attempt_No', 'Retake_Of_Enrollment_ID', 'Enrollment_Reason'],
    rules: ['Section_ID + Course_ID must reference Section_Courses.', 'Validate eligibility, prerequisites, credit limits, section capacity, duplicates, timetable conflicts, and retake rules on the API/database.', 'Keep rejected, dropped, failed, and previous attempts as history; never replace an attempt.'],
  },
  'Timetable': {
    eyebrow: 'COURSE DELIVERY', title: 'Timetable',
    subtitle: 'Schedule teaching events once and connect every participating section.', entity: 'TimeSlot · TimeSlot_Sections',
    purpose: 'A TimeSlot describes one event and has no Section_ID. TimeSlot_Sections connects it to one or more sections.',
    fields: ['Timetable_ID', 'Course_ID', 'Instructor_ID', 'Hall_ID', 'Day_Of_Week', 'Start_Time', 'End_Time', 'Session_Type', 'Slot_Number', 'Recurrence_Pattern'],
    rules: ['Shared lectures remain one TimeSlot linked to multiple sections.', 'Independent section and lab meetings are separate events.', 'Prevent instructor, hall, student, and section conflicts; online sessions are outside the approved scope.'],
  },
  Attendance: {
    eyebrow: 'ACADEMIC OPERATIONS', title: 'Attendance',
    subtitle: 'Record attendance against actual occurrences of scheduled teaching events.', entity: 'Attendance_Session · Student_Attendance · Attendance_Edit_Audit · Attendance_Warning',
    purpose: 'Attendance_Session is tied to TimeSlot and records the actual session, hall, date, time, and rotating QR token hash.',
    fields: ['Session_ID', 'Timetable_ID', 'Actual_Hall_ID', 'Session_Date', 'QR_Token_Hash', 'QR_Expires_At', 'Attendance_Status', 'Verification_Method'],
    rules: ['QR tokens rotate every 10 seconds; attendance opens during the final 10 minutes.', 'Location and face verification are both required. A failed verification is recorded and cannot be retried.', 'Manual edits require a reason and audit row; warning thresholds come from the applicable bylaw.'],
  },
  Grades: {
    eyebrow: 'ACADEMIC RECORDS', title: 'Grades & GPA',
    subtitle: 'Calculate grades from course-specific components and the applicable bylaw.', entity: 'Student_Enrollment · Grading_Scale · Semester_Result',
    purpose: 'Total_Score is derived from stored components. The doctor responsible for a course approves final grades.',
    fields: ['With lab: Midterm 20 · Doctor 10 · TA 10 · Lab 20 · Final 40', 'Without lab: Midterm 20 · Doctor 20 · TA 20 · Final 40', 'Semester_Result stores approved semester and cumulative GPA/hour snapshots.'],
    rules: ['A missing exam results in F; no make-up or incomplete grade state.', 'Retakes create a new enrollment attempt; after a failed attempt, the GPA grade is capped at B.', 'Grade improvement is for C or D only; attempt limits and grade-point mapping come from the applicable bylaw.'],
  },
  Exams: {
    eyebrow: 'ASSESSMENT', title: 'Exam schedule',
    subtitle: 'Schedule exam sittings using one row for each course, time, and hall.', entity: 'Exam_Schedule',
    purpose: 'The same exam type, course, date, and time can have multiple rows when students sit in different halls.',
    fields: ['Exam_ID', 'Course_ID', 'Semester_ID', 'Hall_ID', 'Exam_Type', 'Exam_Date', 'Start_Time', 'End_Time'],
    rules: ['Exam types are Midterm, Practical, and Final.', 'Practical is allowed only when Courses.Has_Lab is true.', 'There are no Exam_Halls or Exam_Hall_Students tables in the approved baseline.'],
  },
  Finance: {
    eyebrow: 'FINANCIAL MANAGEMENT', title: 'Semester fees & invoices',
    subtitle: 'Configure fee rates by semester, department, and academic level.', entity: 'Fee_Structure · Student_Invoices · Payments',
    purpose: 'The active fee model uses Semester_ID. Each invoice snapshots registered hours and the total amount at issuance.',
    fields: ['Fee_Structure_ID', 'Semester_ID', 'Dept_ID', 'Level', 'Amount per credit hour', 'Currency', 'Financial_Deadline', 'Is_Active'],
    rules: ['Unique (Semester_ID, Dept_ID, Level).', 'Each semester has 25 rates: General Level 0 plus six departments × Levels 1–4.', 'Do not invent prices. Invoice = registered hours × applicable semester rate; payment is in full, with no installments, automatic discounts, or late fees.'],
  },
  Requests: {
    eyebrow: 'STUDENT SERVICES', title: 'Student requests',
    subtitle: 'Route requests according to their configured request type and reviewer.', entity: 'Request_Types · Student_Requests',
    purpose: 'A request may be linked to a course, and the baseline supports one optional attachment.',
    fields: ['Request_ID', 'Student_ID', 'Course_ID (optional)', 'Request_Type_ID', 'Reviewer_Type', 'Reviewed_By_Instructor_ID', 'Reviewed_By_Admin_ID', 'Attachment_URL'],
    rules: ['Reviewer_Type is Instructor or Admin.', 'A completed review populates only the matching reviewer foreign key.', 'Do not add multiple attachments without approval.'],
  },
  Notifications: {
    eyebrow: 'COMMUNICATIONS', title: 'Notifications',
    subtitle: 'Store notification content once and track delivery separately for each recipient.', entity: 'Notifications · Notification_Recipients',
    purpose: 'One notification can be delivered to many students, instructors, or admins.',
    fields: ['Notifications: Title, Message, Notification_Type, Created_By_Admin_ID or Created_By_Instructor_ID', 'Notification_Recipients: Notification_ID, one recipient ID, Is_Read, Read_At'],
    rules: ['Exactly one sender identity is populated.', 'Each recipient row has exactly one recipient identity.', 'Read status belongs to the recipient row, not the shared notification.'],
  },
  'Access Control': {
    eyebrow: 'SECURITY', title: 'Roles & permissions',
    subtitle: 'Manage authorization through the approved role-permission mapping.', entity: 'Roles · Permissions · Role_Permissions',
    purpose: 'Access is assigned through Role_Permissions and enforced by authorization policies on the API.',
    fields: ['Role_ID', 'Role_Name', 'Permission_ID', 'Permission_Code', 'Role_Permissions (Role_ID, Permission_ID)'],
    rules: ['Do not scatter role-specific permission decisions across UI components.', 'The browser may hide unavailable actions for usability, but the API remains authoritative.', 'This preview uses demo-only permissions until the API is connected.'],
  },
  Gates: {
    eyebrow: 'CAMPUS ACCESS', title: 'Gates & access logs',
    subtitle: 'Review student access events recorded at campus gates.', entity: 'Gates · Gate_Access_Logs',
    purpose: 'The approved scope records student access only.',
    fields: ['Gate_ID', 'Gate_Name', 'Location', 'Log_ID', 'Student_ID', 'Direction', 'Scan_Method', 'Access_Decision', 'Denial_Reason', 'Scan_Timestamp'],
    rules: ['Do not add access-log actor types beyond Student without approval.', 'Access decisions and denial reasons should be retained for audit.'],
  },
};

specs['Exam Schedule'] = specs.Exams;

function DataCard({ title, children, icon }: { title: string; children: ReactNode; icon: ReactNode }) {
  return <section className="panel platform-card"><div className="platform-card-title"><span className="card-icon">{icon}</span><h2>{title}</h2></div>{children}</section>;
}

function recordTitle(record: Record<string, unknown>, index: number): string {
  const keys = ['title','courseNameEn','deptNameEn','semesterCode','courseCode','roleName','permissionCode','gateName','requestId','invoiceId','assignmentId'];
  for (const key of keys) if (typeof record[key] === 'string' && record[key]) return String(record[key]);
  return String(record.recordType ?? record.sectionId ?? record.examId ?? record.feeStructureId ?? `Record ${index + 1}`);
}

function recordDetails(record: Record<string, unknown>) {
  return Object.entries(record).filter(([key, value]) => key !== 'recordType' && typeof value !== 'object' && value !== undefined && value !== null).slice(0, 4);
}

export default function PlatformModulePage({ module, onNotify, role }: PlatformModulePageProps) {
  const spec = specs[module];
  const [query, setQuery] = useState('');
  const [semesters, setSemesters] = useState<{semesterId:string;semesterCode:string;academicYear:string}[]>([]);
  const [semesterId, setSemesterId] = useState('');
  const [semesterState, setSemesterState] = useState(isApiConfigured && semesterScopedModules.has(module) ? 'loading' : 'ready');
  const [records, setRecords] = useState<Record<string, unknown>[]>([]);
  const [recordState, setRecordState] = useState(isApiConfigured ? 'loading' : 'preview');
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);
  const fields = useMemo(() => spec?.fields.filter((field) => field.toLowerCase().includes(query.toLowerCase())) ?? [], [spec, query]);

  useEffect(() => {
    if (!isApiConfigured || !semesterScopedModules.has(module)) { setSemesterState('ready'); return; }
    let active = true;
    setSemesterState('loading'); setSemesterId(''); setQuery(''); setError('');
    universeApi.semesters().then((page) => {
      if (!active) return;
      setSemesters(page.items);
      setSemesterId((current) => current && page.items.some((semester) => semester.semesterId === current) ? current : page.items[0]?.semesterId ?? '');
      setSemesterState(page.items.length ? 'ready' : 'empty');
    }).catch((cause: unknown) => {
      if (active) { setError(cause instanceof Error ? cause.message : 'Could not load semesters.'); setSemesterState('error'); }
    });
    return () => { active = false; };
  }, [module, reload]);

  useEffect(() => {
    if (!isApiConfigured) { const demo = (demoRecords as Record<string, any[]>)[module] ?? []; setRecords(demo as any); setRecordState(demo.length ? 'loaded' : 'preview'); return; }
    if (semesterScopedModules.has(module) && !semesterId) {
      setRecordState(semesterState === 'loading' ? 'loading' : 'empty');
      return;
    }
    let active = true;
    setRecordState('loading'); setError('');
    loadPlatformRecords(module, semesterId || undefined, role).then((items) => {
      if (active) { setRecords(items); setRecordState(items.length ? 'loaded' : 'empty'); }
    }).catch((cause: unknown) => {
      if (active) { setError(cause instanceof Error ? cause.message : 'Could not load records.'); setRecordState('error'); }
    });
    return () => { active = false; };
  }, [module, role, semesterId, semesterState, reload]);

  if (!spec) return null;
  const showSemesterSelect = isApiConfigured && semesterScopedModules.has(module);

  if (module === 'Finance' && !isApiConfigured) {
    const rows = [['INV-1041', 'Fall 2026/2027 tuition · 1st installment', '8,000', '15 Sep 2026', 'Paid'], ['INV-1187', 'Fall 2026/2027 tuition · 2nd installment', '7,000', '15 Nov 2026', 'Paid'], ['INV-1250', 'Lab fees', '1,200', '24 Dec 2026', 'Due'], ['INV-1302', 'Spring 2026/2027 tuition · 1st installment', '8,000', '1 Feb 2027', 'Upcoming']];
    return <>
      <div className="page-heading"><div><h1>{spec.title}</h1><p>Sample invoices in EGP for preview only.</p></div></div>
      <div className="stats-grid">{[['Total', '24,200 EGP'], ['Paid', '15,000 EGP'], ['Due now', '1,200 EGP'], ['Upcoming', '8,000 EGP']].map(([label, value]) => <div className="stat-card panel" key={label}><span className="stat-label">{label}</span><div className="stat-value">{value}</div></div>)}</div>
      <section className="panel finance-table"><div className="table-wrap"><table className="data-table"><thead><tr><th>INVOICE</th><th>DESCRIPTION</th><th>AMOUNT (EGP)</th><th>DUE DATE</th><th>STATUS</th></tr></thead><tbody>{rows.map((r) => <tr key={r[0]}>{r.map((cell, k) => <td key={k}>{k === 4 ? <span className={`status-pill ${cell === 'Paid' ? 'status-open' : 'status-due'}`}>{cell}</span> : cell}</td>)}</tr>)}</tbody></table></div></section>
    </>;
  }

  return <>
    <div className="page-heading"><div><div className="eyebrow">{spec.eyebrow}</div><h1>{spec.title}</h1><p>{spec.subtitle}</p></div></div>
    <div className="platform-mode-banner"><span className="platform-mode-icon"><LockKeyhole size={16}/></span><div><b>{isApiConfigured ? 'Connected to the configured API' : 'Preview mode · API not connected'}</b><p>{isApiConfigured ? 'This page reads records through the typed API adapter. Validation and permissions remain on the server.' : 'This page shows the approved data structure and rules. Connect the ASP.NET Core API to load or change university records.'}</p></div><span className="platform-state">{isApiConfigured ? 'API' : 'DEMO'}</span></div>
    <div className="platform-grid">
      <DataCard title="Data model" icon={<Layers3 size={17}/> }>
        <div className="platform-entity">{spec.entity}</div>
        <p className="platform-purpose">{spec.purpose}</p>
        <label className="platform-search"><span>Filter fields</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search approved fields" /></label>
        <div className="platform-fields">{fields.map((field) => <div className="platform-field" key={field}><FileText size={14}/><span>{field}</span></div>)}</div>
        {fields.length === 0 && <div className="platform-empty-small">No matching fields.</div>}
      </DataCard>
      <div className="platform-side-stack">
        <DataCard title="Approved rules" icon={<ShieldCheck size={17}/> }>
          <ul className="platform-rules">{spec.rules.map((rule) => <li key={rule}><Check size={14}/><span>{rule}</span></li>)}</ul>
        </DataCard>
        <DataCard title={isApiConfigured ? 'University records' : 'Live records'} icon={<BookOpen size={17}/> }>
          {showSemesterSelect && <label className="semester-select"><span>SEMESTER_ID</span><select value={semesterId} onChange={(event) => setSemesterId(event.target.value)} disabled={!semesters.length}><option value="">Select a semester</option>{semesters.map((semester) => <option key={semester.semesterId} value={semester.semesterId}>{semester.semesterCode} · {semester.academicYear}</option>)}</select></label>}
          {recordState === 'loading' && <div className="platform-empty-state"><span className="loading-pulse"><CircleAlert size={18}/></span><b>Loading records</b><p>Reading the selected data through the API.</p></div>}
          {recordState === 'error' && <div className="platform-empty-state"><span><CircleAlert size={19}/></span><b>Could not load records</b><p>{error}</p><button className="btn secondary" onClick={() => setReload((current) => current + 1)}>Try again</button></div>}
          {recordState === 'preview' && <div className="platform-empty-state"><span><CircleAlert size={19}/></span><b>No university records loaded</b><p>No real department names, rates, students, schedules, or policy values are invented in this preview.</p></div>}
          {recordState === 'empty' && <div className="platform-empty-state"><span><CircleAlert size={19}/></span><b>{semesterState === 'error' ? 'Could not load semesters' : semesterState === 'empty' && showSemesterSelect ? 'No semesters are configured' : 'No records found'}</b><p>{error || 'There are no records for this selection yet.'}</p><button className="btn secondary" onClick={() => setReload((current) => current + 1)}>Try again</button></div>}
          {recordState === 'loaded' && <div className="platform-record-list">{records.slice(0, 50).map((record, index) => <article className="platform-record" key={String(record.id ?? record.semesterId ?? record.sectionId ?? record.courseId ?? record.roleId ?? record.requestId ?? index)}><b>{recordTitle(record,index)}</b><small>{recordDetails(record).map(([key,value])=>`${key}: ${String(value)}`).join(' · ')}</small></article>)}</div>}
          {!isApiConfigured&&<button className="btn secondary platform-refresh" onClick={() => onNotify('Set VITE_API_BASE_URL to use the typed endpoint adapter.')}><ArrowRight size={14}/> API setup details</button>}
        </DataCard>
      </div>
    </div>
    {module === 'Finance' && <div className="platform-finance-note"><FileCheck2 size={17}/><div><b>Semester based fee keys</b><p>Rates are keyed by Semester_ID + Dept_ID + Level. Actual amounts stay unset until the university provides approved prices.</p></div></div>}
    {module === 'Timetable' && <div className="platform-finance-note"><CalendarDays size={17}/><div><b>Shared event model</b><p>One lecture event can connect to multiple sections. The UI will not duplicate the shared time slot.</p></div></div>}
    {(module === 'Exams' || module === 'Exam Schedule') && <div className="platform-finance-note"><MapPin size={17}/><div><b>Hall assignment model</b><p>Exam_Hall_Students is not part of the approved schema; seat assignment is not shown in this module.</p></div></div>}
    <div className="platform-footnote"><GraduationCap size={15}/> Business validation, authorization, transactions, and persistence belong to the ASP.NET Core API and SQL Server.</div>
  </>;
}
