export default function Home() {
  return (
    <main className="min-h-screen px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold sm:text-5xl">
          Welcome to My Nextjs Project
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-gray-600">
          This is the starting point for my Next.js application.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border p-6">
            <h2 className="text-xl font-semibold">About</h2>
            <p className="mt-2 text-gray-600">
              Learn more about this project.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h2 className="text-xl font-semibold">Projects</h2>
            <p className="mt-2 text-gray-600">
              Explore the projects section.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h2 className="text-xl font-semibold">Contact</h2>
            <p className="mt-2 text-gray-600">
              Get in touch through the contact page.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}