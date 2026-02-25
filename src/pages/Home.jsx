import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Zap, Trophy } from 'lucide-react';
import '../styles/Home.css';

export default function Home() {
    return (
        <div className="home-page">
            <section className="hero">
                <div className="container hero-content">
                    <h1 className="hero-title">
                        Master a new language <br />
                        <span className="gradient-text">twice as fast</span>
                    </h1>
                    <p className="hero-subtitle">
                        Immersive lessons, gamified progress, and AI-powered feedback.
                        The smartest way to learn.
                    </p>
                    <div className="hero-actions">
                        <Link to="/dashboard" className="btn btn-primary">
                            Start Learning Now <ArrowRight size={18} />
                        </Link>
                        <button className="btn btn-outline">View Courses</button>
                    </div>
                </div>
            </section>

            <section className="features container">
                <FeatureCard
                    icon={<Globe size={32} />}
                    title="Multiple Languages"
                    desc="Spanish, French, German, and more added weekly."
                />
                <FeatureCard
                    icon={<Zap size={32} />}
                    title="Smart Review"
                    desc="Spaced repetition ensuring you never forget a word."
                />
                <FeatureCard
                    icon={<Trophy size={32} />}
                    title="Gamified Growth"
                    desc="Complete streaks, earn XP, and climb the leaderboards."
                />
            </section>
        </div>
    );
}

function FeatureCard({ icon, title, desc }) {
    return (
        <div className="feature-card">
            <div className="feature-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{desc}</p>
        </div>
    );
}
