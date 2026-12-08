# Floorplan slide data

Builds `projects/beyond-tinygpu/floorplan.json` for the GPU card's fifth slide (`js/floorplan.js`).

1. Download the layout: `gh run download 47830060044 -R Feranno/tt-beyond-tinygpu -n tt_submission -D sub`
2. Cell outlines and instance names from the GDS: `python3 gds_cells.py sub/tt_submission/*.gds cells.json`
3. Module of each cell from the gate-level netlist: `python3 label_cells.py sub/tt_submission/*.v labels.json`.
   A cell takes the module of the first hierarchically named signal it drives. Cross-checked against a
   Yosys synthesis that keeps module boundaries: register files 1,979 cells here vs 1,968 there; small
   modules (decoder, PC) differ more because flattening merges logic across them.
4. Per-cycle states: run the tapeout repo's `test_matadd` with a VCD (`make FST= COCOTB_TEST_FILTER=test_matadd`
   in its `test/`, with `src/` from the same artifact), then `python3 trace.py tb.fst rows.json`
   (the file is VCD text despite the name).
5. `python3 build.py cells.json labels.json rows.json test/support/matadd.asm ../../projects/beyond-tinygpu/floorplan.json`

The layout was built with `WARPS=1, ICACHE_LINES=0, DIVERGE=0, PIPELINE=0`: tiny-gpu's configuration.
When a `two-warps` layout fits, rerun these steps on its artifact.

## The two-warp chip (the comparison slide, js/fpcompare.js)

Same steps on the 8x2 build (branch `two-warps`, run 48023766626), with the scripts for its names:
`gds_cells.py` on its GDS, `label_warps.py netlist.v cells.json labels.json` (its ALUs are unnamed after
synthesis, so a cell that first reaches a thread's `result` or `flags_in` register counts as that lane's ALU),
`trace_warps.py tb.fst rows.json` on its `test_matadd` waveform, then
`build_warps.py cells.json labels.json rows.json test/support/matadd.asm ../../projects/beyond-tinygpu/floorplan-warps.json`.
