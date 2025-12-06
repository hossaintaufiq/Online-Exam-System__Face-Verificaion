import { FaLocationArrow, FaRegEnvelope, FaPhone, FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaGithub, FaGraduationCap } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
            <div className="container mx-auto px-6 md:px-16 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* Brand Section */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="bg-red-500 rounded-lg p-2">
                                <FaGraduationCap className="text-2xl" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold">
                                    <span className="text-red-500">Proctor</span> X
                                </h3>
                                <p className="text-sm text-gray-400">Online Exam Platform</p>
                            </div>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Empowering education through secure online examinations with cutting-edge face recognition technology.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="bg-gray-700 hover:bg-red-500 rounded-full p-3 transition-all duration-300 transform hover:scale-110">
                                <FaFacebook className="text-lg" />
                            </a>
                            <a href="#" className="bg-gray-700 hover:bg-red-500 rounded-full p-3 transition-all duration-300 transform hover:scale-110">
                                <FaTwitter className="text-lg" />
                            </a>
                            <a href="#" className="bg-gray-700 hover:bg-red-500 rounded-full p-3 transition-all duration-300 transform hover:scale-110">
                                <FaLinkedin className="text-lg" />
                            </a>
                            <a href="#" className="bg-gray-700 hover:bg-red-500 rounded-full p-3 transition-all duration-300 transform hover:scale-110">
                                <FaInstagram className="text-lg" />
                            </a>
                            <a href="#" className="bg-gray-700 hover:bg-red-500 rounded-full p-3 transition-all duration-300 transform hover:scale-110">
                                <FaGithub className="text-lg" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xl font-bold mb-4 text-red-500">Quick Links</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link to="/" className="text-gray-400 hover:text-red-500 transition-colors duration-300 flex items-center gap-2">
                                    <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/allCourses" className="text-gray-400 hover:text-red-500 transition-colors duration-300 flex items-center gap-2">
                                    <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                                    All Courses
                                </Link>
                            </li>
                            <li>
                                <Link to="/login" className="text-gray-400 hover:text-red-500 transition-colors duration-300 flex items-center gap-2">
                                    <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                                    Login
                                </Link>
                            </li>
                            <li>
                                <Link to="/signup" className="text-gray-400 hover:text-red-500 transition-colors duration-300 flex items-center gap-2">
                                    <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                                    Sign Up
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-xl font-bold mb-4 text-red-500">Resources</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300 flex items-center gap-2">
                                    <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                                    Documentation
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300 flex items-center gap-2">
                                    <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                                    Help Center
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300 flex items-center gap-2">
                                    <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300 flex items-center gap-2">
                                    <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                                    Terms of Service
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-xl font-bold mb-4 text-red-500">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <div className="bg-red-500/20 rounded-lg p-2 mt-1">
                                    <FaRegEnvelope className="text-red-500" />
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm">Email</p>
                                    <a href="mailto:support@proctorx.com" className="text-white hover:text-red-500 transition-colors">
                                        support@proctorx.com
                                    </a>
                                    <br />
                                    <a href="mailto:helpdesk@proctorx.com" className="text-white hover:text-red-500 transition-colors">
                                        helpdesk@proctorx.com
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="bg-red-500/20 rounded-lg p-2 mt-1">
                                    <FaPhone className="text-red-500" />
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm">Phone</p>
                                    <a href="tel:+8801234567890" className="text-white hover:text-red-500 transition-colors">
                                        +880 1234 567890
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="bg-red-500/20 rounded-lg p-2 mt-1">
                                    <FaLocationArrow className="text-red-500" />
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm">Address</p>
                                    <p className="text-white">Section: 10, Block: A, Lane: 5</p>
                                    <p className="text-white">Dhaka-1216, Bangladesh</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-700 my-8"></div>

                {/* Copyright */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-sm text-center md:text-left">
                        © {new Date().getFullYear()} <span className="text-red-500 font-semibold">Proctor X</span>. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-gray-400">
                        <a href="#" className="hover:text-red-500 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-red-500 transition-colors">Terms</a>
                        <a href="#" className="hover:text-red-500 transition-colors">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;