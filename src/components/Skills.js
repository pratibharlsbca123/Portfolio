export default function Skills() {
    const skillCategories = [
        {
            title: "Programming Languages",
            skills: ["Java", "Python (Basic)", "C#"]
        },
        {
            title: "Frontend Development",
            skills: ["HTML5", "CSS3", "JavaScript", "React.js"]
        },
        {
            title: "Backend Development",
            skills: ["Spring Boot", "JDBC", "JSP", "Servlets", "REST APIs", ".NET"]
        },
        {
            title: "Databases",
            skills: ["MySQL", "PostgreSQL", "RDBMS"]
        },
        {
            title: "Tools & Technologies",
            skills: ["Git", "GitHub", "Postman", "Eclipse", "VS Code", "Linux"]
        },
        {
            title: "Core Concepts",
            skills: ["OOP", "Data Structures", "SDLC", "Agile Methodology"]
        }
    ];

    return (
        <section id="skills" className="px-10 w-full my-40 max-w-5xl mx-auto">
            <h2 className="text-center text-4xl text-red-600 font-bold">Skills</h2>

            <div className="mt-12 space-y-10">
                {skillCategories.map((category, index) => (
                    <div key={index}>
                        <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                            {category.title}
                        </h3>

                        <div className="flex flex-wrap justify-center gap-4">
                            {category.skills.map((skill, i) => (
                                <span
                                    key={i}
                                    className="px-6 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium hover:bg-purple-200 transition"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}