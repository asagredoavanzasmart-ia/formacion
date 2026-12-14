#!/bin/sh
# Une las capturas c_*.png de una carpeta en un mosaico: mosaico.sh <carpeta> <columnas> <ancho celda> [recorte]
D="$1"; C="$2"; W="$3"; R="${4:-iw:ih:0:0}"
ls "$D"/c_*.png | sort > "$D/lista.txt"
N=$(wc -l < "$D/lista.txt"); F=""; I=""; k=0
while read -r p; do I="$I -i $p"; F="$F[$k:v]crop=$R,scale=$W:-1[v$k];"; k=$((k+1)); done < "$D/lista.txt"
L=""; for j in $(seq 0 $((N-1))); do L="$L[v$j]"; done
LAY=""; for j in $(seq 0 $((N-1))); do cx=$((j % C)); cy=$((j / C)); X="0"; Y="0"; [ $cx -gt 0 ] && X=$(for q in $(seq 1 $cx); do printf "w0+"; done | sed 's/+$//'); [ $cy -gt 0 ] && Y=$(for q in $(seq 1 $cy); do printf "h0+"; done | sed 's/+$//'); LAY="$LAY${X}_${Y}|"; done
ffmpeg -v error -y $I -filter_complex "${F}${L}xstack=inputs=$N:layout=${LAY%|}:fill=white" "$D/m.png"
