import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import FeaturedPackages from '../components/FeaturedPackages';
import DestinationsSection from '../components/Destinations';
import TripSteps from '../components/TripSteps';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';

const Home = () => (
  <main>
    <Hero />
    <Services />
    <FeaturedPackages />
    <DestinationsSection />
    <TripSteps />
    <Testimonials />
    <Newsletter />
  </main>
);

export default Home;
