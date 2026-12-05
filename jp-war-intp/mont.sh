#!/bin/bash
# usage: mont.sh out.jpg files...
out=$1; shift
ffmpeg -y -loglevel error $(for f in "$@"; do echo -n "-i $f "; done) -filter_complex "$(i=0; for f in "$@"; do echo -n "[$i:v]scale=360:640[v$i];"; i=$((i+1)); done)$(for j in $(seq 0 $(($#-1))); do echo -n "[v$j]"; done)hstack=inputs=$#" -frames:v 1 $out
