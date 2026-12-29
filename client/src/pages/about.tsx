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
            <p>Software Engineer</p>
            <p>
              Detail-oriented Computer Science student with experience in
              full-stack development, specializing in modern JavaScript
              frameworks and RESTful API design. Proven ability to contribute in
              Agile teams through internships and academic projects, with
              hands-on experience using React, Vue.js, Express.js, and
              PostgreSQL. Strong leadership background through Hack K-State and
              ACM, with a passion for building reliable software and supporting
              collaborative technical communities.
            </p>
          </div>
        </section>

        <section>
          <div>
            <h2>Experience</h2>
            <p>My professional journey</p>
          </div>

          <div>
            <h3>Student Software Engineer</h3>
            <p>Kansas State University • Manhattan, KS</p>
            <p>August 2024 – May 2025</p>
            <ul>
              <li>
                Contributed to a 4-person Agile development team to develop a
                web application for managing the K-State Cyber-Pipeline program.
              </li>
              <li>
                Built and tested over 15 front-end components using Vue.js and
                the Vitest testing library.
              </li>
              <li>
                Built REST APIs with Express.js and PostgreSQL to handle CRUD
                operations for 11 different entities, including cohorts,
                students, teachers, and profiles, enabling seamless data
                interaction from the back-end to the front-end Pinia stores.
              </li>
            </ul>
          </div>

          <div>
            <h3>Software Engineering Intern</h3>
            <p>Koch • Wichita, KS</p>
            <p>May 2023 – August 2023</p>
            <ul>
              <li>
                Collaborated as part of a 6-person development team following
                Agile practices using Azure DevOps for sprint planning and
                progress tracking to modernize and enhance the company’s website
                with React and TypeScript, improving both visual design and
                functionality.
              </li>
              <li>
                Implemented approximately five permit-related desktop views,
                including a complex, custom-styled form built with React Hook
                Form and Material UI components.
              </li>
              <li>
                Engaged in cross-team intern sessions via Microsoft Teams,
                collaborating with over 17 interns to share project updates and
                foster teamwork.
              </li>
            </ul>
          </div>
        </section>

        <section>
          <div>
            <h2>Projects</h2>
          </div>

          <h3>Mock Library SQL Project</h3>
          <ul>
            <li>
              Created a UI for a mock library using XAML in a C# .NET desktop
              application, consisting of around 10 components.
            </li>
            <li>
              Wrote and optimized 9 SQL queries to manage and retrieve mock
              data.
            </li>
            <li>
              Led front-end and core database development, including search and
              CRUD operations for patrons; gained hands-on experience with SQL
              and C# .NET in a team setting.
            </li>
          </ul>
          <h3>Neo4j Fundamentals</h3>
          <ul>
            <li>
              Earned certificates in four Neo4j courses: Cypher Fundamentals,
              CSV Data Import, Graph Data Modeling, and Neo4j Fundamentals.
            </li>
            <li>
              Completed a course on the fundamentals of creating a NEO4j graph
              database, learning when to use one and how to construct one.
            </li>
            <li>
              Learned the basics of the cypher querying language, such as
              creating, retrieving, and editing nodes and connections.
            </li>
          </ul>
        </section>

        <section>
          <div>
            <h2>Involvement</h2>
            <p>Leadership & Organizations</p>
          </div>

          <h3>President - Hack K-State</h3>
          <p>March 2022 - May 2024</p>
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
            <li>
              Utilized a dashboard to monitor participant registrations and
              responses, enabling data-driven decisions to improve event
              planning and outreach efforts.
            </li>
          </ul>
          <h3>Open House Chair - ACM</h3>
          <p>May 2022 - May 2024</p>
          <ul>
            <li>
              Designed and assembled 4 interactive displays for the Computer
              Science and Cybersecurity majors, while coordinating outreach to 5
              additional student clubs to participate and enhance their
              presentations.
            </li>
            <li>
              Oversaw scheduling for approximately 20 volunteers, ensuring
              consistent booth coverage throughout the day and smooth event
              operations.
            </li>
            <li>
              Collaborated with faculty and ACM leadership, gathered post-event
              feedback, and organized reusable templates and materials for
              future chairs.
            </li>
          </ul>
        </section>

        <section>
          <div>
            <h2>Skills</h2>
            <p>My technical toolkit</p>
          </div>

          <div className="skills">
            <div>
              <h4>Tools & Platforms</h4>
              <ul>
                <li>GitHub</li>
                <li>Visual Studio Code</li>
                <li>Microsoft Teams</li>
                <li>Azure DevOps</li>
              </ul>
            </div>
            <div>
              <h4>Languages & Frameworks</h4>
              <div>
                <ul>
                  <li>TypeScript</li>
                  <li>React</li>
                  <li>Vue</li>
                  <li>Python</li>
                  <li>SQL</li>
                  <li>C#</li>
                </ul>
                <ul>
                  <li>C</li>
                  <li>C++</li>
                  <li>Cypher</li>
                  <li>Razor Pages</li>
                  <li>Vitest</li>
                  <li>Neo4j</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
