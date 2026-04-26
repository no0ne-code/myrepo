export default function ComingSoonPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Uptime Monitor",
    "description": "Advanced website uptime and downtime monitoring tool. Track website availability, detect downtime instantly, and ensure optimal performance with real-time monitoring.",
    "url": "https://example.com",
    "sameAs": [],
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://example.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    },
    "keywords": [
      "website uptime monitor",
      "downtime monitoring tool",
      "website availability checker",
      "site uptime tracker",
      "monitor website uptime",
      "website downtime alert",
      "real-time uptime monitoring",
      "website performance monitor",
      "server uptime checker",
      "track website uptime",
      "free uptime monitoring",
      "website status monitor",
      "prevent website downtime",
      "online uptime tracker",
      "website health monitor"
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Hidden SEO content for search engines */}
      <div className="sr-only" aria-hidden="true">
        <h2>Website Uptime Monitoring Services</h2>
        <p>
          Website uptime monitor, downtime monitoring tool, website availability checker,
          site uptime tracker, monitor website uptime, website downtime alert,
          real-time uptime monitoring, website performance monitor, server uptime checker,
          track website uptime, free uptime monitoring, website status monitor,
          prevent website downtime, online uptime tracker, website health monitor,
          website uptime tracker, monitor site downtime, real-time website monitoring tool,
          online website availability checker, server downtime detection software,
          track website performance and uptime, free website uptime checker,
          website status monitoring service, monitor website health and uptime,
          instant downtime alerts for websites, 24/7 website uptime monitoring,
          cloud-based uptime monitoring tool, website response time monitor,
          detect website outages in real time, automated uptime tracking for websites,
          monitor multiple websites uptime, SSL uptime and downtime monitor,
          website performance tracking tool, synthetic uptime monitoring service,
          API uptime and downtime checker, website uptime monitoring for businesses,
          real user monitoring (RUM) tool, website speed and uptime check,
          global uptime monitoring from multiple locations, minute-by-minute website monitoring,
          website availability monitoring service, downtime alert system for websites,
          website performance and SEO monitoring, track load time and uptime together,
          uptime monitoring with status page, website health check and monitoring
        </p>
      </div>

      <main className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
        <div className="text-center max-w-2xl mx-auto">
          {/* Decorative line */}
          <div className="w-16 h-px bg-foreground/20 mx-auto mb-12" />
          
          {/* Main headline */}
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-foreground mb-6">
            Coming Soon
          </h1>
          
          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground font-light tracking-wide">
            Home of something awesome
          </p>
          
          {/* Decorative line */}
          <div className="w-16 h-px bg-foreground/20 mx-auto mt-12" />
          
          {/* Subtle animated dots indicator */}
          <div className="flex items-center justify-center gap-2 mt-16">
            <span className="w-2 h-2 rounded-full bg-foreground/30 animate-pulse" style={{ animationDelay: '0ms' }} />
            <span className="w-2 h-2 rounded-full bg-foreground/30 animate-pulse" style={{ animationDelay: '150ms' }} />
            <span className="w-2 h-2 rounded-full bg-foreground/30 animate-pulse" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      </main>
    </>
  );
}
