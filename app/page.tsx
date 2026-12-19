import Image from "next/image";
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white scroll-smooth">

      {/* NAVIGATION BAR */}
      <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-black/90 backdrop-blur-md px-6 md:px-12 py-5">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">

          <a href="#home" className="text-2xl font-bold tracking-tight">
            Karthik<span className="text-green-400">.</span>
          </a>

          <div className="flex flex-wrap justify-center gap-5 md:gap-8 text-sm text-gray-300">
            <a href="#home" className="hover:text-green-400 transition">Home</a>
            <a href="#about" className="hover:text-green-400 transition">About</a>
            <a href="#skills" className="hover:text-green-400 transition">Skills</a>
            <a href="#projects" className="hover:text-green-400 transition">Projects</a>
            <a href="#contact" className="hover:text-green-400 transition">Contact</a>
          </div>

          <a
            href="#contact"
            className="bg-green-500 text-black px-5 py-2 rounded-lg text-sm font-bold hover:bg-green-400 transition"
          >
            Hire Me
          </a>

        </div>
      </nav>


      
      {/* HERO SECTION */}
      <section
        id="home"
        className="relative min-h-[85vh] bg-black px-6 md:px-12 py-20 flex items-center overflow-hidden"
      >

        <div className="absolute top-20 right-20 h-72 w-72 rounded-full bg-green-500/10 blur-[120px]"></div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">

          {/* LEFT CONTENT */}
          <div className="text-center md:text-left">

            <p className="text-green-400 font-semibold mb-6">
              Hello, I'm
            </p>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Karthik
              <span className="text-green-400"> Dontala.</span>
            </h1>

            <h2 className="text-xl md:text-2xl text-gray-300 mb-6">
              Java Developer & Full-Stack Developer
            </h2>

            <p className="text-gray-400 leading-8 max-w-xl mb-10 mx-auto md:mx-0">
              Final-year Computer Science student passionate
              about software development, problem-solving and
              building useful digital products.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4">

              <a
                href="#projects"
                className="bg-green-500 text-black px-7 py-4 rounded-lg font-bold hover:bg-green-400 transition"
              >
                View My Projects →
              </a>

              <a
                href="/resume.pdf"
                download="Karthik_Dontala_Resume.pdf"
                className="border border-zinc-700 px-7 py-4 rounded-lg font-semibold hover:border-green-400 hover:text-green-400 transition"
              >
                Download Resume
              </a>

            </div>

          </div>


          {/* RIGHT PROFILE IMAGE */}
          <div className="flex justify-center profile-animation">

            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-green-500 p-2 shadow-[0_0_60px_rgba(34,197,94,0.15)]">

              <Image
  src="/profile.jpeg"
  alt="Karthik Dontala"
  fill
  priority
  sizes="(max-width: 768px) 256px, 320px"
  className="rounded-full object-cover"
