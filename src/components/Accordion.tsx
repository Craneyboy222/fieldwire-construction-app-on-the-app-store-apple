import React, { useState } from 'react';

interface AccordionProps {
  title: string;
  content: string;
}

const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b">
      <button
        aria-expanded={isOpen}
        aria-controls="accordion-content"
        className="flex justify-between w-full text-left p-4"
        onClick={() => setIsOpen(!isOpen)}
      >
        {title}
        <span>{isOpen ? '-' : '+'}</span>
      </button>
      {isOpen && (
        <div id="accordion-content" className="p-4">
          {content}
        </div>
      )}
    </div>
  );
};

export default Accordion;