import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import { WhatsAppFloat } from './components/ui/WhatsAppCTA'

import Home from './pages/Home'
import Plans from './pages/Plans'
import HowItWorks from './pages/HowItWorks'
import Studio from './pages/Studio'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'

import CeramicCoating from './pages/services/CeramicCoating'
import CarDetailing from './pages/services/CarDetailing'
import CarWashTopUp from './pages/services/CarWashTopUp'
import PaintProtection from './pages/services/PaintProtection'

import AreaPage from './pages/areas/AreaPage'
import BlogIndex from './pages/blog/BlogIndex'
import BlogPost from './pages/blog/BlogPost'

import PlatformBlogIndex from './platform/pages/PlatformBlogIndex'
import PlatformBlogPost from './platform/pages/PlatformBlogPost'
import PlatformLandingPage from './platform/pages/PlatformLandingPage'

import SiteLinks from './pages/SiteLinks'
import PrivacyPolicy from './pages/PrivacyPolicy'
import SignatureLanding from './pages/landing/SignatureLanding'
import SignatureBlackLanding from './pages/landing/SignatureBlackLanding'
import CeramicCoatingPuneLanding from './pages/landing/CeramicCoatingPuneLanding'
import ThankYouSuvGuideLanding from './pages/landing/ThankYouSuvGuideLanding'
import ThankYouCarWashGuideLanding from './pages/landing/ThankYouCarWashGuideLanding'
import FirstDetailLanding from './pages/landing/FirstDetailLanding'
import QuizScore from './pages/QuizScore'

import { SEO_ROUTES } from './seo/SEO_ROUTES_CONFIG'


const Layout = ({ children }) => (
  <>
    <Navbar />
    <main>{children}</main>
    <Footer />
    <WhatsAppFloat />
  </>
)

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/plans" element={<Layout><Plans /></Layout>} />
        <Route path="/how-it-works" element={<Layout><HowItWorks /></Layout>} />
        <Route path="/studio" element={<Layout><Studio /></Layout>} />
        <Route path="/faq" element={<Layout><FAQ /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        <Route path="/site-links" element={<Layout><SiteLinks /></Layout>} />
        <Route path="/privacy-policy" element={<Layout><PrivacyPolicy /></Layout>} />
        <Route path="/quiz/paint-health-score" element={<Layout><QuizScore /></Layout>} />

        <Route path="/services/ceramic-coating-pune" element={<Layout><CeramicCoating /></Layout>} />
        <Route path="/services/car-detailing-pune" element={<Layout><CarDetailing /></Layout>} />
        <Route path="/services/car-wash-top-up-pune" element={<Layout><CarWashTopUp /></Layout>} />
        <Route path="/services/paint-protection-pune" element={<Layout><PaintProtection /></Layout>} />

        <Route path="/areas/:slug" element={<Layout><AreaPage /></Layout>} />

        <Route path="/blog" element={<Layout><BlogIndex /></Layout>} />
        <Route path="/blog/:slug" element={<Layout><BlogPost /></Layout>} />

        <Route path="/articles" element={<Layout><PlatformBlogIndex /></Layout>} />
        <Route path="/articles/:slug" element={<Layout><PlatformBlogPost /></Layout>} />

        {/* Standalone ad landing pages — no nav/footer, must come before /lp/:slug */}
        <Route path="/lp/signature" element={<SignatureLanding />} />
        <Route path="/lp/signature-black" element={<SignatureBlackLanding />} />
        <Route path="/lp/ceramic-coating-pune" element={<CeramicCoatingPuneLanding />} />
        <Route path="/lp/thank-you-suv-guide" element={<ThankYouSuvGuideLanding />} />
        <Route path="/lp/thank-you-car-wash-guide" element={<ThankYouCarWashGuideLanding />} />
        <Route path="/lp/car-wash" element={<FirstDetailLanding />} />

        {/* 100 SEO-optimized pages */}
        {SEO_ROUTES.map(route => {
          const Component = route.component
          return (
            <Route
              key={route.path}
              path={route.path}
              element={<Layout><Component /></Layout>}
            />
          )
        })}

        {/* JSON-driven landing pages — keep main layout */}
        <Route path="/lp/:slug" element={<Layout><PlatformLandingPage /></Layout>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
