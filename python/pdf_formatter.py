#!/usr/bin/env python3
"""
PDF Formatter Script for Refugee Aid Project - Handles academic/project report PDFs like Defendher Blackbook.pdf
Extracts clean text, detects sections, outputs formatted Markdown.
Usage:
  python pdf_formatter.py input.pdf [output.md]
  python pdf_formatter.py "Defendher Blackbook.pdf" formatted_blackbook.md
  python pdf_formatter.py --help

Auto-installs PyMuPDF if missing.
"""

import sys
import argparse
import subprocess
import shutil
import fitz  # PyMuPDF
from pathlib import Path
import re

def install_pymupdf():
    """Install PyMuPDF if not available."""
    try:
        import fitz
    except ImportError:
        print("Installing PyMuPDF...")
        subprocess.check_call([sys.executable, '-m', 'pip', 'install', 'pymupdf==1.24.9'])
        print("PyMuPDF installed.")

def clean_text(text: str) -> str:
    """Clean extracted text: remove headers, footers, page nums, normalize."""
    # Remove common headers from the PDF (Tilak Maharashtra...)
    lines = text.split('\n')
    cleaned = []
    skip_patterns = [
        r'^Tilak Maharashtra Vidyapeeth, Pune\s*$',
        r'^Department of Computer Science\s*$',
        r'^-{10,}\s*$',
        r'^\s*\d+\s*$',  # Page numbers/single digits
        r'^Figure \d+\.\d+:',  # Figures (keep reference but clean)
        r'^\s{3,}DefendHER- Women Safety Android Application\s*$',
    ]
    for line in lines:
        line = line.strip()
        if len(line) < 3 or any(re.match(p, line.strip()) for p in skip_patterns):
            continue
        # Clean extra spaces, multiple dashes
        line = re.sub(r'\s{2,}', ' ', line)
        line = re.sub(r'-{3,}', '---', line)
        cleaned.append(line)
    return '\n\n'.join(cleaned)

def detect_section_header(line: str) -> str:
    """Detect and format section headers e.g. '1. INTRODUCTION' -> ## 1. INTRODUCTION"""
    match = re.match(r'^(\d+(?:\.\d+)*)\s+([A-Z\s]+)$', line)
    if match:
        num, title = match.groups()
        return f'## {num} {title}'
    return line

def process_pdf(input_path: Path, output_path: Path):
    """Extract and format PDF to Markdown."""
    install_pymupdf()
    import fitz

    doc = fitz.open(input_path)
    full_text = []

    for page_num in range(len(doc)):
        page = doc.load_page(page_num)
        text = page.get_text()
        cleaned = clean_text(text)
        sections = []
        for line in cleaned.split('\n\n'):
            header = detect_section_header(line.strip())
            sections.append(header if header != line.strip() else line)
        full_text.append('\n'.join(sections))

    md_content = '\n\n---\n\n'.join(full_text)  # Page separator

    # Add TOC note
    toc = '# Formatted PDF: ' + input_path.name + '\n\n'
    toc += 'Cleaned text extraction from PyMuPDF.\n'
    toc += 'Sections detected and preserved.\n\n'
    toc += md_content

    output_path.write_text(toc)
    print(f"Formatted PDF saved to: {output_path}")
    print(f"Pages processed: {len(doc)}")

def main():
    parser = argparse.ArgumentParser(description="Format PDF to clean Markdown")
    parser.add_argument('input', nargs='?', help='Input PDF path')
    parser.add_argument('output', nargs='?', help='Output MD path')
    args = parser.parse_args()

    if not args.input:
        print("Usage: python pdf_formatter.py <input.pdf> [output.md]")
        sys.exit(1)

    input_path = Path(args.input)
    if not input_path.exists():
        print(f"Error: {input_path} not found.")
        sys.exit(1)

    output_name = args.output or f"formatted_{input_path.stem}.md"
    output_path = Path(output_name)

    process_pdf(input_path, output_path)

if __name__ == '__main__':
    main()
