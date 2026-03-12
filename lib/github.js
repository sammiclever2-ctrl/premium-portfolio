export async function getGithubRepos() {
  const res = await fetch(
    "https://api.github.com/users/sammiclever2-ctrl/repos",
    {
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch repositories");
  }

  const data = await res.json();

  return data
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 6);
}