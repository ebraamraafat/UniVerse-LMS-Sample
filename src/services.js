// Replace this mock adapter with API calls when connecting a university database.
// Keep UI components consuming these stable shapes rather than reading storage directly.
export const users = [
  { id:'10428', role:'student', email:'ahmed.mostafa@universe.edu', password:'universe123', name:'Ahmed Mostafa', firstName:'Ahmed', initials:'AM', title:'Computer Engineering · Year 3', department:'Computer Engineering' },
  { id:'00817', role:'doctor', email:'dr.hany@universe.edu', password:'universe123', name:'Dr. Hany Abdelrahman', firstName:'Hany', initials:'HA', title:'Faculty · Computer Engineering', department:'Computer Engineering' },
  { id:'00001', role:'admin', email:'admin@universe.edu', password:'universe123', name:'Mahmoud Ibrahim', firstName:'Mahmoud', initials:'MI', title:'Institution Administrator', department:'Administration' },
];
export const getUser = (id) => users.find(u=>u.id===id) || users[0];
export function authenticate(role,email,password) { const user=users.find(u=>u.role===role && u.email.toLowerCase()===email.toLowerCase() && u.password===password); return user?{ok:true,user}:{ok:false}; }
export const courses = [
 {
  "id": "cs401",
  "code": "CMPn335",
  "title": "Operating Systems",
  "department": "Computer Engineering",
  "instructor": "Dr. Hany Abdelrahman",
  "instructorInitials": "HA",
  "progress": 68,
  "description": "Operating Systems for Computer Engineering students: lectures, sections, labs and assessments for this semester."
 },
 {
  "id": "cs302",
  "code": "CMPn323",
  "title": "Data Base Management",
  "department": "Computer Engineering",
  "instructor": "Dr. Mona El-Sayed",
  "instructorInitials": "ME",
  "progress": 45,
  "description": "Data Base Management for Computer Engineering students: lectures, sections, labs and assessments for this semester."
 },
 {
  "id": "stat210",
  "code": "CMPn324",
  "title": "Data Transmission & Computer Networks",
  "department": "Computer Engineering",
  "instructor": "Dr. Tarek Fathy",
  "instructorInitials": "TF",
  "progress": 82,
  "description": "Data Transmission & Computer Networks for Computer Engineering students: lectures, sections, labs and assessments for this semester."
 },
 {
  "id": "cs101",
  "code": "CMPn321",
  "title": "Computer Architecture",
  "department": "Computer Engineering",
  "instructor": "Dr. Sherif Kamal",
  "instructorInitials": "SK",
  "progress": 74,
  "description": "Computer Architecture for Computer Engineering students: lectures, sections, labs and assessments for this semester."
 },
 {
  "id": "econ250",
  "code": "CMPn326",
  "title": "Logic Design 2",
  "department": "Computer Engineering",
  "instructor": "Dr. Dina Ashraf",
  "instructorInitials": "DA",
  "progress": 38,
  "description": "Logic Design 2 for Computer Engineering students: lectures, sections, labs and assessments for this semester."
 },
 {
  "id": "eng205",
  "code": "CMPn332",
  "title": "Digital Image Processing",
  "department": "Computer Engineering",
  "instructor": "Dr. Khaled Nabil",
  "instructorInitials": "KN",
  "progress": 91,
  "description": "Digital Image Processing for Computer Engineering students: lectures, sections, labs and assessments for this semester."
 }
];
// Sample due dates are relative to today so the preview always has near and late items.
const inDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return { dueIn: n, due: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }; };
export const tasks = [
  {id:'a1',title:'Process Scheduling Sheet',course:'CMPn335 · Operating Systems',type:'Assignment',...inDays(2),time:'11:59 PM',urgent:true},
  {id:'a2',title:'SQL Joins Quiz',course:'CMPn323 · Data Base Management',type:'Quiz',...inDays(1),time:'9:00 AM',urgent:true},
  {id:'a3',title:'Subnetting Lab Report',course:'CMPn324 · Computer Networks',type:'Lab',...inDays(8),time:'11:59 PM',urgent:false},
  {id:'a4',title:'Midterm Exam',course:'CMPn335 · Operating Systems',type:'Exam',...inDays(12),time:'10:00 AM',urgent:false},
  {id:'a5',title:'Logic Design Sheet 3',course:'CMPn326 · Logic Design 2',type:'Assignment',...inDays(-2),time:'11:59 PM',urgent:true},
];
export const alerts = [
  {id:'al1',title:'Assignment due in 2 days',description:'Process Scheduling Sheet · CMPn335',urgent:true,tone:'alert-amber',icon:'calendar',action:'Assignments',actionLabel:'View assignment'},
  {id:'al2',title:'Attendance needs attention',description:'You have 2 absences in Data Base Management.',urgent:true,tone:'alert-rose',icon:'alert',action:'Attendance',actionLabel:'Check attendance'},
];
export const schedule = [
  {id:'s1',time:'10:00',title:'Operating Systems',location:'Room 304',code:'CMPn335',tone:'brown'},
  {id:'s2',time:'12:00',title:'Data Base Management',location:'Lecture Hall B',code:'CMPn323',tone:'lilac'},
  {id:'s3',time:'2:00',title:'Computer Networks',location:'Room 212',code:'CMPn324',tone:'sage'},
];
export const grades = [
  {code:'CMPn335',title:'Operating Systems',midterm:'18',coursework:'26',final:'43.5',total:'87.5',letter:'B+'},
  {code:'CMPn323',title:'Data Base Management',midterm:'19',coursework:'28',final:'46',total:'93',letter:'A'},
  {code:'CMPn324',title:'Computer Networks',midterm:'17',coursework:'27',final:'44',total:'88',letter:'B+'},
  {code:'CMPn321',title:'Introduction to Programming',midterm:'20',coursework:'29',final:'48',total:'97',letter:'A+'},
];
export const people = [
  {name:'Nourhan Adel',initials:'AM',email:'amira.m@universe.edu',role:'Student',department:'Computer Engineering',group:'Operating Systems · Section A'},
  {name:'Youssef Gamal',initials:'SK',email:'samir.k@universe.edu',role:'Student',department:'Computer Engineering',group:'Operating Systems · Section A'},
  {name:'Salma Hesham',initials:'YR',email:'yasmine.r@universe.edu',role:'Student',department:'Computer Engineering',group:'Data Base Management · Lab 2'},
  {name:'Eng. Mostafa Reda',initials:'OF',email:'omar.f@universe.edu',role:'Teaching Assistant',department:'Computer Engineering',group:'Operating Systems · Section B'},
];
export const messages = [
  {name:'Dr. Hany Abdelrahman',initials:'HA',subject:'Midterm review session',preview:'Hi Ahmed, I wanted to let you know we’ve added an extra review session this Thursday...',time:'10:32 AM',unread:true,group:'Computer Engineering · Instructor'},
  {name:'Nourhan Adel',initials:'AM',subject:'Study group this week?',preview:'Are you free to meet at the library on Wednesday? I think we could review the problem set.',time:'Yesterday',unread:true,group:'Operating Systems · Student'},
  {name:'Academic Advising',initials:'AA',subject:'Spring course planning',preview:'Your advising appointment is confirmed for next Monday at 2:30 PM.',time:'Oct 18',unread:false,group:'Student Services'},
  {name:'Youssef Gamal',initials:'SK',subject:'Notes from lecture',preview:'Here are the notes from today’s lecture, in case you missed anything.',time:'Oct 17',unread:false,group:'Data Base Management · Student'},
];
