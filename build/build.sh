#!/bin/bash
# Assembles ../index.html from the parts in this folder.
# MCQ banks are Notes 3 only: mc_u3.js (Bank A) + mc_b.js, mc_c.js, mc_d.js.
# Notes 1-2 MCQs are retired (retired/); their key terms live in terms_u12.js.
cd "$(dirname "$0")"
{
  cat part_a.html notes1.html
  echo '</section><section class="tab" id="t-n2" data-name="📗 Notes 2">'
  cat notes2.html
  echo '</section><section class="tab" id="t-n3" data-name="📙 Notes 3">'
  cat notes3.html
  cat part_b.html
  echo 'var MC=[],TERMS=[],SA=[],SA3=[],CONN=[];'
  cat terms_u12.js mc_u3.js
  for f in mc_b.js mc_c.js mc_d.js; do [ -f "$f" ] && cat "$f"; done
  cat sa.js
  for f in sa3_a.js sa3_b.js; do [ -f "$f" ] && cat "$f"; done
  cat app.js
  echo '</script></body></html>'
} > ../index.html
echo "built $(wc -c < ../index.html) bytes"
