/**
 * Mock Authentication Database
 * Isolated credentials source for local match testing and ERP backend calculations
 */
export const MockUsers = {
  student: {
    id: 1,
    role: "student",
    academicYearId: 1,
    academicYearName: "2026-2027",
    rollNumber: "2400123",
    studentName: "Rahul Kumar",
    name: "Rahul Kumar",
    displayName: "Rahul Kumar",
    details: {
      class: "Class 6-A",
      division: "Alpha Division",
      attendance: 94.2,
      attendanceDetails: {
        percentage: 94.2,
        presentDays: 113,
        absentDays: 5,
        lateEntries: 2,
        workingDays: 120
      },
      feeDetails: {
        outstandingAmount: 12500,
        dueDate: "2026-06-15",
        lastPaymentDate: "2026-04-10"
      },
      leaveDetails: {
        applied: 4,
        approved: 3,
        rejected: 1,
        balance: 12
      },
      performanceDetails: {
        schoolRank: 12,
        classRank: 3,
        totalStudents: 486,
        points: {
          cs: 50,
          charity: 90,
          selfControl: 90,
          compassion: 60
        }
      }
    }
  },
  studentFallback: {
    id: 1,
    role: "student",
    academicYearId: 1,
    academicYearName: "2026-2027",
    rollNumber: "INX-2026-89",
    studentName: "Alexander Vance",
    name: "Alexander Vance",
    displayName: "Alexander Vance",
    details: {
      class: "Class 12-A",
      division: "Alpha Division",
      attendance: 92.5,
      attendanceDetails: {
        percentage: 92.5,
        presentDays: 111,
        absentDays: 7,
        lateEntries: 2,
        workingDays: 120
      },
      feeDetails: {
        outstandingAmount: 8500,
        dueDate: "2026-06-20",
        lastPaymentDate: "2026-04-05"
      },
      leaveDetails: {
        applied: 6,
        approved: 5,
        rejected: 1,
        balance: 10
      },
      performanceDetails: {
        schoolRank: 4,
        classRank: 2,
        totalStudents: 486,
        points: {
          cs: 85,
          charity: 95,
          selfControl: 80,
          compassion: 90
        }
      }
    }
  },
  teacher: {
    id: 2,
    role: "teacher",
    teacherName: "Anitha Sharma",
    name: "Mrs. Anitha Sharma",
    password: "teacher123",
    assignedClass: "6th",
    displayName: "Mrs. Anitha Sharma",
    details: {
      subject: "Science & Mathematics",
      teacherId: "TCH-604",
      attendance: 98.0
    }
  },
  admin: {
    id: 3,
    role: "admin",
    adminName: "Admin",
    name: "Administrator",
    password: "admin123",
    displayName: "Administrator",
    details: {
      level: "Main Branch Admin",
      officeId: "ADM-102"
    }
  },
  superadmin: {
    id: 4,
    role: "superadmin",
    username: "SuperAdmin",
    name: "Super Administrator",
    password: "super123",
    displayName: "Super Administrator",
    details: {
      scope: "All Branch Operations",
      officeId: "SAD-001"
    }
  }
};
