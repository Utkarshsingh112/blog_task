import { useState } from "react";

export default function BlogGrid() {
  const [visible, setVisible] = useState(6);

  const blogs = [
    {
      id: 1,
      title: "66 Lottery Hack: Can These Tricks Make You Win?",
      date: "July 2025",
      category: "Scam Alert",
      excerpt:
        "AI predicts winning numbers? These lottery tricks promise guaranteed results. Here's the reality behind them.",
      image: "./img1.jpeg",
    },
    {
      id: 2,
      title: "66 Lottery Real Or Fake: Is It Legit Or A Scam?",
      date: "July 2025",
      category: "Investigation",
      excerpt:
        "Social media is flooded with fast money claims. We break down whether this platform is legit or not.",
      image: "/img2.jpeg",
    },
    {
      id: 3,
      title: "66 Lottery Real Hai Ya Fake?",
      date: "July 2025",
      category: "Awareness",
      excerpt:
        "Invest karne se pehle sach jaan lo. Yeh schemes kaise logon ko trap karti hain — full breakdown.",
      image: "/img3.jpeg",
    },
    {
      id: 4,
      title: "Telegram Investment Scams",
      date: "June 2025",
      category: "Scam Alert",
      excerpt:
        "Telegram groups promising double returns are exploding. Here’s how they trap you.",
      image: "/img4.jpeg",
    },
    {
      id: 5,
      title: "Fake Trading Apps",
      date: "June 2025",
      category: "Investigation",
      excerpt:
        "Apps showing fake profits to lure deposits. We tested them so you don’t have to.",
      image: "/img5.jpeg",
    },
    {
      id: 6,
      title: "UPI Refund Scams",
      date: "May 2025",
      category: "Awareness",
      excerpt:
        "Fraudsters pretending to send refunds. One click and your account is gone.",
      image: "/img6.jpeg",
    },
    {
      id: 7,
      title: "Crypto Giveaway Frauds",
      date: "May 2025",
      category: "Crypto",
      excerpt:
        "Send 0.1 BTC get 1 BTC back? Classic scam. Here’s how they operate.",
      image: "/img7.jpeg",
    },
    {
      id: 8,
      title: "Job Offer Scams",
      date: "April 2025",
      category: "Jobs",
      excerpt:
        "Fake HRs asking for registration fees. Spot the red flags instantly.",
      image: "/img8.jpeg",
    },
  ];
  const isExpanded = visible === blogs.length;

  return (
    <section className="w-full px-4 mt-16 flex justify-center">
      <div className="max-w-6xl w-full">
        <h2 className="text-3xl md:text-4xl font-bold text-red-500 mb-10">
          Color Prediction Scams
        </h2>

        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {blogs.slice(0, visible).map((blog) => (
            <div
              key={blog.id}
              className="bg-[#111827] rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-4">
                <p className="text-xs text-gray-400">
                  {blog.date} • {blog.category}
                </p>
                <h2 className="text-white font-bold text-lg mt-1">
                  {blog.title}
                </h2>
                <p className="text-gray-300 text-sm mt-2 line-clamp-3">
                  {blog.excerpt}
                </p>
                <button className="text-red-500 mt-3 font-semibold">
                  Read More!
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-10">
          <button
            onClick={() =>
              isExpanded ? setVisible(6) : setVisible(blogs.length)
            }
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-full font-semibold"
          >
            {isExpanded ? "View Less" : "View More"}
          </button>
        </div>
      </div>
    </section>
  );
}



