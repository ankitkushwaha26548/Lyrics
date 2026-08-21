import Header from "../components/Header";

export default function Home() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-50">
        
        {/*main section  */}
        <section className="max-w-4xl mx-auto px-6 py-24 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Song Lyrics Finder
          </h2>

          <p className="text-gray-600 mb-8">
            Search and read lyrics of your favorite songs.
          </p>

          <a
            href="/lyrics"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md text-sm font-medium"
          >
            View Lyrics
          </a>
        </section>

        {/*info section*/}
        <section className="max-w-5xl mx-auto px-6 pb-20">
          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="bg-white p-5 rounded-md border">
              <h3 className="font-semibold text-gray-800 mb-2">
                Simple Search
              </h3>
              <p className="text-gray-600 text-sm">
                Find lyrics using song name or artist.
              </p>
            </div>

            <div className="bg-white p-5 rounded-md border">
              <h3 className="font-semibold text-gray-800 mb-2">
                Secure Login
              </h3>
              <p className="text-gray-600 text-sm">
                User login managed by MongoDB Atlas.
              </p>
            </div>

            <div className="bg-white p-5 rounded-md border">
              <h3 className="font-semibold text-gray-800 mb-2">
                Structured Data
              </h3>
              <p className="text-gray-600 text-sm">
                Lyrics fetched from XML.
              </p>
            </div>

          </div>
        </section>

      </main>
    </>
  );
}
