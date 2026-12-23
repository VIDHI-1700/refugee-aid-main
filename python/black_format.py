#!/usr/bin/env python3
"""
Black Formatter Script for Refugee Aid Project
Usage:
  python black_format.py          # Format all .py files recursively from project root
  python black_format.py --check  # Check if formatting needed (dry-run)
  python black_format.py --diff   # Show diffs without applying
  python black_format.py --dir python/  # Format specific directory

Installs/upgrades black automatically if missing.
"""

import subprocess
import sys
import shutil
import argparse
import os
from pathlib import Path

def install_black():
    """Install or upgrade black if not available."""
    if shutil.which('black'):
        print("Black is already installed.")
        return
    
    print("Installing black...")
    subprocess.check_call([sys.executable, '-m', 'pip', 'install', 'black', '--upgrade'])
    print("Black installed successfully.")

def run_black(target_dir='.', check=False, diff=False):
    """Run black on target directory."""
    cmd = ['black']
    if check:
        cmd.append('--check')
    if diff:
        cmd.append('--diff')
    cmd.extend(['--line-length=88', target_dir])
    
    try:
        subprocess.check_call(cmd)
        print(f"Black formatting {'check' if check else 'diff' if diff else 'applied'} on {target_dir}")
    except subprocess.CalledProcessError as e:
        sys.exit(1)

def main():
    parser = argparse.ArgumentParser(description="Format Python code with Black")
    parser.add_argument('--check', action='store_true', help="Dry-run check")
    parser.add_argument('--diff', action='store_true', help="Show diffs")
    parser.add_argument('--dir', default='.', help="Directory to format (default: project root)")
    args = parser.parse_args()
    
    install_black()
    
    target = Path(args.dir).resolve()
    if not target.exists():
        print(f"Directory {target} does not exist.")
        sys.exit(1)
    
    print(f"Running black on: {target}")
    run_black(target, args.check, args.diff)

if __name__ == '__main__':
    main()
