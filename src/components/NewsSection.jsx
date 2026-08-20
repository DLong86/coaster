import kaiganBeer from "../assets/kaigan-beer.jpg";
import flyer1 from "../assets/coaster-flyer-1.jpeg";
import flyer2 from "../assets/coaster-flyer-2.jpg";
import flyer3 from "../assets/coaster-flyer-3.jpeg";
import NewsCard from "./NewsCard";

const news = [
	{
		title: "New Summer IPA",
		category: "Beer",
		date: "20 July",
		image: kaiganBeer,
	},
	{
		title: "Live Music Friday",
		category: "Event",
		date: "22 July",
		image: flyer1,
	},
	{
		title: "New Seasonal Menu",
		category: "Food",
		date: "25 July",
		image: flyer2,
	},
];

export default function NewsSection() {
	return (
		<section className="mx-auto px-8 md:py-20 pb-20 bg-[#1f1f1f]">
			<div className="max-w-7xl mx-auto">
				<h2 className="py-20 md:pb-20 md:pt-0 text-4xl font-light text-center uppercase tracking-[0.25em] text-stone-100">
					Latest
				</h2>

				<div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
					<div className="md:col-span-2 lg:col-span-2 lg:row-span-2 lg:h-[calc(20rem*2+1.5rem)]">
						<NewsCard featured {...news[0]} />
					</div>

					<div className="h-[20rem]">
						<NewsCard {...news[1]} />
					</div>

					<div className="h-[20rem]">
						<NewsCard {...news[2]} />
					</div>
				</div>
				<div className="mt-20 flex justify-center">
					<button className="uppercase tracking-[0.2em] text-md font-medium transition-all duration-300 hover:text-amber-400 cursor-pointer">
						<span>MORE NEWS </span>
						<span aria-hidden="true">→</span>
					</button>
				</div>
			</div>
		</section>
	);
}
