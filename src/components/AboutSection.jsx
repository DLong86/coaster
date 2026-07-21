import aboutImage from "../assets/about3.jpg";

export default function AboutSection() {
	return (
		<section className="bg-[#f6f3ee] py-24">
			<div className="mx-auto max-w-7xl px-6">
				<div className="grid gap-16 lg:grid-cols-2">
					<div className="text-zinc-900 max-w-xl space-y-6">
						<h2 className="mb-6 text-4xl font-light uppercase tracking-[0.25em]">
							About us
						</h2>
						<h3>Craft Beer. Great Food. Good Company.</h3>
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
								seasonal dishes made for sharing, every plate is prepared with
								the same care as every pint we serve.
							</p>
							<p>
								Whether you're joining us for your favourite beer, trying
								something completely new, or settling in for a long evening with
								friends, we hope you'll feel right at home.
							</p>
						</div>
					</div>

					<div className="">
						<img
							src={aboutImage}
							alt="Interior of Coaster Craft Beer & Kitchen"
							className="h-full w-full object-cover"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
