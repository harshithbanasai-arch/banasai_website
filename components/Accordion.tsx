"use client";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { faqItems } from "components/faq";

interface AccordionItemProps {
  title: string;
  content: React.ReactNode;
  isOpen: boolean;
  toggleOpen: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, content, isOpen, toggleOpen }) => {
  return (
    <div className="mb-4">
      <div className="w-full rounded-card overflow-hidden bg-surface border border-border">
        <button
          className="w-full text-left p-4 flex justify-between items-center"
          onClick={toggleOpen}
          aria-expanded={isOpen}
        >
          <span className="text-lg font-semibold text-body-text font-sora">{title}</span>
          <span className={`transform transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
            <FaChevronDown className="text-xl text-muted-text" />
          </span>
        </button>
        {isOpen && (
          <div className="p-4 pt-0">
            <div className="text-muted-text font-light font-inter">{content}</div>
          </div>
        )}
      </div>
    </div>
  );
};

const defaultAccordionItems = faqItems.map(({ question, answer }) => ({
  title: question,
  content: <p>{answer}</p>,
}));

interface AccordionProps {
  items?: { title: string; content: React.ReactNode }[];
}

// Every answer starts open, so search engines and AI answer engines read the
// full FAQ as visible text. Visitors can still fold an item away.
const Accordion: React.FC<AccordionProps> = ({ items = defaultAccordionItems }) => {
  const [closed, setClosed] = useState<Set<number>>(() => new Set());

  const toggleItem = (index: number) => {
    setClosed((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <div className="w-[90%]">
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          content={item.content}
          isOpen={!closed.has(index)}
          toggleOpen={() => toggleItem(index)}
        />
      ))}
    </div>
  );
};

export default Accordion;
