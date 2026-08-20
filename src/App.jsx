import { useRef, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureGrid from "./components/FeatureGrid";
import NewsSection from "./components/NewsSection";
import AboutSection from "./components/AboutSection";
import VisitSection from "./components/VisitSection";
import Footer from "./components/Footer";

export default function App() {
	const heroRef = useRef(null);
	const [isHeroVisible, setIsHeroVisible] = useState(true);

	useEffect(() => {
		const observer = new IntersectionObserver(([entry]) => {
			setIsHeroVisible(entry.isIntersecting);
		});

		if (heroRef.current) {
			observer.observe(heroRef.current);
		}

		return () => {
			observer.disconnect();
		};
	}, []);

	return (
		<div className="bg-neutral-950 text-white">
			<Navbar isHeroVisible={isHeroVisible} />
			<Hero heroRef={heroRef} />
			<AboutSection />
			<FeatureGrid />
			<NewsSection />
			<VisitSection />
			<Footer />
		</div>
	);
}
