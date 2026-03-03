const jobs = [
  { id: 1, title: "Frontend Developer", salary: 40000, experience: 2, applicants: 12 },
  { id: 2, title: "Backend Developer", salary: 60000, experience: 3, applicants: 8 },
  { id: 3, title: "Full Stack Developer", salary: 80000, experience: 5, applicants: 15 },
  { id: 4, title: "UI/UX Designer", salary: 35000, experience: 1, applicants: 5 }
];

// 1. Filter job list by salary (> 50000)
const highSalaryJobs =  jobs.filter(job => job.salary > 50000);
console.log("High Salary Jobs:", highSalaryJobs);

// 2. Count total applicants
const totalApplicats = jobs.reduce((total , job)=> total + job.applicants,0);
console.log("Total Applicants:", totalApplicats);

// 3. Sort jobs by experience (ascending)
const sortedByExperience = [...jobs].sort((a,b)=> a.experience - b.experience);
console.log("Jobs sorted by experience:", sortedByExperience);

// 4. Map job titles
const jobTitles = jobs.map(job => job.title);
console.log("Job Titles:", jobTitles);

// 5. Reduce salary totals
const totalSalary = jobs.reduce((total , job)=> total +job.salary, 0);
console.log("Total Salary:", totalSalary);