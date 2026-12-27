"""Synchronise the paper mirrors and build the two editions."""
import os,subprocess,sys
from pathlib import Path
src=Path(__file__).resolve().parent
for script in ('papers','page_index','polish'):
    cmd=[sys.executable,'-I','-B',str(src/(script+'.py'))]
    subprocess.run(cmd,check=True)
