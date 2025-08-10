import React, { useState } from 'react';
import classNames from 'classnames';

interface Tab {
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  className?: string;
}

const Tabs: React.FC<TabsProps> = ({ tabs, className }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className={classNames('tabs-container', className)}>
      <ul className="flex border-b">
        {tabs.map((tab, index) => (
          <li
            key={index}
            className={classNames('px-4 py-2 cursor-pointer', {
              'border-b-2 border-blue-500': activeIndex === index
            })}
            onClick={() => setActiveIndex(index)}
            role="tab"
            aria-selected={activeIndex === index}
            aria-controls={`tabpanel-${index}`}
          >
            {tab.label}
          </li>
        ))}
      </ul>
      <div role="tabpanel" id={`tabpanel-${activeIndex}`} className="py-4">
        {tabs[activeIndex].content}
      </div>
    </div>
  );
};

export default Tabs;