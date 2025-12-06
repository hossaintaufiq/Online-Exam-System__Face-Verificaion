import React, { useEffect, useState } from 'react';
import NavigationBar from '../components/NavigationBar';
import SearchBar from '../components/SearchBar';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import useAxiosPublic from '../hooks/useAxiosPublic';
import { FaGraduationCap, FaUsers, FaChalkboardTeacher, FaBook, FaCertificate, FaShieldAlt, FaClock, FaTrophy } from 'react-icons/fa';

const HomePage = () => {
    const [courseCount, setCourseCount] = useState(0);
    const [studentCount, setStudentCount] = useState(0);
    const [teacherCount, setTeacherCount] = useState(0);
    const axiosPublic = useAxiosPublic();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [usersRes, coursesRes] = await Promise.all([
                    axiosPublic.get('/getUsers'),
                    axiosPublic.get('/getAllCourses')
                ]);

                const users = usersRes.data;
                const courses = coursesRes.data;

                const students = users.filter(user => user.role === 'student').length;
                const teachers = users.filter(user => user.role === 'teacher').length;

                setStudentCount(students);
                setTeacherCount(teachers);
                setCourseCount(courses.length);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, [axiosPublic]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
            {/* Hero Section */}
            <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
                <div className="relative pt-32 pb-20 px-4 md:px-8">
                    <div className="max-w-6xl mx-auto text-center">
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 animate-fade-in">
                            Welcome to <span className="text-red-500">Proctor X</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
                            Your trusted online examination platform with advanced face recognition technology
                        </p>
                        <div className="pt-8 px-4 md:px-0">
                            <SearchBar />
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="py-16 px-4 md:px-8">
                <h2 className="text-center text-3xl md:text-4xl font-bold text-white mb-12">
                    Join Our Growing Community
                </h2>
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-6xl mx-auto">
                    <div className="group bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-center shadow-2xl transform transition-all duration-300 hover:scale-110 hover:shadow-blue-500/50 w-full md:w-64">
                        <div className="flex justify-center mb-4">
                            <div className="bg-white/20 rounded-full p-4">
                                <FaBook className="text-4xl text-white" />
                            </div>
                        </div>
                        <h2 className="text-5xl font-extrabold text-white mb-2">{courseCount}+</h2>
                        <p className="text-xl text-blue-100">Courses Available</p>
                    </div>
                    <div className="group bg-gradient-to-br from-green-600 to-green-800 rounded-2xl p-8 text-center shadow-2xl transform transition-all duration-300 hover:scale-110 hover:shadow-green-500/50 w-full md:w-64">
                        <div className="flex justify-center mb-4">
                            <div className="bg-white/20 rounded-full p-4">
                                <FaUsers className="text-4xl text-white" />
                            </div>
                        </div>
                        <h2 className="text-5xl font-extrabold text-white mb-2">{studentCount}+</h2>
                        <p className="text-xl text-green-100">Active Students</p>
                    </div>
                    <div className="group bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-8 text-center shadow-2xl transform transition-all duration-300 hover:scale-110 hover:shadow-purple-500/50 w-full md:w-64">
                        <div className="flex justify-center mb-4">
                            <div className="bg-white/20 rounded-full p-4">
                                <FaChalkboardTeacher className="text-4xl text-white" />
                            </div>
                        </div>
                        <h2 className="text-5xl font-extrabold text-white mb-2">{teacherCount}+</h2>
                        <p className="text-xl text-purple-100">Expert Teachers</p>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-16 px-4 md:px-8 bg-gray-800/50">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-center text-3xl md:text-4xl font-bold text-white mb-12">
                        Why Choose Proctor X?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl p-6 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300 transform hover:-translate-y-2">
                            <div className="bg-red-500/20 rounded-lg p-4 w-fit mb-4">
                                <FaShieldAlt className="text-3xl text-red-500" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Secure Exams</h3>
                            <p className="text-gray-300">Advanced face recognition technology ensures exam integrity</p>
                        </div>
                        <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl p-6 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 transform hover:-translate-y-2">
                            <div className="bg-blue-500/20 rounded-lg p-4 w-fit mb-4">
                                <FaClock className="text-3xl text-blue-500" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Flexible Timing</h3>
                            <p className="text-gray-300">Take exams at your convenience with flexible scheduling</p>
                        </div>
                        <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl p-6 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300 transform hover:-translate-y-2">
                            <div className="bg-green-500/20 rounded-lg p-4 w-fit mb-4">
                                <FaCertificate className="text-3xl text-green-500" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Certified Courses</h3>
                            <p className="text-gray-300">Get recognized certificates upon course completion</p>
                        </div>
                        <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl p-6 hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300 transform hover:-translate-y-2">
                            <div className="bg-yellow-500/20 rounded-lg p-4 w-fit mb-4">
                                <FaTrophy className="text-3xl text-yellow-500" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Track Progress</h3>
                            <p className="text-gray-300">Monitor your learning journey and achievements</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="py-16 px-4 md:px-8">
                <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-red-600 to-blue-600 rounded-2xl p-12 shadow-2xl">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Ready to Start Learning?
                    </h2>
                    <p className="text-xl text-gray-100 mb-8">
                        Explore our extensive collection of courses and begin your educational journey today
                    </p>
                    <Link 
                        to={'/allCourses'} 
                        className="inline-block bg-white text-gray-900 font-bold px-8 py-4 rounded-lg shadow-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 text-lg"
                    >
                        Browse All Courses
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
