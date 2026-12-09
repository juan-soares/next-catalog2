import Link from "next/link";
import { FileIcon } from "lucide-react";
import type { MediaViewFile } from "@/modules/[old]/media/types";

type Props = {
  files: MediaViewFile[];
};

export function MediaTabFiles({ files }: Props) {
  return (
    <section>
      <h2>Arquivos</h2>

      {!files.length && <p>Sem registros.</p>}

      <ul>
        {files.map((file) => (
          <li key={file.id}>
            <Link href={file.src}>
              <FileIcon />
              <span>{`${file.title} (${file.extension})`}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
