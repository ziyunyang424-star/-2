# P5 handoff: v1 time per kernel (for Luna)

From: Wam (P1) · Dec 10, 2026
Profiled on the official GPU (RTX 3050 Laptop) with Nsight Systems, because nsys can't run on your machine. From now on I run the profiler for every new version and send you the results; you analyze them and make the charts.

## 1. The result

`src/main.cu` (= v1), measured Dec 10, laptop plugged in, Performance mode, other apps closed.

| Kernel | Stages | Avg time per launch | Share of our GPU time |
|---|---|---|---|
| `matmul_gate_kernel` | 1 (matrix multiply) + 2 (gate) | **7.802 ms** | **95.0%** |
| `rownorm_partial_kernel` | 3 (row normalize) + first half of 4 | 0.400 ms | 4.9% |
| `finish_columns_kernel` | second half of 4 (column sum) | 0.007 ms | 0.1% |
| **Total GPU time** | | **8.210 ms** | 100% |

End-to-end time from the normal run (same conditions): **8.258 ms vs baseline 73.816 ms = 8.96x**, PASS 5/5. The end-to-end time is a bit higher than the GPU time because it also includes the small gaps between kernel launches.

## 2. What it means (simple)

- **Kernel 1 is 95% of the time.** All real gains in Phase 2 must come from it: warp tiling (Haikal), double buffering (Aino), tuning (So Deung Yon).
- **Kernel 1 speed:** 34.4 billion floating-point operations in 7.80 ms ≈ **4.4 TFLOPS**. The laptop GPU's realistic maximum is about 6–7 TFLOPS, so there is room left.
- **Kernel 2 is already near the memory limit:** it reads the 64 MB matrix Z in about 0.37–0.40 ms ≈ 170–180 GB/s, close to the laptop GPU's ~192 GB/s maximum. Little to gain there.
- **Kernel 3 is negligible** (7 µs).
- **Naive code for comparison** (same profile): `naive_gemm` = 78.5 ms of 82.2 ms GPU time ≈ **96%**, which matches the PDF's "about 95%".

## 3. Raw data (for your charts)

Copy into Excel / Google Sheets. Times in ms, average per launch (each kernel runs 13 times: 2 warm-ups + 10 timed + 1 check).

```csv
code,kernel,stages,avg_ms,median_ms,min_ms,max_ms
v1,matmul_gate_kernel,1+2,7.802,7.993,6.842,8.487
v1,rownorm_partial_kernel,3+4a,0.400,0.372,0.370,0.705
v1,finish_columns_kernel,4b,0.007,0.007,0.007,0.007
naive,naive_gemm,1,78.549,73.920,71.885,98.777
naive,naive_rowmax,3a,1.588,1.401,1.359,2.210
naive,naive_gate,2,0.793,0.776,0.754,1.003
naive,naive_rownorm,3b,0.766,0.763,0.757,0.784
naive,naive_colsum,4,0.447,0.412,0.406,0.792
```

Full nsys output: `results/profiles/main-WAM-LAPTOP-20261210-180959_kernels.txt` in the repo.

## 4. Charts to make for the slides

1. **Where the time goes (v1):** one horizontal bar split into kernel 1 / kernel 2 / kernel 3 (95.0 / 4.9 / 0.1%). Message: "the matrix multiply is everything".
2. **Naive vs v1 per stage:** grouped bars per stage (naive stage time vs v1 stage time), with a log scale or two panels, because naive_gemm (78.5 ms) dwarfs the rest.
3. **Speedup per version (fill in as versions arrive):** one bar per version (naive 1x, Phase 1 members, v1 8.96x, v2, v3, v4, v5), measured on the same GPU in the same conditions. Data: `results/RESULTS.md`.
4. **Kernel 1 time per version:** the profile of each new version (v2, v3, v4, v5) shows how much each technique cut kernel 1.

Keep every chart's source in a caption, e.g. "RTX 3050 Laptop, nsys, Dec 10".

## 5. Your other tasks (P5)

- **Correctness checks:** run every new version on Colab T4 (notebook step 5) and confirm PASS. Also try `compute-sanitizer` there if available (notebook step 7).
- **Colab comparison:** run notebook step 6 on the T4 after each new version, so we have numbers on the same GPU as other teams.
- **Results table:** keep `results/RESULTS.md` up to date with each version's numbers (I'll send you the laptop timings and profiles).
- **Due:** charts for all versions by **Dec 15** (code freeze).

## 6. What I send you for each new version

For each version (v2 Dec 11, v3 and v4 Dec 12, v5 Dec 13), I'll run on the laptop and send:
- `scripts\run.bat versions\<file>.cu` → end-to-end time and speedup
- `scripts\profile.bat versions\<file>.cu` → time per kernel (same table format as above)

Questions: ask in the team chat.
