// app/projects/page.tsx
export const metadata = { title: "Projects | Your Name" };

const projects = [
  { id: 1, name: "Project one", description: "One sentence about it." },
  { id: 2, name: "Project two", description: "One sentence about it." },
  { id: 3, name: "Project three", description: "One sentence about it." },
];

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-6 text-3xl font-bold">Projects</h1>
      {projects.map((project) => (
        <div key={project.id} className="mb-4 rounded border bg-white p-4">
          <h2 className="text-xl font-semibold">{project.name}</h2>
          <p className="text-gray-700">{project.description}</p>
        </div>
      ))}
    </main>
  );
}
