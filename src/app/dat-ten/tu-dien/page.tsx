import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { NAME_WORDS } from "@/modules/dat-ten/data/names";
import { NameDictionary } from "@/modules/dat-ten/components/name-dictionary";

export const metadata = pageMeta("Từ điển tên Hán Việt", `${NAME_WORDS.length} chữ thường dùng đặt tên: chữ Hán, ý nghĩa, hành theo bộ thủ, dùng cho nam hay nữ. Lọc theo hành, giới tính và ý nghĩa.`, "/dat-ten/tu-dien");

export default function DictionaryPage() {
  return (
    <Page title="Từ điển tên" lead={`${NAME_WORDS.length} chữ thường dùng đặt tên, kèm chữ Hán và ý nghĩa. Hành chỉ ghi khi bộ thủ hoặc nghĩa của chữ đủ rõ.`}>
      <NameDictionary />
    </Page>
  );
}
