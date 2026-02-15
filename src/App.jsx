import { useState } from 'react';
import './index.css';


const cardData = [
  {
    title: 'Mocha',
    description: 'Developing a fintech product for the international market',
    date: 'April 24, 2024',
    imageUrl: '/img-1.jpeg',
    tags: ['#fintech', '#international', '#market'],
    archived: false,
  },
  {
    title: 'Money Forward',
    description: 'Frontend and backend for a salary payout service on demand',
    date: 'January 16, 2024',
    imageUrl: '/img-2.jpeg',
    tags: ['#finance', '#service', '#payouts'],
    archived: false,
  },
  {
    title: 'ActivePlatform',
    description:
      'Adobe integration and platform development for comprehensive subscriptions',
    date: 'November 10, 2022',
    imageUrl: '/img-4.jpeg',
    tags: ['#integration', '#platform', '#subscription'],
    archived: false,
  },
  {
    title: 'START',
    description: 'Developed an A/B testing platform for a streaming service',
    date: 'September 22, 2022',
    imageUrl: '/img-5.jpeg',
    tags: ['#A/B testing', '#streaming', '#platform'],
    archived: false,
  },
  {
    title: 'Mindbox',
    description: 'Supporting the redesign of an automated marketing platform',
    date: 'September 21, 2022',
    imageUrl: '/img-6.jpeg',
    tags: ['#marketing', '#redesign', '#automation'],
    archived: false,
  },
];

// Grouping cards into three tabs
const tabData = [
  [cardData[0], cardData[1]], // Tab 1
  [cardData[2], cardData[3]], // Tab 2
  [cardData[4]], // Tab 3
];
// начала
export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  function toggleIsOpen() {
    setIsOpen(!isOpen);
  }

  const [isActiveTab, setIsActiveTab] = useState(0); //vazhno
  // закончила
  // function handlePrevTab(){
  //   if (isActiveTab > 0)
  //   {setIsActiveTab(prev => prev-1)}
  // }

  // function handleNextTab(){
  //   if (isActiveTab < tabData.length-1) {
  //     setIsActiveTab(prev => prev + 1)
  //   }
  // }

  return (
    <>
      {isOpen ? (
        <div className="app">
          <span onClick={toggleIsOpen} className="close">
            &times;
          </span>
          <h1>State Tabs Card Display</h1>

          <div className="tab-buttons">
            {/* начала */}
            <button
              onClick={() => setIsActiveTab((prev) => 0)}
              className={`tab-button ${isActiveTab === 0 && 'active'}`}
            >
              Tab 1
            </button>
            <button
              onClick={() => setIsActiveTab((prev) => 1)}
              className={`tab-button ${isActiveTab === 1 && 'active'}`}
            >
              Tab 2
            </button>
            <button
              onClick={() => setIsActiveTab((prev) => 2)}
              className={`tab-button ${isActiveTab === 2 && 'active'}`}
            >
              Tab 3
            </button>
          </div>
          {/* закончила */}

          {/* начала */}
          {isActiveTab === 0 && <CardContainer cards={tabData[0]} />}
          {isActiveTab === 1 && <CardContainer cards={tabData[1]} />}
          {isActiveTab === 2 && <CardContainer cards={tabData[2]} />}
          {/* <CardContainer cards={tabData[isActiveTab]} />  вот так мб*/}
          {/* закончила */}
          <div className="navigation-buttons">
            <button
              disabled={isActiveTab === 0}
              onClick={() => setIsActiveTab((prev) => prev - 1)}
            >
              &lt; Previous
            </button>
            <button
              disabled={isActiveTab === tabData.length - 1}
              onClick={() => setIsActiveTab((prev) => prev + 1)}
            >
              Next &gt;
            </button>
          </div>

          <Footer />
        </div>
      ) : (
        <button onClick={toggleIsOpen}>Start</button>
      )}
    </>
  );
}

// Container component to display the cards for the active tab
function CardContainer({ cards }) {
  return (
    <div className="card-container">
      <Card cardObj={cards[0]} />
      {cards[1] && <Card cardObj={cards[1]} />}
    </div>
  );
}

// Component to render individual card information
function Card({ cardObj }) {
  return (
    <div className="card">
      <img className="card-image" src={cardObj.imageUrl} alt={cardObj.title} />
      <div className="card-content">
        <h2 className="card-title">{cardObj.title}</h2>
        <p className="card-description">{cardObj.description}</p>
        <p className="card-date">{cardObj.date}</p>

        {/* Tags section */}
        <div className="card-tags">
          <CardTag tag={cardObj.tags[0]} />
          {cardObj.tags[1] && <CardTag tag={cardObj.tags[1]} />}
          {cardObj.tags[2] && <CardTag tag={cardObj.tags[2]} />}
        </div>
      </div>
    </div>
  );
}

// Component to render individual tag
function CardTag({ tag }) {
  return <span className="card-tag">{tag}</span>;
}

// Footer component listing the technologies used in the project
function Footer() {
  return (
    <footer className="footer">
      <p>
        <strong>Technologies used:</strong> React, JSX, useState, Conditional
        Rendering, CSS Modules, Event Handling.
      </p>
    </footer>
  );
}
