import { createClient } from '@libsql/client';
import bcrypt from 'bcryptjs';

const libsql = createClient({
  url: 'file:./dev.db',
});

function randomId() {
  return Math.random().toString(36).substring(2, 15);
}

async function main() {
  const password = await bcrypt.hash('password123', 10);
  const now = new Date().toISOString();

  // Create Users
  const recruiterId = randomId();
  const candidateId = randomId();

  await libsql.execute({
    sql: 'INSERT INTO User (id, email, password, name, role, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?)',
    args: [recruiterId, 'recruiter@example.com', password, 'Tech Recruiter', 'RECRUITER', now, now]
  });

  await libsql.execute({
    sql: 'INSERT INTO User (id, email, password, name, role, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?)',
    args: [candidateId, 'candidate@example.com', password, 'John Candidate', 'CANDIDATE', now, now]
  });

  // Create Candidate Profile
  const profileId = randomId();
  await libsql.execute({
    sql: 'INSERT INTO Profile (id, userId, skills, education, experience, cvUrl, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    args: [profileId, candidateId, 'React, Node.js, TypeScript', 'BSc Computer Science', '3 Years at TechCorp', 'https://github.com/johncandidate', now, now]
  });

  // Create Jobs
  const job1Id = randomId();
  const job2Id = randomId();
  const job3Id = randomId();

  await libsql.execute({
    sql: 'INSERT INTO Job (id, title, description, company, location, category, salary, status, recruiterId, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    args: [job1Id, 'Senior Frontend Developer', 'We are looking for a Senior Frontend Developer with expertise in React and Next.js.', 'Tech Innovators Inc.', 'Remote', 'Engineering', '$120,000 - $150,000', 'OPEN', recruiterId, now, now]
  });

  await libsql.execute({
    sql: 'INSERT INTO Job (id, title, description, company, location, category, salary, status, recruiterId, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    args: [job2Id, 'Backend Engineer', 'Join our core backend team to build scalable APIs using Node.js and PostgreSQL.', 'CloudFlow Solutions', 'New York, NY', 'Engineering', '$110,000 - $140,000', 'OPEN', recruiterId, now, now]
  });

  await libsql.execute({
    sql: 'INSERT INTO Job (id, title, description, company, location, category, salary, status, recruiterId, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    args: [job3Id, 'UX/UI Designer', 'Seeking a creative designer to revamp our SaaS platform interface.', 'DesignStudio', 'London, UK', 'Design', '£60,000 - £80,000', 'OPEN', recruiterId, now, now]
  });

  // Create Applications
  const app1Id = randomId();
  const app2Id = randomId();

  await libsql.execute({
    sql: 'INSERT INTO Application (id, candidateId, jobId, status, appliedAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?)',
    args: [app1Id, candidateId, job1Id, 'SHORTLISTED', now, now]
  });

  await libsql.execute({
    sql: 'INSERT INTO Application (id, candidateId, jobId, status, appliedAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?)',
    args: [app2Id, candidateId, job2Id, 'APPLIED', now, now]
  });

  console.log("Database seeded successfully with sample data!");
}

main().catch(console.error);
