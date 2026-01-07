"use client";

import { useState, useMemo } from 'react';
import type { TimelineItem } from '@/lib/sizu';

type SourceFilter = "all" | "post" | "sizu";

const SourceIcon = ({ source }: { source: "post" | "sizu" }) => {
  const icon = source === 'post' ? '✍️' : '🔗';
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white border shadow-sm">
      <span className="text-xl">{icon}</span>
    </div>
  );
};

const Timeline = ({ items }: { items: TimelineItem[] }) => {
  const [activeSource, setActiveSource] = useState<SourceFilter>('all');

  const filteredItems = useMemo(() => {
    if (activeSource === 'all') {
      return items;
    }
    return items.filter(item => item.source === activeSource);
  }, [items, activeSource]);

  const groupedItems = useMemo(() => {
    return filteredItems.reduce((acc, item) => {
      const year = new Date(item.date).getFullYear().toString();
      if (!acc[year]) {
        acc[year] = [];
      }
      acc[year].push(item);
      return acc;
    }, {} as Record<string, TimelineItem[]>);
  }, [filteredItems]);

  const sortedYears = Object.keys(groupedItems).sort((a, b) => Number(b) - Number(a));

  const getFormattedDate = (dateString: string) => {
    const date = new Date(dateString);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  }

  const baseTabClasses = "flex items-center space-x-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200";
  const activeTabClasses = "bg-gray-100 shadow-sm border border-gray-200";
  const inactiveTabClasses = "border bg-white hover:bg-gray-50";


  return (
    <div className="w-full">
      {/* Filter Tabs */}
      <div className="mb-12 flex justify-center space-x-2">
        {(['all', 'post', 'sizu'] as SourceFilter[]).map((source) => (
          <button
            key={source}
            onClick={() => setActiveSource(source)}
            className={`${baseTabClasses} ${activeSource === source ? activeTabClasses : inactiveTabClasses}`}
          >
            <span>
              {source === 'all' && '📋'}
              {source === 'post' && '✍️'}
              {source === 'sizu' && '🔗'}
            </span>
            <span>
              {source === 'all' && 'All'}
              {source === 'post' && 'Post'}
              {source === 'sizu' && 'しずかなインターネット'}
            </span>
          </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="space-y-16">
        {sortedYears.map(year => (
          <section key={year} className="relative">
            {/* Year Heading */}
            <h2 className="pl-6 text-4xl font-bold text-gray-800 md:pl-0">{year}</h2>

            {/* Vertical Line */}
            <div className="absolute left-5 top-0 -bottom-8 w-px bg-gray-200 md:left-5"></div>
            
            <div className="mt-8 space-y-12">
              {groupedItems[year].map(item => (
                <div key={item.id} className="relative pl-14 md:pl-16">
                  {/* Node */}
                  <div className="absolute left-0 top-1">
                    <SourceIcon source={item.source} />
                  </div>

                  <div className="md:flex md:items-start md:space-x-8">
                    {/* Date and Source Label (Left Column on md+) */}
                    <div className="mb-2 md:mb-0 md:w-32 md:text-right flex-shrink-0">
                      <p className="text-sm font-semibold text-gray-600">{getFormattedDate(item.date)}</p>
                      <p className="text-xs text-gray-400">{item.sourceLabel}</p>
                    </div>

                    {/* Card (Right Column on md+) */}
                    <div className="flex-grow">
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className="block">
                        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md">
                          <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                          <p className="mt-1 text-sm text-gray-500 truncate">{item.url.replace(/^https?:\/\//, '')}</p>
                          <p className="mt-3 text-sm text-gray-600 line-clamp-2">{item.excerpt}</p>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
