import React, { useState } from 'react';
import './HelpContent.css';

function HelpContent({ content, loading, isDarkMode, searchQuery }) {
  const [selectedArticle, setSelectedArticle] = useState(null);

  const filteredContent = searchQuery
    ? content.filter(
        (item) =>
          item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : content;

  return (
    <main className="help-content">
      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading help content...</p>
        </div>
      ) : selectedArticle ? (
        <div className="article-view">
          <button className="back-button" onClick={() => setSelectedArticle(null)}>
            ← Back
          </button>
          <article className="article">
            <h1>{selectedArticle.title}</h1>
            <div className="article-meta">
              <span className="article-date">{selectedArticle.date}</span>
              {selectedArticle.readTime && (
                <span className="article-read-time">{selectedArticle.readTime} min read</span>
              )}
            </div>
            {selectedArticle.image && (
              <img src={selectedArticle.image} alt={selectedArticle.title} className="article-image" />
            )}
            <div className="article-body" dangerouslySetInnerHTML={{ __html: selectedArticle.content }} />
          </article>
        </div>
      ) : (
        <div className="content-grid">
          {filteredContent.length === 0 ? (
            <div className="empty-state">
              <p className="empty-icon">📚</p>
              <h2>No help articles found</h2>
              <p>Try searching for something else or select a different category.</p>
            </div>
          ) : (
            filteredContent.map((item) => (
              <div
                key={item.id}
                className="content-card"
                onClick={() => setSelectedArticle(item)}
              >
                {item.icon && <div className="card-icon">{item.icon}</div>}
                <h3 className="card-title">{item.title}</h3>
                <p className="card-description">{item.description}</p>
                {item.date && <span className="card-date">{item.date}</span>}
              </div>
            ))
          )}
        </div>
      )}
    </main>
  );
}

export default HelpContent;
