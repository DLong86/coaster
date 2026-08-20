import kaiganLogo from "../assets/kaigan-logo.svg";

export default function Footer() {
	return (
		<footer className="bg-[#1f1f1f] py-20 text-stone-100">
			<div className="mx-auto max-w-7xl px-6">
				{/* <div className="space-y-2">
					<h2 className="text-3xl font-light tracking-[0.2em] uppercase">
						Coaster
					</h2>

					<p className="text-sm tracking-[0.15em] uppercase text-stone-400">
						Craft Beer & Kitchen
					</p>

					<p className="text-sm text-stone-500">Tokyo, Japan</p>
				</div>
				<div className="my-12 h-px w-full bg-stone-800" /> */}

				<div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
					<div className="flex items-center gap-6">
						<p className="text-xs uppercase tracking-[0.15em] text-stone-500">
							Proudly brewing with
						</p>

						<img src={kaiganLogo} alt="Kaigan Brewery" className="w-28" />
					</div>

					<a
						href="https://kaiganbrewery.com/"
						target="_blank"
						rel="noopener noreferrer"
						className="text-sm uppercase tracking-[0.15em] text-amber-400 hover:text-amber-300"
					>
						Visit Kaigan Brewery →
					</a>
				</div>

				<div className="my-12 h-px w-full bg-stone-800"></div>

				<div className="space-y-4 text-xs text-stone-500">
					<p className="">
						Drinking alcohol is prohibited by law for those under the age of 20.
					</p>
					<p>© 2026 Coaster Tokyo, Japan</p>
					<div className="flex flex-wrap gap-x-6 gap-y-2">
						<a href="#">Privacy Policy</a>
						<a href="#">Specified Commercial Transactions Act</a>
						<a href="#">Terms of Service</a>
					</div>
				</div>
			</div>
		</footer>
	);
}
