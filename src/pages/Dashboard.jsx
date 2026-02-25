import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { COURSES } from '../data/courses';
import '../styles/Dashboard.css';

export default function Dashboard() {
    return (
        <div className="dashboard container">
            <header className="dashboard-header">
                <h2>My Courses</h2>
                <p>Pick up where you left off</p>
            </header>

            <div className="courses-grid">
                {COURSES.map(course => (
                    <CourseCard key={course.id} course={course} />
                ))}
            </div>
        </div>
    );
}

function CourseCard({ course }) {
    const progress = (course.completedLessons / course.totalLessons) * 100;

    return (
        <div className="course-card">
            <div className="course-icon" style={{ backgroundColor: `${course.color}20`, color: course.color }}>
                <span className="course-flag">{course.flag}</span>
            </div>

            <div className="course-info">
                <h3>{course.title}</h3>
                <span className="course-level">{course.level}</span>
            </div>

            <div className="course-progress">
                <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
                </div>
                <p className="progress-text">
                    {course.completedLessons} / {course.totalLessons} Lessons
                </p>
            </div>

            <Link to={`/lesson/${course.id}`} className="btn btn-outline btn-full">
                <Play size={16} /> Continue
            </Link>
        </div>
    );
}
