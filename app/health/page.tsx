async function getHealthData() {
  return {
    status: "healthy",
    timestamp: new Date().toISOString(),
  };
}

export default async function HealthPage() {
  const data = await getHealthData();

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold">Health Check</h1>

      <div className="mt-6 rounded-lg border p-6">
        <p>Status: {data.status}</p>
        <p>Checked: {data.timestamp}</p>
      </div>
    </main>
  );
}