import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const ROUTE_META = [
  {
    slug: 'about',
    title: 'About Us | Maruthi Homoeo Centre Pharmacy & Clinic, Rajajinagar',
    description: 'Learn about Maruthi Homoeo Centre in Rajajinagar, Bengaluru—our classical constitutional methodology, three wings (wholesale, retail dispensary, clinic), and authorized German & Indian brand partners.'
  },
  {
    slug: 'treatments',
    title: 'Treatments & Conditions | Maruthi Homoeo, Rajajinagar Bengaluru',
    description: 'Explore gentle, steroid-free homoeopathic care at Maruthi Homoeo for diabetes, kidney stones, hypertension, arthritis, skin, hair fall, allergies, PCOS, thyroid & pediatric immunity.'
  },
  {
    slug: 'faq',
    title: 'FAQ | Maruthi Homoeo Centre, Rajajinagar Bengaluru',
    description: 'Frequently asked questions about Maruthi Homoeo pharmacy timings, doctor consultation hours, wholesale medicine orders, courier delivery & classical homoeopathy.'
  },
  {
    slug: 'contact',
    title: 'Contact & Order Medicines | Maruthi Homoeo Centre, Rajajinagar',
    description: 'Order genuine German & Indian homoeopathic medicines or book a doctor consultation at Maruthi Homoeo Centre, ESI Hospital Main Rd, Rajajinagar, Bengaluru. Call +91 97400 09664.'
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy | Maruthi Homoeo Centre, Rajajinagar',
    description: 'Privacy Policy for Maruthi Homoeo Centre Pharmacy - Clinic in Rajajinagar, Bengaluru.'
  },
  {
    slug: 'terms',
    title: 'Terms & Conditions | Maruthi Homoeo Centre, Rajajinagar',
    description: 'Terms and Conditions for Maruthi Homoeo Centre Pharmacy - Clinic in Rajajinagar, Bengaluru.'
  }
]

function escapeHtmlAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function generateRouteEntrypoints() {
  return {
    name: 'generate-route-entrypoints',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist')
      const indexPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexPath)) return

      const baseHtml = fs.readFileSync(indexPath, 'utf8')
      for (const route of ROUTE_META) {
        const routeUrl = `https://maruthihomoeo.com/${route.slug}`
        const safeTitle = escapeHtmlAttr(route.title)
        const safeDesc = escapeHtmlAttr(route.description)

        const html = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(/<meta name="title" content="[^"]*"\s*\/?>/, `<meta name="title" content="${safeTitle}" />`)
          .replace(/<meta name="description"\s+content="[^"]*"\s*\/?>/, `<meta name="description" content="${safeDesc}" />`)
          .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${routeUrl}" />`)
          .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${routeUrl}" />`)
          .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${safeTitle}" />`)
          .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${safeTitle}" />`)

        const routeDir = path.join(distDir, route.slug)
        fs.mkdirSync(routeDir, { recursive: true })
        fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8')
      }
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    generateRouteEntrypoints(),
  ],
})
