// "use client";

// import { useRouter, useSearchParams } from "next/navigation";
// import { useState } from "react";
// import Input from "../atoms/Input";
// import Button from "../atoms/Button";

// interface SearchBarProps {
//   defaultValue?: string;
// }

// export default function SearchBar({ defaultValue = "" }: SearchBarProps) {
//   const [searchTerm, setSearchTerm] = useState(defaultValue);
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const handleSearch = () => {
//     if (!searchTerm.trim()) {
//       router.push("/");
//       return;
//     }
//     router.push(`?q=${searchTerm}`);
//   };

//   return (
//     <div className="flex gap-2 mb-4 flex-col">
//       <Input
//         type="text"
//         placeholder="Search GitHub username..."
//         value={searchTerm}
//         onChange={(e) => {
//           setSearchTerm(e.target.value);
//         }}
//         onKeyDown={(e) => e.key === "Enter" && handleSearch()}
//       />
//       <Button onClick={handleSearch}>Search</Button>

//       {searchParams.get(`q`) !== null && (
//         <p>{`Showing users for "${searchParams.get(`q`)}"`}</p>
//       )}
//     </div>
//   );
// }

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import Input from "../atoms/Input";
import Button from "../atoms/Button";
import { X } from "lucide-react";

interface SearchBarProps {
  defaultValue?: string;
}

export default function SearchBar({ defaultValue = "" }: SearchBarProps) {
  const [searchTerm, setSearchTerm] = useState(defaultValue);
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      router.push("/");
      return;
    }
    router.push(`?q=${searchTerm}`);
  };

  const handleClear = () => {
    setSearchTerm("");
    router.push("/");
  };

  return (
    <div className="flex gap-2 mb-4 flex-col">
      <div className="relative bg-gray-300 rounded">
        <Input
          type="text"
          placeholder="Search GitHub username..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="pr-8 focus:outline-none focus:ring-0"
        />

        <button
          type="button"
          onClick={handleClear}
          className="absolute inset-y-0 right-2 flex items-center text-black hover:text-gray-600 cursor-pointer disabled:cursor"
          disabled={!searchTerm}
        >
          <X size={16} className="text-black" />
        </button>
      </div>

      <Button onClick={handleSearch} disabled={!searchTerm}>
        Search
      </Button>

      {searchParams.get("q") !== null && (
        <p>{`Showing users for "${searchParams.get("q")}"`}</p>
      )}
    </div>
  );
}
