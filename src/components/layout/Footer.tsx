import { content } from "@/data/content";

export function Footer() {
  return (
    <footer className="bg-[#F6F9FC] border-t border-[#E3E8EE] py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[#425466]">
          © 2026 {content.name}. Berlin, Germany.
        </p>
        <div className="flex items-center gap-6">
          <a
            href={content.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#425466] hover:text-[#635BFF] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${content.email}`}
            className="text-sm text-[#425466] hover:text-[#635BFF] transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
