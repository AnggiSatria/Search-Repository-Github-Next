import SearchLayout from "@/packages/ui/components/layout/HTMLSearchBarForm";

interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
}

export default async function Home({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const query = searchParams.q || "";
  let users: GitHubUser[] = [];

  if (query) {
    const res = await fetch(
      `https://api.github.com/search/users?q=${query}&per_page=5`,
      { cache: "no-store" }
    );
    if (res.ok) {
      const data = await res.json();
      users = data.items || [];
    }
  }

  return (
    <div className="w-full min-h-screen flex bg-gray-200 justify-center items-center">
      <div className="flex w-[350px] min-h-[500px] bg-white rounded shadow">
        <SearchLayout query={query} users={users} />
      </div>
    </div>
  );
}
