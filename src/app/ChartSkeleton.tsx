export default function ChartSkeleton() {
  return (
    <div className="border rounded-lg p-4 animate-pulse">
      <div className="h-6 w-32 bg-gray-200 rounded mb-2" />
      <div className="h-4 w-40 bg-gray-200 rounded mb-4" />
      <div
        className="h-[250px] w-full bg-gray-100 rounded-full mx-auto"
        style={{ maxWidth: 200 }}
      />
    </div>
  );
}
