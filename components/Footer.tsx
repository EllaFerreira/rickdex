"use client";

export function Footer() {
  return (
    <footer className="bg-space-dark border-t-4 border-portal-green py-6 px-6 mt-auto">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-white text-sm">
          Made with ❤️ by Ella Ferreira{" "} - {" "}
          <a
            href="https://rickandmortyapi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-portal-green hover:text-slime underline"
          >
           Rick & Morty API v.3.5
          </a>
        </p>
      </div>
    </footer>
  );
}

