#!/bin/bash
# Assembles ../index.html from the parts in this folder.
cd "$(dirname "$0")"
{
  cat part_a.html notes1.html
  echo '</section><section class="tab" id="t-n2" data-name="📗 Notes 2">'
  cat notes2.html
  echo '</section><section class="tab" id="t-n3" data-name="📙 Notes 3">'
  cat notes3.html
  cat part_b.html
  echo 'var MC=[],TERMS=[],SA=[],CONN=[];'
  cat mc_u1.js mc_u2.js mc_u3.js sa.js app.js
  echo '</script></body></html>'
} > ../index.html
echo "built $(wc -c < ../index.html) bytes"
