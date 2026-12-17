// SAMPLE DATA ONLY - delete once the real API is connected.
export const demoPortal = {
 "courses": [
  {
   "courseId": "cs401",
   "courseCode": "CMPn335",
   "courseNameEn": "Operating Systems",
   "hasLab": true
  },
  {
   "courseId": "cs302",
   "courseCode": "CMPn323",
   "courseNameEn": "Data Base Management",
   "hasLab": true
  },
  {
   "courseId": "stat210",
   "courseCode": "CMPn324",
   "courseNameEn": "Data Transmission & Computer Networks",
   "hasLab": true
  },
  {
   "courseId": "cs101",
   "courseCode": "CMPn321",
   "courseNameEn": "Computer Architecture",
   "hasLab": true
  },
  {
   "courseId": "econ250",
   "courseCode": "CMPn326",
   "courseNameEn": "Logic Design 2",
   "hasLab": true
  },
  {
   "courseId": "eng205",
   "courseCode": "CMPn332",
   "courseNameEn": "Digital Image Processing",
   "hasLab": true
  }
 ],
 "grades": [
  {
   "enrollmentId": "g0",
   "courseId": "cs401",
   "components": {
    "midterm": 17,
    "doctor": 9,
    "ta": 9,
    "lab": 18,
    "finalExam": 34
   },
   "totalScore": 87
  },
  {
   "enrollmentId": "g1",
   "courseId": "cs302",
   "components": {
    "midterm": 19,
    "doctor": 9,
    "ta": 10,
    "lab": 19,
    "finalExam": 37
   },
   "totalScore": 94
  },
  {
   "enrollmentId": "g2",
   "courseId": "stat210",
   "components": {
    "midterm": 16,
    "doctor": 8,
    "ta": 9,
    "lab": 17,
    "finalExam": 33
   },
   "totalScore": 83
  },
  {
   "enrollmentId": "g3",
   "courseId": "cs101",
   "components": {
    "midterm": 18,
    "doctor": 9,
    "ta": 9,
    "lab": 18,
    "finalExam": 35
   },
   "totalScore": 89
  },
  {
   "enrollmentId": "g4",
   "courseId": "econ250",
   "components": {
    "midterm": 15,
    "doctor": 8,
    "ta": 8,
    "lab": 16,
    "finalExam": 30
   },
   "totalScore": 77
  },
  {
   "enrollmentId": "g5",
   "courseId": "eng205",
   "components": {
    "midterm": 18,
    "doctor": 10,
    "ta": 9,
    "lab": 19,
    "finalExam": 36
   },
   "totalScore": 92
  }
 ],
 "exams": [
  {
   "examId": "e0",
   "courseId": "cs401",
   "hallId": "Hall 1",
   "examType": "Final",
   "examDate": "2027-01-10",
   "startTime": "10:00",
   "endTime": "13:00"
  },
  {
   "examId": "e1",
   "courseId": "cs302",
   "hallId": "Hall 2",
   "examType": "Final",
   "examDate": "2027-01-13",
   "startTime": "10:00",
   "endTime": "13:00"
  },
  {
   "examId": "e2",
   "courseId": "stat210",
   "hallId": "Hall 3",
   "examType": "Final",
   "examDate": "2027-01-16",
   "startTime": "10:00",
   "endTime": "13:00"
  },
  {
   "examId": "e3",
   "courseId": "cs101",
   "hallId": "Hall 1",
   "examType": "Final",
   "examDate": "2027-01-19",
   "startTime": "10:00",
   "endTime": "13:00"
  },
  {
   "examId": "e4",
   "courseId": "econ250",
   "hallId": "Hall 2",
   "examType": "Final",
   "examDate": "2027-01-22",
   "startTime": "10:00",
   "endTime": "13:00"
  },
  {
   "examId": "e5",
   "courseId": "eng205",
   "hallId": "Hall 3",
   "examType": "Final",
   "examDate": "2027-01-25",
   "startTime": "10:00",
   "endTime": "13:00"
  }
 ]
};
export const demoEvents = [
 [
  "19 Sep 2026",
  "Fall semester starts"
 ],
 [
  "14 Nov 2026",
  "Midterm exams"
 ],
 [
  "10 Jan 2027",
  "Final exams start"
 ]
];
export const demoRecords = {
 "Academic Semesters": [
  {
   "id": "0",
   "title": "Fall 2026/2027",
   "status": "Active"
  },
  {
   "id": "1",
   "title": "Spring 2026/2027",
   "status": "Planned"
  }
 ],
 "Sections": [
  {
   "id": "0",
   "title": "CMPn335 \u00b7 Operating Systems",
   "section": "Section 1",
   "instructor": "Dr. Hany Abdelrahman"
  },
  {
   "id": "1",
   "title": "CMPn323 \u00b7 Data Base Management",
   "section": "Section 1",
   "instructor": "Dr. Mona El-Sayed"
  },
  {
   "id": "2",
   "title": "CMPn324 \u00b7 Data Transmission & Computer Networks",
   "section": "Section 1",
   "instructor": "Dr. Tarek Fathy"
  },
  {
   "id": "3",
   "title": "CMPn321 \u00b7 Computer Architecture",
   "section": "Section 1",
   "instructor": "Dr. Sherif Kamal"
  },
  {
   "id": "4",
   "title": "CMPn326 \u00b7 Logic Design 2",
   "section": "Section 1",
   "instructor": "Dr. Dina Ashraf"
  },
  {
   "id": "5",
   "title": "CMPn332 \u00b7 Digital Image Processing",
   "section": "Section 1",
   "instructor": "Dr. Khaled Nabil"
  }
 ],
 "Course Registration": [
  {
   "id": "0",
   "title": "CMPn335 \u00b7 Operating Systems",
   "creditHours": 3,
   "status": "Approved"
  },
  {
   "id": "1",
   "title": "CMPn323 \u00b7 Data Base Management",
   "creditHours": 3,
   "status": "Approved"
  },
  {
   "id": "2",
   "title": "CMPn324 \u00b7 Data Transmission & Computer Networks",
   "creditHours": 3,
   "status": "Approved"
  },
  {
   "id": "3",
   "title": "CMPn321 \u00b7 Computer Architecture",
   "creditHours": 3,
   "status": "Approved"
  },
  {
   "id": "4",
   "title": "CMPn326 \u00b7 Logic Design 2",
   "creditHours": 3,
   "status": "Approved"
  },
  {
   "id": "5",
   "title": "CMPn332 \u00b7 Digital Image Processing",
   "creditHours": 3,
   "status": "Approved"
  }
 ],
 "Timetable": [
  {
   "id": "0",
   "title": "Operating Systems",
   "day": "Saturday",
   "time": "09:00 - 11:00",
   "room": "Hall 1"
  },
  {
   "id": "1",
   "title": "Data Base Management",
   "day": "Sunday",
   "time": "09:00 - 11:00",
   "room": "Hall 2"
  },
  {
   "id": "2",
   "title": "Data Transmission & Computer Networks",
   "day": "Monday",
   "time": "09:00 - 11:00",
   "room": "Hall 3"
  },
  {
   "id": "3",
   "title": "Computer Architecture",
   "day": "Tuesday",
   "time": "09:00 - 11:00",
   "room": "Hall 1"
  },
  {
   "id": "4",
   "title": "Logic Design 2",
   "day": "Wednesday",
   "time": "09:00 - 11:00",
   "room": "Hall 2"
  },
  {
   "id": "5",
   "title": "Digital Image Processing",
   "day": "Thursday",
   "time": "09:00 - 11:00",
   "room": "Hall 3"
  }
 ],
 "Attendance": [
  {
   "id": "0",
   "title": "Operating Systems",
   "attended": 12,
   "missed": 0
  },
  {
   "id": "1",
   "title": "Data Base Management",
   "attended": 12,
   "missed": 1
  },
  {
   "id": "2",
   "title": "Data Transmission & Computer Networks",
   "attended": 12,
   "missed": 2
  },
  {
   "id": "3",
   "title": "Computer Architecture",
   "attended": 12,
   "missed": 0
  },
  {
   "id": "4",
   "title": "Logic Design 2",
   "attended": 12,
   "missed": 1
  },
  {
   "id": "5",
   "title": "Digital Image Processing",
   "attended": 12,
   "missed": 2
  }
 ],
 "Grades": [
  {
   "id": "0",
   "title": "Operating Systems",
   "total": 87
  },
  {
   "id": "1",
   "title": "Data Base Management",
   "total": 94
  },
  {
   "id": "2",
   "title": "Data Transmission & Computer Networks",
   "total": 83
  },
  {
   "id": "3",
   "title": "Computer Architecture",
   "total": 89
  },
  {
   "id": "4",
   "title": "Logic Design 2",
   "total": 77
  },
  {
   "id": "5",
   "title": "Digital Image Processing",
   "total": 92
  }
 ],
 "Exams": [
  {
   "id": "0",
   "title": "Operating Systems",
   "date": "2027-01-10",
   "hall": "Hall 1"
  },
  {
   "id": "1",
   "title": "Data Base Management",
   "date": "2027-01-13",
   "hall": "Hall 2"
  },
  {
   "id": "2",
   "title": "Data Transmission & Computer Networks",
   "date": "2027-01-16",
   "hall": "Hall 3"
  },
  {
   "id": "3",
   "title": "Computer Architecture",
   "date": "2027-01-19",
   "hall": "Hall 1"
  },
  {
   "id": "4",
   "title": "Logic Design 2",
   "date": "2027-01-22",
   "hall": "Hall 2"
  },
  {
   "id": "5",
   "title": "Digital Image Processing",
   "date": "2027-01-25",
   "hall": "Hall 3"
  }
 ],
 "Finance": [
  {
   "id": "0",
   "title": "Ahmed Mostafa \u00b7 Fall tuition",
   "amount": "15,000 EGP (sample)",
   "status": "Paid"
  },
  {
   "id": "1",
   "title": "Lab fees",
   "amount": "1,200 EGP (sample)",
   "status": "Due"
  }
 ],
 "Requests": [
  {
   "id": "0",
   "title": "Nourhan Adel \u00b7 Enrollment certificate",
   "status": "Pending"
  },
  {
   "id": "1",
   "title": "Youssef Gamal \u00b7 Exam grade review",
   "status": "Approved"
  }
 ],
 "Notifications": [
  {
   "id": "0",
   "title": "Midterm results published",
   "audience": "Computer Engineering"
  },
  {
   "id": "1",
   "title": "Registration opens next week",
   "audience": "All students"
  }
 ],
 "Access Control": [
  {
   "id": "0",
   "title": "Student",
   "access": "Own records"
  },
  {
   "id": "1",
   "title": "Doctor / TA",
   "access": "Assigned courses"
  },
  {
   "id": "2",
   "title": "Administrator",
   "access": "Full management"
  }
 ],
 "Gates": [
  {
   "id": "0",
   "title": "Main Gate \u00b7 Ahmed Mostafa",
   "time": "08:45",
   "status": "Entry"
  },
  {
   "id": "1",
   "title": "Engineering Gate \u00b7 Salma Hesham",
   "time": "09:05",
   "status": "Entry"
  }
 ]
};
