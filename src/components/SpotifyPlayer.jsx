const SpotifyPlayer = () => {
  return (
    <div className="w-full flex justify-center px-4 py-4 mt-4">
      <iframe 
        style={{ borderRadius: '12px' }} 
        src="https://open.spotify.com/embed/track/5xYpEeGFXmkGMBQ22NfKfO?utm_source=generator&theme=0" 
        width="100%" 
        height="152" 
        frameBorder="0" 
        allowFullScreen="" 
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
        loading="lazy"
        className="max-w-sm"
      ></iframe>
    </div>
  )
}

export default SpotifyPlayer
