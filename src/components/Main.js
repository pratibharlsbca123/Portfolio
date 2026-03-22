import Photo from './Photo1.webp';

export default function Main() {
    return (
        <section
    id="main"
    className="w-full px-6 py-12 max-w-6xl mx-auto flex items-center"
>
            <div className="grid md:grid-cols-2 gap-10 items-center w-full">

                {/* LEFT SIDE - TEXT */}
                <div className="flex flex-col gap-5 text-left">
                    <h4 className="text-lg text-gray-600 font-medium">
                        Hello, I'm
                    </h4>

                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                        Pratibha Lingadal
                    </h2>

                    <p className="text-xl text-purple-700 font-semibold">
                        Full Stack Developer | Java & Frontend
                    </p>

                    <p className="text-gray-700 max-w-md">
                        I build scalable web applications using Java, Spring Boot, React.js, and MySQL. 
                        Passionate about backend development, API design, and delivering efficient, 
                        high-performance solutions.
                    </p>

                    <div className="flex gap-4 mt-4">
                        <a
                            href="#contact"
                            className="px-6 py-2 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700 transition"
                        >
                            Hire Me
                        </a>

                        <a
                            href="#project"
                            className="px-6 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-100 transition"
                        >
                            View Projects
                        </a>
                    </div>
                </div>

                {/* RIGHT SIDE - IMAGE */}
                <div className="flex justify-center md:justify-end">
                    <img
                        src={Photo}
                        alt="Pratibha Lingadal Profile"
                        className="w-64 h-64 object-cover rounded-full shadow-xl border-4 border-purple-200"
                    />
                </div>
            </div>
        </section>
    );
}