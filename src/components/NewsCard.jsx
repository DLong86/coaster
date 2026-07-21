export default function NewsCard({ image, title, category, date, featured }) {
	const bandPadding = featured ? "px-4 py-4 pb-4 md:p-8" : "px-4 py-4 pb-4";
	const headingSize = featured ? "text-xl md:text-5xl" : "text-xl";
	const dateMargin = featured ? "mt-1 md:mt-4" : "mt-1";

	return (
		<article className="group flex flex-col h-full cursor-pointer overflow-hidden border border-stone-800 transition-all duration-700 hover:border-amber-400">
			<div className="overflow-hidden flex-1">
				<img
					src={image}
					alt={title}
					className="h-full w-full object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-105"
				/>
			</div>
			{/* <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-all duration-700"></div> */}

			<div className={`bg-[#262626] ${bandPadding}`}>
				<p className="mb-3 text-xs uppercase tracking-[0.3em] text-amber-400">
					{category}
				</p>

				<h3
					className={`font-light uppercase leading-tight text-white transition-transform duration-500 group-hover:-translate-y-0.5 ${headingSize}`}
				>
					{title}
				</h3>

				<p className="mt-4 text-sm uppercase tracking-[0.2em] text-stone-300">
					{date}
				</p>
			</div>
		</article>
	);
}
