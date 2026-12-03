#!/bin/bash
# 사용: bash ss.sh out.jpg "0:0.5,0:2.0" — 프레임 찍고 타일로
python3 shot.py "$2" 2>&1 | grep -E "ERR|Error|error" | grep -v "GL Driver" | head -5
python3 tile.py "$1" $(python3 -c "import sys;print(' '.join(f'shots/s{int(float(a))}_{float(b)}.png' for a,b in (x.split(':') for x in sys.argv[1].split(','))))" "$2")
