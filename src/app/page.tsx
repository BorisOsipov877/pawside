"use client";

import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [petName, setPetName] = useState("");
  const [petType, setPetType] = useState("Dog");
  const [service, setService] = useState("Full groom");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: connect this to the database
    console.log({
      name,
      email,
      phone,
      petName,
      petType,
      service,
      date,
      time,
      notes,
    });
    setSubmitted(true);
  };

  const scrollToBooking = () => {
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* ---------------- NAV ---------------- */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🐾</span>
            <span className="text-2xl font-extrabold tracking-tight">
              Pawside
            </span>
          </div>

          <div className="flex items-center justify-end gap-8 w-[520px]">
            <a href="#services" className="font-semibold whitespace-nowrap">
              Services
            </a>
            <a href="#gallery" className="font-semibold whitespace-nowrap">
              Gallery
            </a>
            <a href="#reviews" className="font-semibold whitespace-nowrap">
              Reviews
            </a>
            <a href="#contact" className="font-semibold whitespace-nowrap">
              Contact
            </a>
            <div
              onClick={scrollToBooking}
              className="gradient-btn text-white font-bold px-6 py-3 rounded-full cursor-pointer whitespace-nowrap outline-none"
            >
              Book now
            </div>
            <div
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-2xl cursor-pointer select-none outline-none"
            >
              ☰
            </div>
          </div>
        </div>

        {menuOpen && (
          <div className="px-8 pb-4 flex flex-col gap-3">
            <a href="#services">Services</a>
            <a href="#gallery">Gallery</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
          </div>
        )}
      </header>

      {/* ---------------- HERO ---------------- */}
      <section className="gradient-hero">
        <div className="max-w-7xl mx-auto px-8 py-20 flex items-center gap-16">
          <div>
            <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 mb-6 card-shadow">
              <span className="live-dot h-2 w-2 rounded-full bg-green-500" />
              <span className="text-sm font-bold text-green-700">
                Only 3 spots left this week
              </span>
            </div>
            <h1 className="text-6xl font-bold leading-tight mb-6">
              Your dog leaves happier than they arrived.
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Grooming, boarding and daycare on Willowmead Lane. Small salon,
              two groomers, no cages, and the same faces every visit.
            </p>
            <div className="flex gap-4">
              <div
                onClick={scrollToBooking}
                className="gradient-btn text-white font-bold px-8 py-4 rounded-full cursor-pointer text-lg outline-none"
              >
                Book a visit
              </div>
              <a
                href="#services"
                className="border-2 border-purple-200 font-bold px-8 py-4 rounded-full text-lg"
              >
                See services
              </a>
            </div>
            <div className="flex items-center gap-3 mt-8">
              <span className="text-yellow-400 text-xl">★★★★★</span>
              <span className="font-bold">4.9</span>
              <span className="text-gray-500">from 212 reviews</span>
            </div>
          </div>

          <div className="w-[560px] shrink-0">
            <img
              src="/img/hero.jpg"
              className="rounded-3xl card-shadow w-full"
            />
          </div>
        </div>
      </section>

      {/* ---------------- LIVE STATS ---------------- */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="w-[560px] mx-auto bg-purple-50 rounded-3xl px-10 py-6 flex items-center justify-between">
            <div className="text-center">
              <div className="text-3xl font-extrabold">12</div>
              <div className="text-sm text-gray-500">pups in today</div>
            </div>
            <div className="h-10 w-px bg-purple-200" />
            <div className="text-center">
              <div className="text-3xl font-extrabold">1,840</div>
              <div className="text-sm text-gray-500">grooms since 2021</div>
            </div>
            <div className="h-10 w-px bg-purple-200" />
            <div className="text-center">
              <div className="text-3xl font-extrabold flex items-center gap-2">
                <span className="live-dot h-2 w-2 rounded-full bg-green-500" />
                3
              </div>
              <div className="text-sm text-gray-500">slots left</div>
            </div>
          </div>
          <p className="text-center text-xs text-gray-400 mt-3">
            Updated 4 minutes ago
          </p>
        </div>
      </section>

      {/* ---------------- SERVICES ---------------- */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-bold text-center mb-4">What we do</h2>
          <p className="text-center text-gray-600 mb-14 text-lg">
            Three things, done properly, by people who know your pet’s name.
          </p>

          <div className="grid grid-cols-3 gap-8">
            <div className="rounded-3xl overflow-hidden card-shadow bg-white">
              <img
                src="/img/grooming.jpg"
                className="w-full h-56 object-cover"
              />
              <div className="p-8">
                <div className="text-3xl mb-3">✂️</div>
                <h3 className="text-2xl font-bold mb-3">Grooming</h3>
                <p className="text-gray-600 mb-5 leading-relaxed">
                  Full groom, bath and brush, nail trim, ear clean.
                  Breed-specific cuts and a hand-dry finish for anxious dogs.
                </p>
                <div className="font-extrabold text-xl">from £38</div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden card-shadow bg-white">
              <img
                src="/img/boarding.jpg"
                className="w-full h-56 object-cover"
              />
              <div className="p-8">
                <div className="text-3xl mb-3">🏡</div>
                <h3 className="text-2xl font-bold mb-3">Boarding</h3>
                <p className="text-gray-600 mb-5 leading-relaxed">
                  Overnight stays in a home setting, not a kennel block. Sofa
                  access, two walks a day, photos every evening.
                </p>
                <div className="font-extrabold text-xl">from £42 / night</div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden card-shadow bg-white">
              <img src="/img/daycare.jpg" className="w-full h-56 object-cover" />
              <div className="p-8">
                <div className="text-3xl mb-3">🎾</div>
                <h3 className="text-2xl font-bold mb-3">Daycare</h3>
                <p className="text-gray-600 mb-5 leading-relaxed">
                  Nine to five, supervised play in small groups matched by size
                  and temperament. Nap room from one o’clock.
                </p>
                <div className="font-extrabold text-xl">from £26 / day</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- GALLERY ---------------- */}
      <section id="gallery" className="py-20 bg-purple-50">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-bold text-center mb-14">
            Fresh out of the salon
          </h2>
          <div className="flex gap-6">
            <img
              src="/img/review-1.jpg"
              className="w-1/4 h-72 object-cover rounded-2xl"
            />
            <img
              src="/img/review-2.jpg"
              className="w-1/4 h-72 object-cover rounded-2xl"
            />
            <img
              src="/img/salon.jpg"
              className="w-1/4 h-72 object-cover rounded-2xl"
            />
            <img
              src="/img/review-3.jpg"
              className="w-1/4 h-72 object-cover rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* ---------------- REVIEWS ---------------- */}
      <section id="reviews" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <h2 className="text-4xl font-bold">Recent reviews</h2>
            <span className="live-dot h-2 w-2 rounded-full bg-green-500" />
          </div>
          <p className="text-center text-gray-500 mb-14">
            Pulled from Google · 4.9 average · 212 total
          </p>

          <div className="flex gap-6">
            <div className="w-[340px] shrink-0 bg-purple-50 rounded-3xl p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="/img/review-1.jpg"
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold">Sarah M.</div>
                  <div className="text-sm text-gray-500">2 days ago</div>
                </div>
              </div>
              <div className="text-yellow-400 mb-3">★★★★★</div>
              <p className="text-gray-700 leading-relaxed">
                Bella came back softer than she has ever been, and — more to the
                point — she walked in on her own this time. That never happens.
              </p>
            </div>

            <div className="w-[340px] shrink-0 bg-purple-50 rounded-3xl p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="/img/review-2.jpg"
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold">Tom &amp; Priya</div>
                  <div className="text-sm text-gray-500">5 days ago</div>
                </div>
              </div>
              <div className="text-yellow-400 mb-3">★★★★★</div>
              <p className="text-gray-700 leading-relaxed">
                Boarded Alfie for nine nights. Photo every evening, and he came
                home tired rather than wired. We have stopped looking elsewhere.
              </p>
            </div>

            <div className="w-[340px] shrink-0 bg-purple-50 rounded-3xl p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="/img/review-3.jpg"
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold">Dan R.</div>
                  <div className="text-sm text-gray-500">1 week ago</div>
                </div>
              </div>
              <div className="text-yellow-400 mb-3">★★★★★</div>
              <p className="text-gray-700 leading-relaxed">
                They spotted a hot spot under Milo’s collar before we did and
                told us to get it looked at. Booked the vet the same afternoon.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- BOOKING ---------------- */}
      <section id="book" className="py-20 gradient-hero">
        <div className="max-w-3xl mx-auto px-8">
          <h2 className="text-4xl font-bold text-center mb-4">Book a visit</h2>
          <p className="text-center text-gray-600 mb-10">
            Tell us about your pet and we will confirm by text within the hour.
          </p>

          <div className="bg-white rounded-3xl card-shadow p-10">
            {submitted ? (
              <div className="text-center py-10">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold mb-2">You’re booked in!</h3>
                <p className="text-gray-600">
                  We’ve got your request and we’ll text you a confirmation
                  shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold mb-2">
                      Your name
                    </label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">
                      Email
                    </label>
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">
                      Phone
                    </label>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">
                      Pet’s name
                    </label>
                    <input
                      value={petName}
                      onChange={(e) => setPetName(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Pet</label>
                    <select
                      value={petType}
                      onChange={(e) => setPetType(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
                    >
                      <option>Dog</option>
                      <option>Cat</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">
                      Service
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
                    >
                      <option>Full groom</option>
                      <option>Bath and brush</option>
                      <option>Boarding</option>
                      <option>Daycare</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Date</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Time</label>
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label className="block text-sm font-bold mb-2">
                    Anything we should know?
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={4}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
                  />
                </div>

                <div
                  onClick={handleSubmit}
                  className="gradient-btn text-white font-bold text-lg py-4 rounded-full text-center mt-7 cursor-pointer outline-none"
                >
                  Request this slot
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            Questions we get
          </h2>
          {[
            {
              q: "My dog hates the dryer. Can you work around that?",
              a: "Yes. We hand-dry anxious dogs and we will take as long as it takes. Tell us in the booking notes and we will schedule you into a quiet slot.",
            },
            {
              q: "Do you take cats?",
              a: "For grooming, yes, on Tuesdays and Thursdays only, when the salon is quiet. We do not board cats.",
            },
            {
              q: "What if we are running late?",
              a: "Call us. We hold a slot for fifteen minutes; past that we may need to move you to the next opening.",
            },
            {
              q: "Do you need vaccination records?",
              a: "For boarding and daycare, yes — bring them to the first visit or email them ahead. Grooming does not require them.",
            },
          ].map((item, i) => (
            <div key={i} className="border-b border-gray-100 py-5">
              <div
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                className="flex items-center justify-between cursor-pointer font-bold text-lg outline-none"
              >
                {item.q}
                <span className="text-purple-400">
                  {openFaq === i ? "−" : "+"}
                </span>
              </div>
              {openFaq === i && (
                <p className="text-gray-600 mt-3 leading-relaxed">{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- CONTACT ---------------- */}
      <section id="contact" className="py-20 bg-purple-50">
        <div className="max-w-7xl mx-auto px-8 flex gap-16">
          <div className="w-[420px] shrink-0">
            <h2 className="text-4xl font-bold mb-6">Come and see us</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We are the shopfront with the green door, two doors down from the
              bakery. Parking on the street after nine.
            </p>
            <div className="space-y-3 font-semibold">
              <div>18 Willowmead Lane, Bristol BS1 4XN</div>
              <div>0117 496 0184</div>
              <div>hello@pawside.example</div>
            </div>
            <div className="mt-8 space-y-2 text-gray-600">
              <div className="flex justify-between">
                <span>Monday – Friday</span>
                <span className="font-semibold">8:00 – 18:00</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span className="font-semibold">9:00 – 16:00</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="font-semibold">Boarding pickup only</span>
              </div>
            </div>
          </div>
          <img
            src="/img/salon.jpg"
            className="rounded-3xl object-cover w-full h-[420px]"
          />
        </div>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="bg-[#241c3b] text-white py-12">
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🐾</span>
            <span className="text-xl font-extrabold">Pawside</span>
          </div>
          <div className="flex gap-8 text-sm">
            <a href="#services">Services</a>
            <a href="#gallery">Gallery</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="flex gap-3">
            <input
              placeholder="Email for the newsletter"
              className="rounded-full px-4 py-2 text-white/90 border border-white/20 outline-none w-[240px]"
            />
            <div className="gradient-btn px-5 py-2 rounded-full font-bold cursor-pointer">
              Join
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 mt-8 pt-6 border-t border-white/10 text-sm text-white/50">
          Demo project — not a real business.
        </div>
      </footer>
    </div>
  );
}
