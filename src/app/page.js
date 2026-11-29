import Navbar from '../components/Navbar'
import ProductHero from '../components/ProductHero'
import TrustBadgesMarquee from '../components/TrustBadgesMarquee'
import FeaturedProducts from '../components/FeaturedProducts'
import WhyChooseWhitely from '../components/WhyChooseWhitely'
import OurProducts from '../components/OurProducts'
import ActiveIngredientsMatrix from '../components/ActiveIngredientsMatrix'
import BestSkincare from '../components/BestSkincare'
import HowToUse from '../components/HowToUse'
import TestimonialSection from '../components/TestimonialSection'
import OurStorySection from '../components/OurStorySection'
import FAQSection from '../components/FAQSection'
import InstagramFeed from '../components/InstagramFeed'
import Footer from '../components/Footer'
import LoadingScreen from '../components/LoadingScreen'


export default function Home() {
  const testimonials = [
    {
      id: 7,
      quote: "Whitely has completely transformed my skincare routine! I am obsessed with the results.",
      videoSrc: "/videos/vid1.mp4"
    },
    {
      id: 6,
      quote: "Excellent products! Highly satisfied with the results and quality.",
      videoSrc: "/videos/vid2.mp4"
    },
    {
      id: 5,
      quote: "Absolutely love Whitely products! The quality is outstanding and the results speak for themselves.",
      videoSrc: "/videos/vid3.mp4"
    },
    {
      id: 3,
      quote: "Whitely products transformed my skincare routine. Visible results in just weeks!",
      videoSrc: "/videos/vid4.mp4"
    },
    {
      id: 2,
      quote: "I'm in love with Whitely! It keeps my skin soft and glowing all day long. Highly recommend!",
      videoSrc: "/videos/vid5.mp4"
    }
  ]

  return (
    <>
      <LoadingScreen />
      <Navbar />
      <ProductHero />
      <TrustBadgesMarquee />
      <FeaturedProducts />
      <WhyChooseWhitely />
      <OurProducts />
      <ActiveIngredientsMatrix />
      <BestSkincare />
      <HowToUse />
      <TestimonialSection
        title="What Our Customers Say"
        subtitle="Real reviews from real customers who love Whitely products"
        testimonials={testimonials}
      />
      <OurStorySection />
      <FAQSection />
      <InstagramFeed />
      <Footer />
    </>
  )
}

