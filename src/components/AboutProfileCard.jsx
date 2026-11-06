import React, { useState, useEffect } from 'react';
import ProfileCard from './ProfileCard/ProfileCard';
import { bio } from '../../data/index.js';

export default function AboutProfileCard() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const isDark = document.documentElement.classList.contains('dark');
      setTheme(isDark ? 'dark' : 'light');
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <ProfileCard
      name={bio.name}
      title={bio.role}
      handle="awenmirasol234"
      status="Available for roles"
      statusColor="#22c55e"
      contactText="Email"
      avatarUrl={bio.avatar}
      holo={0.75}
      glare={0.45}
      tiltStrength={12}
      parallax={8}
      radius={16}
      enableTilt={true}
      intro={true}
      showUserInfo={true}
      enableMobileTilt={false}
      theme={theme}
      className="mx-auto md:mx-0"
      onContactClick={() => {
        window.location.href = `mailto:${bio.email}`;
      }}
    />
  );
}

