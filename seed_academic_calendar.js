// seed_academic_calendar.js
const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: 'postgres',
  database: 'school_erp'
});

const ACADEMIC_YEAR_ID = 'a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1';
const BRANCH_ID = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';
const BOARD_ID = '11111111-1111-1111-1111-111111111111'; // SSC

const eventsDataset = [
  // ==========================================
  // JUNE 2026
  // ==========================================
  { date: '2026-06-04', title: 'International Day of Innocent Children Victims of Aggression', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-06-05', title: 'World Environment Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-06-07', title: 'World Food Safety Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-06-08', title: 'World Ocean Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-06-12', title: 'School Reopening Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-06-13', title: 'Second Saturday', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-06-21', title: 'International Yoga Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-06-21', title: 'No Bag Day', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-06-26', title: 'PTM', type: 'PTM', visibility: 'STUDENT' },
  { date: '2026-06-26', title: 'SMC Meeting', type: 'SMC', visibility: 'ADMIN' },
  // Weekly events (DIKSHA Digital Content Usage on Thursdays)
  { date: '2026-06-04', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-06-11', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-06-18', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-06-25', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },

  // ==========================================
  // JULY 2026
  // ==========================================
  { date: '2026-07-04', title: 'No Bag Day', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-07-10', title: 'Mega Parent--Teacher Meeting', type: 'MEGA_PTM', visibility: 'STUDENT' },
  { date: '2026-07-11', title: 'World Population Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-07-18', title: 'No Bag Day', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-07-18', title: 'Cluster Meeting', type: 'CLUSTER', visibility: 'TEACHER' },
  { date: '2026-07-25', title: 'No Bag Day', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-07-28', title: 'World Hepatitis Day', type: 'OTHER', visibility: 'STUDENT' },
  // DIKSHA on Thursdays
  { date: '2026-07-02', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-07-09', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-07-16', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-07-23', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-07-30', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },

  // ==========================================
  // AUGUST 2026
  // ==========================================
  { date: '2026-08-01', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2026-08-03', endDate: '2026-08-07', title: 'FA-1 Examination', type: 'EXAM', visibility: 'STUDENT' },
  { date: '2026-08-03', title: 'National Friendship Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-08-06', title: 'Hiroshima Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-08-08', title: 'Second Saturday', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-08-12', title: 'International Youth Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-08-15', title: 'Independence Day', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-08-19', title: 'World Photography Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-08-21', title: 'Varalakshmi Vratham', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-08-22', title: 'PTM', type: 'PTM', visibility: 'STUDENT' },
  { date: '2026-08-22', title: 'Cluster Meeting', type: 'CLUSTER', visibility: 'TEACHER' },
  { date: '2026-08-22', title: 'SMC Meeting', type: 'SMC', visibility: 'ADMIN' },
  { date: '2026-08-22', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2026-08-25', title: 'Milad-un-Nabi', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-08-29', title: 'National Sports Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-08-29', title: 'Telugu Language Day', type: 'OTHER', visibility: 'STUDENT' },
  // DIKSHA on Thursdays
  { date: '2026-08-06', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-08-13', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-08-20', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-08-27', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },

  // ==========================================
  // SEPTEMBER 2026
  // ==========================================
  { date: '2026-09-04', title: 'Sri Krishnashtami', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-09-05', title: "Teachers' Day", type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-09-05', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2026-09-08', title: 'International Literacy Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-09-12', title: 'Second Saturday', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-09-14', title: 'Vinayaka Chavithi', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-09-14', title: 'Hindi Diwas', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-09-15', title: 'International Day of Democracy', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-09-16', title: 'Ozone Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-09-19', title: 'Cluster Meeting', type: 'CLUSTER', visibility: 'TEACHER' },
  { date: '2026-09-19', title: 'SMC Meeting', type: 'SMC', visibility: 'ADMIN' },
  { date: '2026-09-19', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2026-09-22', title: 'World Rivers Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-09-23', title: 'International Day of Sign Languages', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-09-26', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  // DIKSHA on Thursdays
  { date: '2026-09-03', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-09-10', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-09-17', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-09-24', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },

  // ==========================================
  // OCTOBER 2026
  // ==========================================
  { date: '2026-10-02', title: 'Gandhi Jayanthi', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-10-02', title: 'International Day of Non-Violence', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-10-03', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2026-10-04', title: 'World Animal Welfare Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-10-05', endDate: '2026-10-08', title: 'FA-2 Examination', type: 'EXAM', visibility: 'STUDENT' },
  { date: '2026-10-05', title: 'International Teachers\' Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-10-08', title: 'Indian Air Force Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-10-10', title: 'National Postal Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-10-11', title: 'International Day of the Girl Child', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-10-12', endDate: '2026-10-21', title: 'Dasara Vacation (General Schools)', type: 'VACATION', visibility: 'STUDENT', is_vacation: true },
  { date: '2026-10-15', endDate: '2026-10-21', title: 'Dasara Vacation (Christian Minority Schools)', type: 'VACATION', visibility: 'STUDENT', is_vacation: true },
  { date: '2026-10-16', title: 'World Food Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-10-22', title: 'School Reopens', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-10-24', title: 'PTM', type: 'PTM', visibility: 'STUDENT' },
  { date: '2026-10-24', title: 'Cluster Meeting', type: 'CLUSTER', visibility: 'TEACHER' },
  { date: '2026-10-24', title: 'SMC Meeting', type: 'SMC', visibility: 'ADMIN' },
  { date: '2026-10-31', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2026-10-31', title: 'National Unity Day', type: 'OTHER', visibility: 'STUDENT' },
  // DIKSHA on Thursdays
  { date: '2026-10-01', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-10-08', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-10-15', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-10-22', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-10-29', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },

  // ==========================================
  // NOVEMBER 2026
  // ==========================================
  { date: '2026-11-01', title: 'Andhra Pradesh Formation Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-11-07', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2026-11-07', title: 'National Cancer Awareness Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-11-08', title: 'Deepavali', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-11-09', endDate: '2026-11-20', title: 'SA-1 Examination', type: 'EXAM', visibility: 'STUDENT' },
  { date: '2026-11-11', title: 'National Education Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-11-14', title: 'Children\'s Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-11-14', title: 'Second Saturday', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-11-14', endDate: '2026-11-20', title: 'National Library Week', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-11-21', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2026-11-21', title: 'Cluster Meeting', type: 'CLUSTER', visibility: 'TEACHER' },
  { date: '2026-11-26', title: 'Constitution Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-11-28', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2026-11-28', title: 'SMC Meeting', type: 'SMC', visibility: 'ADMIN' },
  // DIKSHA on Thursdays
  { date: '2026-11-05', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-11-12', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-11-19', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-11-26', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },

  // ==========================================
  // DECEMBER 2026
  // ==========================================
  { date: '2026-12-01', title: 'World AIDS Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-12-03', title: 'International Day of Persons with Disabilities', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-12-04', title: 'Indian Navy Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-12-05', title: 'Mega PTM', type: 'MEGA_PTM', visibility: 'STUDENT' },
  { date: '2026-12-05', title: 'SMC Meeting', type: 'SMC', visibility: 'ADMIN' },
  { date: '2026-12-05', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2026-12-10', title: 'Human Rights Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-12-11', title: 'UNICEF Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-12-19', title: 'Cluster Meeting', type: 'CLUSTER', visibility: 'TEACHER' },
  { date: '2026-12-19', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2026-12-20', endDate: '2026-12-27', title: 'Christmas Vacation (Christian Minority Schools)', type: 'VACATION', visibility: 'STUDENT', is_vacation: true },
  { date: '2026-12-22', title: 'Mathematics Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-12-23', title: 'National Farmers Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-12-24', title: 'National Consumers Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2026-12-25', title: 'Christmas', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2026-12-26', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  // DIKSHA on Thursdays
  { date: '2026-12-03', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-12-10', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-12-17', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-12-24', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2026-12-31', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },

  // ==========================================
  // JANUARY 2027
  // ==========================================
  { date: '2027-01-02', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2027-01-04', endDate: '2027-01-07', title: 'FA-3 Examination', type: 'EXAM', visibility: 'STUDENT' },
  { date: '2027-01-11', endDate: '2027-01-17', title: 'Sankranthi Vacation', type: 'VACATION', visibility: 'STUDENT', is_vacation: true },
  { date: '2027-01-12', title: 'Swami Vivekananda Jayanti', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-01-12', title: 'National Youth Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-01-13', endDate: '2027-01-17', title: 'Sankranthi Vacation (Christian Minority Schools)', type: 'VACATION', visibility: 'STUDENT', is_vacation: true },
  { date: '2027-01-15', title: 'Army Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-01-23', title: 'PTM', type: 'PTM', visibility: 'STUDENT' },
  { date: '2027-01-23', title: 'Cluster Meeting', type: 'CLUSTER', visibility: 'TEACHER' },
  { date: '2027-01-23', title: 'SMC Meeting', type: 'SMC', visibility: 'ADMIN' },
  { date: '2027-01-23', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2027-01-23', title: 'Netaji Subhas Chandra Bose Jayanti', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-01-24', title: 'International Day of Education', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-01-26', title: 'Republic Day', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2027-01-27', title: 'School Annual Day', type: 'ANNUAL_DAY', visibility: 'STUDENT' },
  { date: '2027-01-30', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2027-01-30', title: 'Mahatma Gandhi Vardhanti', type: 'OTHER', visibility: 'STUDENT' },
  // DIKSHA on Thursdays
  { date: '2027-01-07', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2027-01-14', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2027-01-21', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2027-01-28', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },

  // ==========================================
  // FEBRUARY 2027
  // ==========================================
  { date: '2027-02-06', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2027-02-08', endDate: '2027-02-11', title: 'FA-4 Examination', type: 'EXAM', visibility: 'STUDENT', classes: [6, 7, 8, 9] },
  { date: '2027-02-08', endDate: '2027-02-18', title: 'Pre-Final Examination', type: 'EXAM', visibility: 'STUDENT', classes: [10] },
  { date: '2027-02-10', title: 'World Pulses Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-02-13', title: 'Second Saturday', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2027-02-20', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2027-02-20', title: 'Cluster Meeting', type: 'CLUSTER', visibility: 'TEACHER' },
  { date: '2027-02-20', title: 'World Day of Social Justice', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-02-21', title: 'International Mother Language Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-02-22', title: 'Uyyalawada Narasimha Reddy Jayanthi', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-02-24', endDate: '2027-03-09', title: 'Grand Test', type: 'EXAM', visibility: 'STUDENT', classes: [10] },
  { date: '2027-02-27', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2027-02-27', title: 'PTM', type: 'PTM', visibility: 'STUDENT' },
  { date: '2027-02-27', title: 'SMC Meeting', type: 'SMC', visibility: 'ADMIN' },
  { date: '2027-02-28', title: 'National Science Day', type: 'OTHER', visibility: 'STUDENT' },
  // DIKSHA on Thursdays
  { date: '2027-02-04', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2027-02-11', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2027-02-18', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2027-02-25', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },

  // ==========================================
  // MARCH 2027
  // ==========================================
  { date: '2027-03-03', title: 'World Wildlife Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-03-06', title: 'Maha Shivaratri', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2027-03-08', title: 'International Women\'s Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-03-10', title: 'Ramzan (Eid-ul-Fitr)', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2027-03-15', endDate: '2027-03-31', title: 'SSC Public Examinations (Class X) & SA-2 Examination (Class IX)', type: 'EXAM', visibility: 'STUDENT' },
  { date: '2027-03-15', title: 'World Consumer Rights Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-03-16', title: 'Potti Sriramulu Jayanthi', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-03-20', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2027-03-22', title: 'Holi', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2027-03-22', title: 'World Water Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-03-26', title: 'Good Friday', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2027-03-27', title: 'No Bag Day', type: 'NO_BAG_DAY', visibility: 'STUDENT' },
  { date: '2027-03-27', title: 'SMC Meeting', type: 'SMC', visibility: 'ADMIN' },
  { date: '2027-03-27', title: 'World Theatre Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-03-30', title: "National Doctors' Day", type: 'OTHER', visibility: 'STUDENT' },
  // DIKSHA on Thursdays
  { date: '2027-03-04', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2027-03-11', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2027-03-18', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2027-03-25', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },

  // ==========================================
  // APRIL 2027
  // ==========================================
  { date: '2027-04-02', title: 'World Autism Awareness Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-04-03', endDate: '2027-04-17', title: 'SA-2 Examination (Classes VI--VIII)', type: 'EXAM', visibility: 'STUDENT', classes: [6, 7, 8] },
  { date: '2027-04-05', title: 'Babu Jagjivan Ram Jayanthi', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2027-04-07', title: 'Ugadi', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2027-04-07', title: 'World Health Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-04-14', title: 'Dr. B. R. Ambedkar Jayanthi', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2027-04-15', title: 'Sri Rama Navami', type: 'HOLIDAY', visibility: 'STUDENT', is_public_holiday: true },
  { date: '2027-04-16', title: 'Kandukuri Veeresalingam Jayanthi', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-04-22', title: 'Earth Day', type: 'OTHER', visibility: 'STUDENT' },
  { date: '2027-04-22', title: 'PTM', type: 'PTM', visibility: 'STUDENT' },
  { date: '2027-04-22', title: 'SMC Meeting', type: 'SMC', visibility: 'ADMIN' },
  // DIKSHA on Thursdays
  { date: '2027-04-01', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2027-04-08', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2027-04-15', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2027-04-22', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' },
  { date: '2027-04-29', title: 'DIKSHA Digital Content Usage', type: 'OTHER', visibility: 'TEACHER' }
];

async function seedCalendar() {
  console.log("Seeding Academic Calendar dataset...");
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Clear existing events
    await client.query("DELETE FROM calendar_event_classes");
    await client.query("DELETE FROM calendar_event_sections");
    await client.query("DELETE FROM academic_calendar_events");
    console.log("✓ Cleared existing academic calendar events.");

    for (const evt of eventsDataset) {
      // 1. Insert base event
      const res = await client.query(`
        INSERT INTO academic_calendar_events (
          academic_year_id, event_date, event_end_date, title, description,
          event_type, repeat_type, visibility, branch_id, board_id, status,
          is_public_holiday, is_vacation, created_by
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
        RETURNING id
      `, [
        ACADEMIC_YEAR_ID,
        evt.date,
        evt.endDate || null,
        evt.title,
        evt.title, // description
        evt.type,
        'NONE',
        evt.visibility,
        BRANCH_ID,
        BOARD_ID,
        'PUBLISHED',
        evt.is_public_holiday || false,
        evt.is_vacation || false,
        'seeder'
      ]);
      const eventId = res.rows[0].id;

      // 2. Map classes
      const classes = evt.classes || [5, 6, 7, 8, 9, 10]; // standard active school classes
      for (const cls of classes) {
        await client.query(`
          INSERT INTO calendar_event_classes (event_id, class_id)
          VALUES ($1, $2)
        `, [eventId, cls]);
      }

      // 3. Map sections
      await client.query(`
        INSERT INTO calendar_event_sections (event_id, section_name)
        VALUES ($1, 'ALL')
      `, [eventId]);
    }

    await client.query("COMMIT");
    console.log(`✓ Successfully seeded ${eventsDataset.length} official academic calendar events!`);
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Seeding failed:", err);
  } finally {
    client.release();
    await pool.end();
  }
}

seedCalendar();
