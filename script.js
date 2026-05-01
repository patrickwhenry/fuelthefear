const FEED_URL = 'https://www.dreadcentral.com/feed/'; // You can swap this for any horror RSS feed

async function loadFeed() {
    const response = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(FEED_URL)}`);
    const data = await response.json();
    const container = document.getElementById('feed-container');
    
    container.innerHTML = ''; // Clear loading text

    data.items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'news-item';
        div.innerHTML = `
            <h3><a href="${item.link}" target="_blank">${item.title}</a></h3>
            <p>${item.pubDate.split(' ')[0]}</p>
        `;
        container.appendChild(div);
    });
}

loadFeed();