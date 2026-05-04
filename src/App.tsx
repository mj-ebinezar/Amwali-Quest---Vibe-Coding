/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import TopAppBar from './components/TopAppBar';
import PointsWallet from './components/PointsWallet';
import CategoryTabs from './components/CategoryTabs';
import RewardCard from './components/RewardCard';
import CharityCard from './components/CharityCard';
import LockedRewardCard from './components/LockedRewardCard';
import BottomNav from './components/BottomNav';
import QuestsView from './components/QuestsView';
import GoalsView from './components/GoalsView';
import ProfileView from './components/ProfileView';
import DesktopSidebar from './components/DesktopSidebar';

const REWARDS = [
  {
    id: 'vox-cinema',
    title: 'VOX Cinema Ticket',
    subtitle: 'Standard 2D Admission',
    xp: 1200,
    type: 'cinema' as const,
    category: 'Entertainment',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiSwVsGCJde8wdBZ0vcpA7ZYqRTrqu5zTvsAWyradTHBANaNSdfZnz3ASGEg7LiR9nCPKcw76HfHNSw9-46WIw-cAR2lC4_PJb3jIAxrTkGR8RPWE5bLo7x3DBko45s2NyTSnybB6lLxt8G_I6U9hrwOC0j4rvEkA_RAVlGrr1vA4yRFRnyLnSkJHqoMxrE2YTWqDFz-QjfZcyeiyV5gvvKYHr_3qMmd25bWzyWxYgE5GcnLYXoScQC7vnrmBZF9Vd64VeIP5jQpg'
  },
  {
    id: 'careem-credit',
    title: 'AED 50 Careem Credit',
    subtitle: 'Ride & Food delivery credit',
    xp: 850,
    type: 'transport' as const,
    category: 'Lifestyle',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKASx3J_qNZNUcUGWsulA0ezJmEXJQ6zSwjzt_jKIDrTBvFIydNcaC-XpTAMsY8b0BYiXL7inzZ0VMhv1ORyEFGld3t5Izq9XN-h1UHa0ntTtbcOlpz0SRt3MryYp_kOpaIlS5NI89XVviJdD6Ar53o9ntLgN8fbs3toAt0iIAMpcIvC4vyaqNC3uIyjzlJp9YHHqVhU29DQlpKAxrrm88QiziefFtonTCYlFNz_j0F4vdOMg2u-QzI8t2RWaSnjl5ofSB4iVmdqU'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('Store');
  const [activeCategory, setActiveCategory] = useState('All Rewards');

  const filteredRewards = REWARDS.filter(reward => {
    if (activeCategory === 'All Rewards') return true;
    return reward.category === activeCategory;
  });

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <TopAppBar />
      
      <div className="flex w-full max-w-md md:max-w-7xl mx-auto flex-1 pt-16">
        <DesktopSidebar activeTab={activeTab} onSelectTab={setActiveTab} />
        
        <main className="flex-1 w-full pb-32 md:pb-12 pt-8 px-5 md:px-8 lg:px-12 transition-all min-w-0 overflow-x-hidden">
          {activeTab === 'Store' ? (
          <>
            <PointsWallet />
            
            <CategoryTabs 
              activeCategory={activeCategory} 
              onSelectCategory={setActiveCategory} 
            />
            
            <div id="rewards-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredRewards.map(reward => (
                <RewardCard key={reward.id} {...reward} />
              ))}
              
              {(activeCategory === 'All Rewards' || activeCategory === 'Lifestyle') && (
                <CharityCard />
              )}
              
              {(activeCategory === 'All Rewards' || activeCategory === 'Gaming') && (
                <LockedRewardCard />
              )}
            </div>
          </>
        ) : activeTab === 'Quests' ? (
          <QuestsView />
        ) : activeTab === 'Goals' ? (
          <GoalsView />
        ) : activeTab === 'Profile' ? (
          <ProfileView />
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in zoom-in duration-300">
            <h2 className="text-2xl font-bold text-primary mb-2">{activeTab}</h2>
            <p className="text-on-surface-variant">This section is coming soon.</p>
          </div>
        )}
      </main>
      </div>

      <BottomNav 
        activeTab={activeTab} 
        onSelectTab={setActiveTab} 
      />
    </div>
  );
}
