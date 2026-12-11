for f in public/covers/*; do
    l=$((${#f} - 3))
    o="${f:0:l}avif"

    avifenc $f -o $o
    rm $f;
done
