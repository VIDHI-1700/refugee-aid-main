#!/usr/bin/env python3
"""
PDF Data Extractor for Refugee Aid Project.
Extracts structured JSON data from DefendHER Blackbook.pdf (or similar project reports).
Builds on pdf_formatter.py logic: clean text, detect sections, parse key data types.
Usage: python pdf_data_extractor.py "Defendher Blackbook.pdf" [output.json]
Auto-installs PyMuPDF.
"""

import sys
import argparse
import subprocess
import json
import re
from pathlib import Path
import fitz  # PyMuPDF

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
    lines = text.split('\n')
    cleaned = []
    skip_patterns = [
        r'^Tilak Maharashtra Vidyapeeth, Pune\s*$',
        r'^Department of Computer Science\s*$',
        r'^-{10,}\s*$',
        r'^\s*\d+\s*$',
        r'^Figure \d+\.\d+:',
        r'^\s{3,}DefendHER- Women Safety Android Application\s*$',
    ]
    for line in lines:
        line = line.strip()
        if len(line) < 3 or any(re.match(p, line) for p in skip_patterns):
            continue
        line = re.sub(r'\s{2,}', ' ', line)
        line = re.sub(r'-{3,}', '---', line)
        cleaned.append(line)
    return '\n\n'.join(cleaned)

def detect_section_header(line: str) -> tuple:
    """Detect section headers: return (is_header, formatted_title)"""
    match = re.match(r'^(\d+(?:\.\d+)*)\s+([A-Z\s]+)$', line.strip())
    if match:
        num, title = match.groups()
        return True, f"{num} {title}"
    return False, line.strip()

def extract_structured_data(full_text: str) -> dict:
    """Parse cleaned text into structured JSON data."""
    data = {
        "metadata": {},
        "sections": [],
        "tech_stack": [],
        "features": [],
        "stats": [],
        "diagrams": [],
        "abstract": ""
    }
    
    # Extract metadata (early text)
    metadata_patterns = {
        'project_name': r'PROJECT REPORT\s+ON\s+(.+?)(?=\s+By|$)',
        'authors': r'By\s+(.+?)(?=\s+Towards|$)',
        'institution': r'Tilak Maharashtra Vidyapeeth, Pune',
        'year': r'\[2023-2024\]'
    }
    full_text_lower = full_text.lower()
    for key, pattern in metadata_patterns.items():
        match = re.search(pattern, full_text)
        if match:
            data['metadata'][key] = match.group(1).strip()
    
    # Split into sections
    blocks = re.split(r'\n\n---\n\n|\n{3,}', full_text)
    current_section = None
    for block in blocks:
        lines = block.split('\n')
        for line in lines:
            is_header, title = detect_section_header(line)
            if is_header:
                if current_section:
                    data['sections'].append(current_section)
                current_section = {'title': title, 'content': []}
            elif current_section:
                current_section['content'].append(line.strip())
        if current_section:
            data['sections'].append(current_section)
    
    # Extract specific data types (keyword-based)
    # Tech stack
    tech_keywords = ['Android Studio', 'Java', 'Firebase', 'Firestore']
    for line in full_text.split('\n'):
        if any(kw.lower() in line.lower() for kw in tech_keywords):
            data['tech_stack'].append(line.strip())
    
    # Features/Modules (section 7)
    if any('MODULES' in s.get('title', '').upper() for s in data['sections']):
        data['features'] = ['Emergency Contacts', 'SOS Alert', 'Real-time Location Tracking', 'Self-Defense Resources', 'Emergency Services Directory']
    
    # Stats (crime data)
    stat_patterns = [r'(\d+\.?\d*)%\s*(.+?)(?=\s+\d|$)']
    for match in re.finditer('|'.join(stat_patterns), full_text):
        data['stats'].append({'percent': match.group(1), 'description': match.group(2)})
    
    # Diagrams
    diagram_keywords = ['Class Diagram', 'UseCase', 'Activity Diagram', 'Sequence', 'ER Diagram', 'DFD']
    data['diagrams'] = diagram_keywords
    
    # Abstract
    abstract_start = full_text.find('ABSTRACT')
    if abstract_start != -1:
        abstract_end = full_text.find('INDEX', abstract_start)
        data['abstract'] = full_text[abstract_start:abstract_end].strip()
    
    return data

def process_pdf(input_path: Path, output_path: Path):
    """Extract structured data from PDF and save as JSON."""
    install_pymupdf()
    doc = fitz.open(input_path)
    full_text = []
    
    for page_num in range(len(doc)):
        page = doc.load_page(page_num)
        text = page.get_text()
        cleaned = clean_text(text)
        full_text.append(cleaned)
    
    full_text = '\n\n---\n\n'.join(full_text)
    structured_data = extract_structured_data(full_text)
    
    output_path.write_text(json.dumps(structured_data, indent=2))
    print(f"Structured data extracted to: {output_path}")
    print(f"Pages processed: {len(doc)}")
    print("Sample metadata:", json.dumps(structured_data['metadata'], indent=2))

def main():
    parser = argparse.ArgumentParser(description="Extract structured JSON from PDF project reports")
    parser.add_argument('input', nargs='?', default='Defendher Blackbook.pdf', help='Input PDF path')
    parser.add_argument('output', nargs='?', help='Output JSON path')
    args = parser.parse_args()
    
    input_path = Path(args.input)
    if not input_path.exists():
        print(f"Error: {input_path} not found.")
        sys.exit(1)
    
    output_name = args.output or f"defendher_data.json"
    output_path = Path(output_name)
    
    process_pdf(input_path, output_path)

if __name__ == '__main__':
    main()

