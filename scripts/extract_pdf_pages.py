"""
Helper CLI to extract high-resolution PNG pages from the 3 JLPT N2 PDFs
when adding new Units/Lessons to src/data/.

Usage:
  python scripts/extract_pdf_pages.py --book bunpou --pages 23-24 222
  python scripts/extract_pdf_pages.py --book mimi --pages 49-50 276
  python scripts/extract_pdf_pages.py --book dokkai --pages 20-27
"""

import argparse
import os
import sys
import pymupdf

BOOK_PDFS = {
    "mimi": "../[Riki.edu.vn]_Mimi_Kara_Oboeru_N2-Goi.pdf",
    "bunpou": "../[Riki.edu.vn]_Shin_Kanzen_Masuta_N2-Bunpou.pdf",
    "dokkai": "../[Riki.edu.vn]_Shin_Kanzen_Masuta_N2-Dokkai.pdf",
}


def parse_page_specs(specs: list[str]) -> list[int]:
    pages: list[int] = []
    for spec in specs:
        if "-" in spec:
            start_s, end_s = spec.split("-", 1)
            pages.extend(range(int(start_s), int(end_s) + 1))
        else:
            pages.append(int(spec))
    return sorted(set(pages))


def main() -> None:
    parser = argparse.ArgumentParser(description="Extract PDF pages as PNG for digitization")
    parser.add_argument("--book", required=True, choices=BOOK_PDFS.keys())
    parser.add_argument("--pages", required=True, nargs="+", help="Page numbers or ranges, e.g. 23-24 222")
    parser.add_argument("--out", default="./extracted_pages", help="Output folder")
    parser.add_argument("--zoom", type=float, default=1.75, help="Render zoom factor")
    args = parser.parse_args()

    script_dir = os.path.dirname(os.path.abspath(__file__))
    pdf_path = os.path.normpath(os.path.join(script_dir, "..", BOOK_PDFS[args.book]))
    if not os.path.exists(pdf_path):
        print(f"PDF not found: {pdf_path}", file=sys.stderr)
        sys.exit(1)

    os.makedirs(args.out, exist_ok=True)
    doc = pymupdf.open(pdf_path)
    mat = pymupdf.Matrix(args.zoom, args.zoom)
    pages = parse_page_specs(args.pages)

    for p in pages:
        if 1 <= p <= len(doc):
            out_file = os.path.join(args.out, f"{args.book}_p{p:03d}.png")
            doc[p - 1].get_pixmap(matrix=mat).save(out_file)
            print(f"Saved {out_file}")
        else:
            print(f"Skipping out-of-range page {p} (total {len(doc)})", file=sys.stderr)


if __name__ == "__main__":
    main()
