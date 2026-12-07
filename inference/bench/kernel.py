# The thing check.py judges. Edit only this file.
# Goal: return a copy of x, fast enough that check.py prints PASS.
import torch

CHUNK = 4096  # elements per step


def my_copy(x: torch.Tensor) -> torch.Tensor:
    out = torch.empty_like(x)
    for i in range(0, x.numel(), CHUNK):
        out[i:i + CHUNK] = x[i:i + CHUNK]
    return out
