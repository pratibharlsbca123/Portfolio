export default function Contact() {
    return (
        <section
            id="contact"
            className="px-10 py-20 w-full bg-gray-100 max-w-5xl mx-auto text-center rounded-lg"
        >
            <h2 className="text-4xl font-bold text-red-600 mb-6">Get In Touch</h2>

            <p className="text-gray-700 max-w-xl mx-auto mb-10">
                I am actively seeking opportunities as a Full Stack Developer. 
                Feel free to connect with me for job opportunities, collaborations, or professional discussions.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col items-center gap-4 mb-10 text-lg">
                <p>
                    📧 Email:{" "}
                    <a
                        href="mailto:lingadalpratibha@gmail.com"
                        className="text-blue-600 hover:underline"
                    >
                        lingadalpratibha@gmail.com
                    </a>
                </p>

                <p>
                    📞 Phone:{" "}
                    <a
                        href="tel:+916364687365"
                        className="text-blue-600 hover:underline"
                    >
                        +91 6364687365
                    </a>
                </p>

                <p className="text-gray-700">
                    📍 Location: Bengaluru, India
                </p>
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-6 flex-wrap">
                <a
                    href="https://linkedin.com/in/pratibha-lingadal-4b1b1a228"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow"
                >
                    LinkedIn
                </a>

                <a
                    href="https://github.com/pratibharlsbca123"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition shadow"
                >
                    GitHub
                </a>

                <a
                    href="https://instagram.com/pratibha_lingadal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition shadow"
                >
                    Instagram
                </a>
            </div>
        </section>
    );
}