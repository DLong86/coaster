import aboutImage from "../assets/about3.jpg";

export default function AboutSection() {
	return (
		<section className="bg-[#f6f3ee] py-12 lg:py-18 ">
			<div className="mx-auto max-w-7xl px-6">
				<div className="text-center">
					<div className="text-zinc-900 max-w-5xl mx-auto text-center space-y-8">
						<h2 className="text-4xl font-light uppercase tracking-[0.25em]">
							Welcome to Coaster
						</h2>
						<h3 className="text-xl uppercase tracking-[0.25em]">
							Craft Beer. Great Food. Good Company.
						</h3>
						<div className="space-y-6">
							<p>
								Across our two locations in Shimokitazawa and Aobadai, we've
								created a welcoming space where locals, travellers, and craft
								beer lovers come together to slow down, share a meal, and
								discover something new.
							</p>
							<p>
								Our taps are constantly evolving, pouring carefully selected
								craft beers from around the world alongside fresh, local
								releases from our own Kaigan Brewery in Chiba. The kitchen is
								every bit as important as the beer. From handcrafted burgers to
								seasonal dishes made for sharing.
							</p>
						</div>
						<button className="uppercase py-2 md:py-0 md:mt-4 tracking-[0.2em] text-md font-medium transition-all duration-300 hover:text-amber-400 cursor-pointer">
							<span>Our story </span>
							<span aria-hidden="true">→</span>
						</button>
					</div>

					{/* <div className="">
						<img
							src={aboutImage}
							alt="Interior of Coaster Craft Beer & Kitchen"
							className="h-full w-full object-cover"
						/>
					</div> */}
				</div>
			</div>
		</section>
	);
}
