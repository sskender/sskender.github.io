document.addEventListener("DOMContentLoaded", () => {
    const spotifyBadge = document.getElementById("spotify-badge");
    const songTitle = document.getElementById("spotify-song-title");
    const artistName = document.getElementById("spotify-artist-name");

    const fetchSpotifyData = async () => {
        try {
            const response = await fetch(
                "https://fu737dkvsrvo5axhjyjekhgr6e0kwwgl.lambda-url.eu-central-1.on.aws/",
            );
            const data = await response.json();

            if (data.is_playing) {
                songTitle.textContent = data.title;
                artistName.textContent = data.author;
                spotifyBadge.setAttribute("aria-label", "Open in Spotify");
                spotifyBadge.style.display = "flex";
                spotifyBadge.title = `Listening to: ${data.title} by ${data.author}`;

                if (data.link) {
                    spotifyBadge.href = data.link;
                } else {
                    spotifyBadge.removeAttribute("href");
                }
            } else {
                spotifyBadge.style.display = "none";
                spotifyBadge.removeAttribute("href");
            }
        } catch (error) {
            spotifyBadge.style.display = "none";
        }
    };

    fetchSpotifyData();
    setInterval(fetchSpotifyData, 10000);
});
