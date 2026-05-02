// The URLs for your horror feeds
const NEWS_URL = 'https://www.dreadcentral.com/feed/';
const TRAILER_URL = 'https://www.horrorsociety.com/category/trailers/feed/';

/**
 * Fetches and displays an RSS feed using the rss2json API
 */
async function loadFeed(url, containerId, itemClass) {
    const container = document.getElementById(containerId);
    
    try {
        const response = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(url)}`);
        const data = await response.json();
        
        if (data.status === 'ok') {
            container.innerHTML = ''; // Clear the "Loading" text

            // We only show the latest 6 items to keep the page clean
            data.items.slice(0, 6).forEach(item => {
                const article = document.createElement('div');
                article.className = itemClass;
                
                // Format the date to look cleaner
                const cleanDate = item.pubDate.split(' ')[0];

                article.innerHTML = `
                    <h3><a href="${item.link}" target="_blank">${item.title}</a></h3>
                    <span class="date-stamp">Published: ${cleanDate}</span>
                `;
                container.appendChild(article);
            });
        } else {
            container.innerHTML = 'The feed is currently sleeping... check back soon.';
        }
    } catch (error) {
        console.error("Error fetching feed:", error);
        container.innerHTML = 'The connection was severed. Try refreshing.';
    }
}

// Initialize both columns
loadFeed(NEWS_URL, 'feed-container', 'news-item');
loadFeed(TRAILER_URL, 'trailer-container', 'trailer-item');
