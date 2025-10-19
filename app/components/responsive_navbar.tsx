'use client';

import React from 'react';
import { Navbar05 } from '@/components/ui/shadcn-io/navbar-05';
import { useAuth } from '../contexts/AuthContext';
import LandingNavbar from './landing_navbar';

const ResponsiveNavbar = () => {
  const { isAuthenticated } = useAuth();

  // If authenticated, show the shadcn/ui navbar
  if (isAuthenticated) {
    return <Navbar05 key="dashboard-navbar" />;
  }

  // If not authenticated, show the custom landing page navbar
  return <LandingNavbar key="landing-navbar" />
}

export default ResponsiveNavbar
