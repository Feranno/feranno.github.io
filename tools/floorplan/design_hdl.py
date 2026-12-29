"""The HDL the step-through's Design tab shows (projects/beyond-tinygpu/step/assets/hdl-chip.json), whole files.

Usage: python3 design_hdl.py <sv dir> <out hdl-chip.json> <module>...
<sv dir> is the chip's own SystemVerilog: src/sv/ in the `tt_submission` artifact of tt-beyond-tinygpu's
`two-warps` GDS run (the same text as beyond-tinygpu-course's course/solutions/ for warps.sv and alu.sv).
The page picks line ranges by number, so the numbers match the file."""
import json, sys
from pathlib import Path

src, out, mods = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3:]
json.dump({"source": "tt-beyond-tinygpu, branch two-warps, src/sv/ (the chip's RTL)",
           "files": {m: (src / f"{m}.sv").read_text() for m in mods}}, open(out, "w"))
print(out, out.stat().st_size)
