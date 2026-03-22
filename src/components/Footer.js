export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-8 mt-16">
            <div className="max-w-6xl mx-auto px-6 text-center">

                {/* Name / Branding */}
                <h3 className="text-xl font-semibold text-white mb-2">
                    Pratibha Lingadal
                </h3>

                {/* Contact Info */}
                <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-sm mb-4">
                    <a
                        href="mailto:lingadalpratibha@gmail.com"
                        className="hover:text-white transition"
                    >
                        📧 lingadalpratibha@gmail.com
                    </a>

                    <a
                        href="tel:+916364687365"
                        className="hover:text-white transition"
                    >
                        📞 +91 6364687365
                    </a>
                </div>

                {/* Social Links */}
                <div className="flex justify-center gap-6 mb-4">
                    <a
                        href="https://www.linkedin.com/in/pratibha-lingadal-4b1b1a228"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition"
                    >
                        LinkedIn
                    </a>

                    <a
                        href="https://github.com/pratibharlsbca123"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition"
                    >
                        GitHub
                    </a>
                </div>

                {/* Copyright */}
                <p className="text-xs text-gray-500">
                    © {new Date().getFullYear()} Pratibha Lingadal. All rights reserved.
                </p>
            </div>
        </footer>
    );
}