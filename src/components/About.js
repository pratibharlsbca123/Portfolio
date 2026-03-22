export default function About() {
    return (
       <section
    id="about"
    className="w-full px-6 py-12 max-w-6xl mx-auto"
>

            <div className="grid md:grid-cols-2 gap-12 items-center">

                {/* LEFT SIDE - CONTENT */}
                <div className="flex flex-col gap-4 text-left">
                    <h2 className="text-4xl font-bold text-gray-900">
                        About Me
                    </h2>

                    <p className="text-gray-700 leading-relaxed">
                        I am a passionate Full Stack Developer with a Master’s degree in Computer Applications (MCA), 
                        specializing in building scalable and efficient web applications. I have strong expertise in 
                        Java, Spring Boot, REST APIs, and modern frontend technologies like React.js.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                        During my internship, I gained hands-on experience in developing backend systems, designing APIs, 
                        and integrating databases using MySQL and JDBC. I focus on writing clean, maintainable code 
                        using Object-Oriented Programming principles and Agile methodologies.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                        I am a quick learner with strong problem-solving skills and a passion for continuous improvement. 
                        I am actively seeking opportunities where I can contribute to real-world projects and grow as a developer.
                    </p>

                    
                </div>

                {/* RIGHT SIDE - CARD / HIGHLIGHTS */}
                <div className="bg-white shadow-xl rounded-2xl p-8 border">
                    <h3 className="text-2xl font-semibold text-purple-700 mb-6 text-center">
                        Professional Summary
                    </h3>

                    <ul className="space-y-4 text-gray-700">
                        <li>✔ MCA Graduate with strong technical foundation</li>
                        <li>✔ Experience in Java Full Stack Development</li>
                        <li>✔ Skilled in building web Applications</li>
                        <li>✔ Knowledge of database design & optimization</li>
                        <li>✔ Familiar with Agile & SDLC practices</li>
                        <li>✔ Strong problem-solving and communication skills</li>
                    </ul>
                </div>

            </div>
        </section>
    );
}