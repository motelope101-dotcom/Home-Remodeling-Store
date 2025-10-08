function Gallery() {
  const images = ['kitchen.jpg', 'bathroom.jpg', 'livingroom.jpg'];

  return (
    <main style={{ padding: '2rem' }}>
      <h2>Gallery</h2>
      <div style={{ display: 'flex', gap: '1rem' }}>
        {images.map((img, i) => (
          <img
            key={i}
            src={`/remodel-images/${img}`}
            alt={`Remodel ${i}`}
            style={{ width: '200px', height: 'auto' }}
          />
        ))}
      </div>
    </main>
  );
}

export default Gallery;