import water from './water.jpg';

const ProjectCard = ({ title, description, image, alt, github }) => (
    <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105 flex flex-col items-center text-center border">
        <h2 className="text-2xl font-bold text-purple-700 mb-4">{title}</h2>

        {image && (
            <img
                src={image}
                alt={alt}
                className="w-full h-52 object-cover rounded-lg mb-4"
            />
        )}

        <p className="text-gray-700 leading-relaxed mb-4">
            {description}
        </p>

        <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
        >
            View on GitHub
        </a>
    </div>
);

export default function Project() {
    const projects = [
        {
            title: "E-Commerce Platform",
            description: `
                Developed a backend system using Java, Spring Boot, and REST APIs.
                Implemented modules for product management, order processing, and authentication.
                Integrated MySQL database with optimized CRUD operations.
            `,
            github: "https://github.com/pratibharlsbca123/ecommerce-project",
        },
        {
            title: "Banking System (Java)",
            description: `
                Developed a Java-based banking application using Object-Oriented Programming principles.
                Implemented core functionalities such as account creation, deposit, withdrawal, and balance management.
                Designed modular classes for different account types and ensured efficient data handling.
            `,
            github: "https://github.com/pratibharlsbca123/Banking-System-Java",
        },
        {
            title: "Selenium Automation Framework",
            description: `
                Built an automation framework using Selenium WebDriver with Java.
                Implemented Page Object Model (POM) for maintainable test scripts.
                Integrated TestNG and Maven for execution and reporting.
            `,
            github: "https://github.com/pratibharlsbca123/SeleniumAutomationFramework",
        },
        {
            title: "Car Rental System",
            description: `
                Developed a responsive web application using React.js, HTML, CSS, and JavaScript.
                Implemented booking management features and integrated MySQL database.
            `,
            github: "https://github.com/pratibharlsbca123/car-rental-system",
        },
        {
            title: "Automatic Water Pump Control System (IoT)",
            description: `
                Designed an IoT-based automation system using sensors for water level monitoring.
                Enabled automatic ON/OFF control, reducing water wastage and manual intervention.
            `,
            image: water,
            alt: "IoT water pump automation system",
            github: "https://github.com/yourusername/iot-water-pump",
        },
    ];

    return (
        <section id="project" className="my-20 w-full max-w-5xl mx-auto px-6">
            <h1 className="text-4xl font-bold text-center text-red-600">Projects</h1>

            <p className="text-center text-gray-600 mt-3 max-w-2xl mx-auto">
                A showcase of my work demonstrating expertise in full stack development, automation testing, and core Java applications.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
                {projects.map((project, index) => (
                    <ProjectCard
                        key={index}
                        title={project.title}
                        description={project.description.trim()}
                        image={project.image}
                        alt={project.alt}
                        github={project.github}
                    />
                ))}
            </div>
        </section>
    );
}