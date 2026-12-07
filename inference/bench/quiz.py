# Fill in, then run: python3 quiz.py
# x is 64M float32 numbers = 256 MB. A copy reads 256 MB and writes 256 MB.
# Your M2 moves memory at 100 GB/s.

q1 = None  # Fastest possible copy time, in milliseconds?
q2 = None  # kernel.py copies CHUNK = 4096 numbers per step. How many steps for all of x?
q3 = None  # The starter measured 13 GB/s. About how many microseconds of overhead per step?

# ---- grading ----
def grade(n, got, right, hint):
    if got is None:
        return print(f"Q{n}: not answered")
    ok = abs(float(got) - right) / right < 0.25
    print(f"Q{n}: {'PASS' if ok else 'FAIL — ' + hint}")

ideal_ms = 2 * 256e6 / 100e9 * 1e3
steps = 64 * 2**20 // 4096
starter_ms = 2 * 64 * 2**20 * 4 / 13e9 * 1e3
grade(1, q1, ideal_ms, "bytes moved ÷ bytes per second. Count both the read and the write.")
grade(2, q2, steps, "64M = 64 × 2**20 numbers.")
grade(3, q3, (starter_ms - ideal_ms) * 1e3 / steps, "(starter time − fastest time) ÷ steps.")
