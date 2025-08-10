import React from 'react';

interface TimelineEvent {
  time: string;
  title: string;
  description?: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <div className="relative">
      <div className="border-l-2 border-gray-300 absolute h-full left-4 top-0"></div>
      <ul className="list-none m-0 p-0">
        {events.map((event, index) => (
          <li key={index} className="mb-8 ml-8">
            <div className="absolute w-6 h-6 bg-indigo-600 rounded-full mt-1.5 -left-3 border-2 border-white"></div>
            <p className="text-gray-600 font-semibold text-sm mb-1">{event.time}</p>
            <h4 className="text-xl font-semibold text-gray-800 mb-1">{event.title}</h4>
            {event.description && <p className="text-gray-600">{event.description}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Timeline;
