import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import newsletterBanner from '@/assets/stock/choir.jpg';
import NewsletterSection from '@/components/NewsletterSection';
import NewsletterIssuePreview from '@/components/NewsletterIssuePreview';
import SoulFoodIssue from '@/components/SoulFoodIssue';

const Newsletter = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <PageHeader
        title="Newsletter"
        subtitle="Stay connected with the latest news and updates from our church."
        breadcrumb={[{ label: 'Newsletter', href: '/newsletter' }]}
        image={newsletterBanner}
        imageAlt="Church choir singing"
      />
      <main className="flex-1">
        <SoulFoodIssue />
        <details className="border-y border-church-200">
          <summary className="container mx-auto cursor-pointer px-6 py-5 font-semibold text-church-800">Previous sample: Christmas Eve · December 23, 2026</summary>
          <NewsletterIssuePreview />
        </details>
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
};

export default Newsletter;