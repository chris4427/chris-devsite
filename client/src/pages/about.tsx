import { Download } from "lucide-react";

export default function AboutPage() {
  return (
    <section className="about">
      <div>
        <section className="profile">
          <img
            alt="Chris Ray at graduation"
            decoding="async"
            height="1086"
            loading="eager"
            src="/gradpic.jpg"
            width="810"
          />
          <div>
            <h1>Chris Ray</h1>
            <p>Software Engineer at Netsmart</p>
            <p>
              Software Engineer experienced in developing full-stack
              applications using C#/.NET, SQL Server, React, and Vue.js. Skilled
              in building production features, resolving complex issues, and
              collaborating with cross-functional teams to deliver reliable
              solutions.
            </p>
            <a
              className="resume-btn"
              download="Chris_Ray_Resume.pdf"
              href="/Chris_Ray_Resume.pdf"
            >
              <Download />
              Download resume
            </a>
          </div>
        </section>

        <section>
          <div>
            <h2>Experience</h2>
            <p>My professional journey</p>
          </div>

          <div>
            <h3>Software Engineer</h3>
            <p>Netsmart</p>
            <p>September 2025 – Present</p>
            <ul>
              <li>
                Develop and enhance customer-facing features for a geriatric
                healthcare EHR platform using C#/.NET Framework, Vue.js, and SQL
                Server, supporting regulatory requirements and provider
                workflows.
              </li>
              <li>
                Played a key role in resolving critical software defects
                impacting submissions for 20+ clients during a time-sensitive
                regulatory deadline, collaborating with engineering and support
                teams to ensure successful completion.
              </li>
              <li>
                Optimize SQL Server stored procedures to significantly improve
                application performance, reducing execution times from
                approximately 30 seconds to under 2 seconds for critical
                healthcare workflows.
              </li>
              <li>
                Create SQL scripts to identify and correct customer data issues,
                ensuring data accuracy and integrity.
              </li>
              <li>
                Mentor a new team member by providing technical guidance and
                support during onboarding.
              </li>
            </ul>
          </div>

          <div>
            <h3>Student Software Engineer</h3>
            <p>Kansas State University • Manhattan, KS</p>
            <p>August 2024 – May 2025</p>
            <ul>
              <li>
                Developed a full-stack web application with a 4-person Agile
                team to manage the K-State Cyber-Pipeline program.
              </li>
              <li>
                Created and tested over 15 front-end components using Vue.js and
                the Vitest testing library.
              </li>
              <li>
                Built REST API endpoints with Express.js and PostgreSQL to
                handle CRUD operations for 11 different entities, including
                cohorts, students, teachers, and profiles, enabling seamless
                data interaction from the back-end to the front-end Pinia
                stores.
              </li>
            </ul>
          </div>

          <div>
            <h3>Software Engineering Intern</h3>
            <p>Koch • Wichita, KS</p>
            <p>May 2023 – August 2023</p>
            <ul>
              <li>
                Contributed to the modernization and redesign of a permit
                management web application used by field employees, improving
                the application’s user experience and functionality.
              </li>
              <li>
                Implemented approximately five permit-related desktop views,
                including a complex, custom-styled form built with React Hook
                Form and Material UI components.
              </li>
              <li>
                Presented project progress and technical demonstrations to
                engineering teams throughout the internship, communicating
                implementation details and project milestones.
              </li>
            </ul>
          </div>
        </section>

        <section>
          <div>
            <h2>Awards</h2>
          </div>

          <div>
            <h3>IP Nexus Top Performance</h3>
            <p>Netsmart</p>
            <ul>
              <li>
                Recognized as a top quarterly performer for contributions to
                critical client submissions and software improvements.
              </li>
            </ul>
          </div>
        </section>

        <section>
          <div>
            <h2>Education</h2>
          </div>

          <div>
            <h3>Bachelor of Science in Computer Science</h3>
            <p>
              Minor in Business • Kansas State University • Manhattan, KS • 2025
            </p>
          </div>
        </section>

        <section>
          <div>
            <h2>Involvement</h2>
            <p>Leadership & Organizations</p>
          </div>

          <div>
            <h3>President – Hack K-State</h3>
            <p>Kansas State University • March 2022 – May 2024</p>
            <ul>
              <li>
                Managed outreach and logistics for Hack K-State’s annual
                hackathon, securing 5 sponsors and coordinating participation of
                over 200 attendees.
              </li>
              <li>
                Led an 8-person planning team, delegating tasks and tracking
                deadlines to ensure successful event execution.
              </li>
            </ul>
          </div>

          <div>
            <h3>Open House Chair – ACM</h3>
            <p>Kansas State University • May 2022 – May 2024</p>
            <ul>
              <li>
                Coordinated 20 volunteers to design interactive demonstrations
                to showcase Computer Science and Cybersecurity programs.
              </li>
              <li>
                Collaborated with faculty and ACM leadership, gathered
                post-event feedback, and organized reusable templates and
                materials for future chairs.
              </li>
            </ul>
          </div>
        </section>

        <section>
          <div>
            <h2>Skills</h2>
            <p>My technical toolkit</p>
          </div>

          <div className="skills">
            <div>
              <h4>Languages</h4>
              <ul>
                <li>C#</li>
                <li>TypeScript</li>
                <li>JavaScript</li>
                <li>SQL</li>
                <li>Python</li>
              </ul>
            </div>
            <div>
              <h4>Frameworks & Libraries</h4>
              <ul>
                <li>.NET</li>
                <li>React</li>
                <li>Vue.js</li>
                <li>Express.js</li>
                <li>Material UI</li>
                <li>Vitest</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
