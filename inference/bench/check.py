# python3 check.py  ->  prints PASS and exits 0, or prints FAIL and exits 1.
# Judges kernel.my_copy: is the answer right, and is it near the memory speed limit?
import sys, time, torch
from kernel import my_copy

TARGET = 0.70  # fraction of the spec-sheet memory speed you must reach
PEAK = {"mps": 100e9, "Tesla T4": 320e9, "NVIDIA L4": 300e9, "NVIDIA A100": 1555e9}

if torch.cuda.is_available():
    dev, sync = "cuda", torch.cuda.synchronize
    name = torch.cuda.get_device_name()
    peak = next((v for k, v in PEAK.items() if k in name), None)
elif torch.backends.mps.is_available():
    dev, sync, name, peak = "mps", torch.mps.synchronize, "Apple GPU (mps)", PEAK["mps"]
else:
    print("FAIL: no GPU found"); sys.exit(1)
if peak is None:
    print(f"FAIL: add {name}'s memory speed to PEAK"); sys.exit(1)

x = torch.randn(64 * 2**20, device=dev)  # 256 MB of float32
out = my_copy(x)
sync()
if out is x or out.data_ptr() == x.data_ptr():
    print("FAIL: returned x itself, not a copy"); sys.exit(1)
if out.shape != x.shape or not torch.equal(out, x):
    print("FAIL: wrong answer"); sys.exit(1)

for _ in range(2):
    my_copy(x)  # warm-up
sync()
runs, t0 = 5, time.perf_counter()
for _ in range(runs):
    my_copy(x)
sync()  # wait for the GPU to really finish
secs = (time.perf_counter() - t0) / runs

speed = 2 * x.numel() * 4 / secs  # every byte is read once and written once
print(f"{name}: {speed/1e9:.1f} GB/s = {speed/peak:.0%} of {peak/1e9:.0f} GB/s peak (target {TARGET:.0%})")
if speed > peak * 1.05:
    print("FAIL: faster than the hardware allows, so the timing is wrong"); sys.exit(1)
if speed < peak * TARGET:
    print("FAIL: too slow"); sys.exit(1)
print("PASS")