/>

            </div>

          </div>

        </div>

      </section>


      {/* ABOUT SECTION */}
      <section
        id="about"
        className="bg-zinc-900 px-6 md:px-12 py-24"
      >

        <div className="max-w-5xl mx-auto">

          <p className="text-green-400 text-sm font-semibold text-center mb-4">
            GET TO KNOW ME
          </p>

          <h2 className="text-4xl font-bold mb-12 text-center">
            About Me
          </h2>

          <p className="text-gray-400 text-lg leading-8 text-center max-w-3xl mx-auto mb-12">
            I am a final-year Computer Science and Engineering
            student at Presidency University, Bengaluru.
            My primary interests include Java programming,
            Data Structures and Algorithms, Object-Oriented
            Programming and Full-Stack Development.

            I enjoy developing practical applications,
            exploring new technologies and continuously
            improving my problem-solving skills.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="bg-black border border-zinc-800 rounded-xl p-6 text-center">
              <h3 className="text-green-400 text-2xl font-bold">
                2027
              </h3>
              <p className="text-gray-400 mt-2">
                Expected Graduation
              </p>
            </div>

            <div className="bg-black border border-zinc-800 rounded-xl p-6 text-center">
              <h3 className="text-green-400 text-2xl font-bold">
                7.6/10
              </h3>
              <p className="text-gray-400 mt-2">
                Current CGPA
              </p>
            </div>

            <div className="bg-black border border-zinc-800 rounded-xl p-6 text-center">
              <h3 className="text-green-400 text-2xl font-bold">
                CSE
              </h3>
              <p className="text-gray-400 mt-2">
                Branch of Study
              </p>
            </div>

          </div>

          <div className="mt-12 text-center">
            <h3 className="text-xl font-bold mb-3">
              Education
            </h3>

            <p className="text-white font-semibold">
              Presidency University
            </p>

            <p className="text-gray-400 mt-2">
              Bachelor of Technology – Computer Science and Engineering
            </p>

            <p className="text-gray-500 text-sm mt-2">
              Bengaluru, India | 2023 – 2027
            </p>
          </div>

        </div>
      </section>


      {/* SKILLS SECTION */}
      <section
        id="skills"
        className="bg-black px-6 md:px-12 py-24"
      >

        <div className="max-w-6xl mx-auto">

          <p className="text-green-400 text-sm font-semibold text-center mb-4">
            MY TECHNICAL EXPERTISE
          </p>

          <h2 className="text-4xl font-bold text-center mb-4">
            My Skills
          </h2>

          <p className="text-gray-400 text-center mb-16">
            Technologies and tools I work with
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Languages */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 hover:border-green-500 transition">
              <h3 className="text-xl font-bold text-green-400 mb-6">
                Programming Languages
              </h3>

              <div className="flex flex-wrap gap-3">
                {["Java", "Python", "JavaScript", "SQL"].map((skill) => (
                  <span key={skill} className="bg-zinc-800 px-4 py-2 rounded-lg text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Frontend */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 hover:border-green-500 transition">
              <h3 className="text-xl font-bold text-green-400 mb-6">
                Frontend Development
              </h3>

              <div className="flex flex-wrap gap-3">
                {["HTML5", "CSS3", "React.js", "Next.js"].map((skill) => (
                  <span key={skill} className="bg-zinc-800 px-4 py-2 rounded-lg text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Backend */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 hover:border-green-500 transition">
              <h3 className="text-xl font-bold text-green-400 mb-6">
                Backend Development
              </h3>

              <div className="flex flex-wrap gap-3">
                {["Node.js", "Express.js", "Laravel"].map((skill) => (
                  <span key={skill} className="bg-zinc-800 px-4 py-2 rounded-lg text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Database */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 hover:border-green-500 transition">
              <h3 className="text-xl font-bold text-green-400 mb-6">
                Database
              </h3>

              <div className="flex flex-wrap gap-3">
                {["MySQL", "Relational Database Design"].map((skill) => (
                  <span key={skill} className="bg-zinc-800 px-4 py-2 rounded-lg text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Core CS */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 hover:border-green-500 transition">
              <h3 className="text-xl font-bold text-green-400 mb-6">
                Computer Science
              </h3>

              <div className="flex flex-wrap gap-3">
                {["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"].map((skill) => (
                  <span key={skill} className="bg-zinc-800 px-4 py-2 rounded-lg text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 hover:border-green-500 transition">
              <h3 className="text-xl font-bold text-green-400 mb-6">
                Developer Tools
              </h3>

              <div className="flex flex-wrap gap-3">
                {["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Android Studio"].map((skill) => (
                  <span key={skill} className="bg-zinc-800 px-4 py-2 rounded-lg text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className="bg-zinc-900 px-6 md:px-12 py-24"
      >

        <div className="max-w-6xl mx-auto">

          <p className="text-green-400 text-sm font-semibold text-center mb-4">
            WHAT I'VE BUILT
          </p>

          <h2 className="text-4xl font-bold mb-4 text-center">
            My Projects
          </h2>

          <p className="text-gray-400 text-center mb-16">
            Projects demonstrating my development and problem-solving skills.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* PROJECT 1 */}
            <div className="bg-black border border-zinc-800 rounded-2xl p-8 hover:border-green-500 transition">

              <span className="text-green-400 text-sm font-semibold">
                FULL-STACK DEVELOPMENT
              </span>

              <h3 className="text-2xl font-bold mt-5 mb-4">
                Placement Preparation Tracker
              </h3>

              <p className="text-gray-400 leading-7 mb-6">
                A centralized placement preparation platform
                designed to track Data Structures and Algorithms,
                core Computer Science subjects and mock-test
                performance.
              </p>

              <ul className="text-gray-400 text-sm space-y-2 mb-6">
                <li>• Designed relational database schemas using MySQL.</li>
                <li>• Developed RESTful APIs for application functionality.</li>
                <li>• Applied Object-Oriented Design principles.</li>
                <li>• Used Git for version control.</li>
              </ul>

              <div className="flex flex-wrap gap-2">
                {["Java", "React.js", "Node.js", "MySQL", "Git"].map((skill) => (
                  <span key={skill} className="bg-zinc-800 px-3 py-2 rounded-lg text-xs">
                    {skill}
                  </span>
                ))}
              </div>

            </div>


            {/* PROJECT 2 */}
            <div className="bg-black border border-zinc-800 rounded-2xl p-8 hover:border-green-500 transition">

              <span className="text-green-400 text-sm font-semibold">
                WEB APPLICATION
              </span>

              <h3 className="text-2xl font-bold mt-5 mb-4">
                Local Business Store Generator
              </h3>

              <p className="text-gray-400 leading-7 mb-6">
                A platform designed to help local businesses
                create digital storefronts with inventory
                management and online transaction capabilities.
              </p>

              <ul className="text-gray-400 text-sm space-y-2 mb-6">
                <li>• Designed digital storefront functionality.</li>
                <li>• Integrated Razorpay/Stripe payment gateway workflows.</li>
                <li>• Developed an interactive administration dashboard.</li>
                <li>• Designed modular access control.</li>
              </ul>

              <div className="flex flex-wrap gap-2">
                {["React.js", "Node.js", "Laravel", "MySQL"].map((skill) => (
                  <span key={skill} className="bg-zinc-800 px-3 py-2 rounded-lg text-xs">
                    {skill}
                  </span>
                ))}
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="bg-black px-6 py-24 text-center"
      >

        <p className="text-green-400 font-semibold mb-4">
          GET IN TOUCH
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Let's Work Together
        </h2>

        <p className="text-gray-400 max-w-xl mx-auto leading-8 mb-10">
          I am interested in software development opportunities,
          collaborative projects and learning new technologies.
          Feel free to connect with me.
        </p>

       <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=karthikdontala8@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block bg-green-500 text-black px-8 py-4 rounded-lg font-bold hover:bg-green-400 transition"
>
  Send Me an Email
</a>

        <div className="flex flex-wrap justify-center gap-8 mt-12">

          <a
            href="https://github.com/karthikdontala"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-green-400 transition"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/karthik-dontala-2443602a2/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-green-400 transition"
          >
            LinkedIn ↗
          </a>

        </div>
      </section>


      {/* FOOTER */}
      <footer className="bg-black border-t border-zinc-800 px-6 py-8">

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

          <h2 className="text-xl font-bold">
            Karthik Dontala<span className="text-green-400">.</span>
          </h2>

          <p className="text-gray-500 text-sm text-center">
            © 2026 Karthik Dontala. All rights reserved.
          </p>

          <a
            href="#home"
            className="text-gray-400 hover:text-green-400 text-sm transition"
          >
            Back to top ↑
          </a>

        </div>
      </footer>

    </main>
  );
}
