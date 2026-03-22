export default function Navbar() {
    return (
        <nav className="w-full px-6 py-4 bg-white shadow-md fixed top-0 z-50">
            <div className="flex justify-between items-center max-w-6xl mx-auto">

                {/* Logo / Name */}
                <h3 className="text-4xl font-bold text-purple-700">
                    Portfolio
                </h3>

                {/* Navigation Links */}
                <ul className="flex gap-4 items-center">
                    <li>
                        <a
                            href="#main"
                            className="text-gray-700 font-medium px-4 py-2 rounded hover:bg-purple-100 hover:text-purple-700 transition"
                        >
                            Home
                        </a>
                    </li>

                    <li>
                        <a
                            href="#about"
                            className="text-gray-700 font-medium px-4 py-2 rounded hover:bg-purple-100 hover:text-purple-700 transition"
                        >
                            About
                        </a>
                    </li>

                    <li>
                        <a
                            href="#skills"
                            className="text-gray-700 font-medium px-4 py-2 rounded hover:bg-purple-100 hover:text-purple-700 transition"
                        >
                            Skills
                        </a>
                    </li>

                    <li>
                        <a
                            href="#project"
                            className="text-gray-700 font-medium px-4 py-2 rounded hover:bg-purple-100 hover:text-purple-700 transition"
                        >
                            Projects
                        </a>
                    </li>

                    <li>
                        <a
                            href="#contact"
                            className="text-gray-700 font-medium px-4 py-2 rounded hover:bg-purple-100 hover:text-purple-700 transition"
                        >
                            Contact
                        </a>
                    </li>
                </ul>

                {/* Resume Button */}
                <a
                    href="https://drive.google.com/file/d/15nOaXXDkS4VhegyiHbiQDexnaJeDHva0/view?usp=drivesdk"  // 👉 Replace with your actual resume path
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden md:block px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition shadow"
                >
                    Resume
                </a>
            </div>
        </nav>
    );
}