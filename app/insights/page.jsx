import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'

export const metadata = {
  title: 'Insights & News - GTN Trading PLC',
  description: 'Stay updated with the latest insights, news, and thought leadership from GTN Trading PLC.',
}

export default function InsightsPage() {
  const insights = [
    {
      id: 1,
      title: 'Navigating Global Trade in 2024: Trends and Opportunities',
      excerpt: 'As international commerce continues to evolve, understanding emerging trends is crucial for businesses looking to expand their global footprint. Explore the key factors shaping modern trade.',
      image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=2070',
      category: 'Import & Export',
      date: 'March 15, 2024',
      author: 'GTN Trading Team',
    },
    {
      id: 2,
      title: 'The Power of Strategic Brand Positioning in Competitive Markets',
      excerpt: 'In crowded marketplaces, effective brand positioning can be the difference between being noticed and being forgotten. Learn how to craft a compelling brand narrative.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070',
      category: 'Advertising',
      date: 'March 10, 2024',
      author: 'Marketing Insights',
    },
    {
      id: 3,
      title: 'Creating Unforgettable Corporate Events: A Complete Guide',
      excerpt: 'From initial planning to post-event follow-up, discover the essential elements that transform ordinary corporate gatherings into memorable experiences.',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069',
      category: 'Event Organizing',
      date: 'March 5, 2024',
      author: 'Events Team',
    },
    {
      id: 4,
      title: 'Digital Transformation in Traditional Industries',
      excerpt: 'Technology is reshaping every sector of business. Explore how companies can leverage digital tools to enhance efficiency, reach new markets, and drive growth.',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070',
      category: 'Innovation',
      date: 'February 28, 2024',
      author: 'GTN Innovation Lab',
    },
    {
      id: 5,
      title: 'Building Trust in B2B Relationships: The GTN Approach',
      excerpt: 'Trust is the foundation of successful business partnerships. Learn about the principles and practices that help us build lasting relationships with our clients.',
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2070',
      category: 'Business Strategy',
      date: 'February 20, 2024',
      author: 'Leadership Team',
    },
    {
      id: 6,
      title: 'Sustainability in Global Supply Chains',
      excerpt: 'Environmental and social responsibility are no longer optional—they\'re essential. Discover how we integrate sustainability into our import/export operations.',
      image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=2070',
      category: 'Import & Export',
      date: 'February 15, 2024',
      author: 'Sustainability Team',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <AnimatedSection animation="fade" delay={0}>
      <section className="relative py-24 bg-gtn-teal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">Insights & News</h1>
            <p className="text-xl text-gtn-cream max-w-3xl mx-auto">
              Stay informed with the latest industry trends, thought leadership, and updates from GTN Trading PLC.
            </p>
          </div>
        </div>
      </section>
      </AnimatedSection>

      {/* Featured Article */}
      <AnimatedSection animation="fade-up" delay={100}>
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-gtn-cream rounded-lg shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-80 lg:h-auto">
                <Image
                  src={insights[0].image}
                  alt={insights[0].title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center mb-4">
                  <span className="inline-block bg-gtn-accent text-gtn-teal px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                  <span className="ml-3 text-sm text-gray-600">{insights[0].category}</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gtn-teal mb-4">
                  {insights[0].title}
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  {insights[0].excerpt}
                </p>
                <div className="flex items-center text-sm text-gray-600 mb-6">
                  <span>{insights[0].author}</span>
                  <span className="mx-2">•</span>
                  <span>{insights[0].date}</span>
                </div>
                <button className="inline-block bg-gtn-teal text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-200 w-fit">
                  Read More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      </AnimatedSection>

      {/* All Insights Grid */}
      <AnimatedSection animation="fade-up" delay={100}>
      <section className="py-16 bg-gtn-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gtn-teal mb-10">Latest Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {insights.slice(1).map((insight) => (
              <article
                key={insight.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-48">
                  <Image
                    src={insight.image}
                    alt={insight.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-3">
                    <span className="inline-block bg-gtn-teal text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {insight.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gtn-teal mb-3 line-clamp-2">
                    {insight.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {insight.excerpt}
                  </p>
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <span>{insight.author}</span>
                    <span className="mx-2">•</span>
                    <span>{insight.date}</span>
                  </div>
                  <button className="text-gtn-teal font-semibold hover:text-gtn-accent transition-colors duration-200">
                    Read More →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      </AnimatedSection>

      {/* Newsletter Subscription */}
      <AnimatedSection animation="scale" delay={100}>
      <section className="py-20 bg-gtn-teal">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gtn-accent rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gtn-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <h2 className="text-4xl font-bold text-white mb-6">Stay Updated</h2>
          <p className="text-xl text-gtn-cream mb-8">
            Subscribe to our newsletter for the latest insights, industry news, and updates from GTN Trading PLC.
          </p>
          <form className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gtn-accent"
                required
              />
              <button
                type="submit"
                className="bg-gtn-accent text-gtn-teal px-8 py-3 rounded-lg font-bold hover:bg-opacity-90 transition-all duration-200 whitespace-nowrap"
              >
                Subscribe
              </button>
            </div>
          </form>
        </div>
      </section>
      </AnimatedSection>

      {/* Categories Section */}
      <AnimatedSection animation="fade-up" delay={100}>
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gtn-teal mb-10 text-center">Explore by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="bg-gtn-cream hover:bg-gtn-teal hover:text-white text-gtn-teal font-semibold py-4 px-6 rounded-lg transition-colors duration-200">
              Import & Export
            </button>
            <button className="bg-gtn-cream hover:bg-gtn-teal hover:text-white text-gtn-teal font-semibold py-4 px-6 rounded-lg transition-colors duration-200">
              Advertising
            </button>
            <button className="bg-gtn-cream hover:bg-gtn-teal hover:text-white text-gtn-teal font-semibold py-4 px-6 rounded-lg transition-colors duration-200">
              Event Organizing
            </button>
            <button className="bg-gtn-cream hover:bg-gtn-teal hover:text-white text-gtn-teal font-semibold py-4 px-6 rounded-lg transition-colors duration-200">
              Innovation
            </button>
          </div>
        </div>
      </section>
      </AnimatedSection>
    </div>
  )
}
